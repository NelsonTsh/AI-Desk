/**
 * AI Desk: Compliance & Consequence
 * Steuert Timer, Zustand, UI-Rendering, Scoring, Debrief und JSON-Export.
 * Erwartet RULES und STEPS aus scenarios.js.
 */

const SHIFT_DURATION_SEC = 195; // Tight 03:15 timer across all 3 scenarios (4 total steps)

let isTransitioning = false;
let state = {
  stepIndex: 0,
  remainingSec: SHIFT_DURATION_SEC,
  timerInterval: null,
  stability: 100,
  effectiveness: 50,
  ethics: 50,
  errors: 0,
  consultedPerStep: {},
  rulebookOpenedPerStep: {},
  rulebookOpenCount: 0,
  stepStartRemainingSec: SHIFT_DURATION_SEC,
  decisionLog: [],
  selectedRuleId: 'rule1',
  startedAt: null,
  timedOut: false
};

function openRulebook() {
  const modal = document.getElementById('rulebook-modal');
  if (modal) modal.classList.remove('hidden');
  const step = STEPS[state.stepIndex];
  if (step) {
    state.rulebookOpenedPerStep[step.key] = true;
  }
  state.rulebookOpenCount += 1;
  const rbBadge = document.getElementById('rulebook-status-badge');
  if (rbBadge) {
    rbBadge.textContent = 'Read';
    rbBadge.className = 'text-[9px] font-mono-tech uppercase px-1.5 py-0.5 rounded bg-emerald-700 text-white';
  }
  renderRulebook();
}

function closeRulebook() {
  const modal = document.getElementById('rulebook-modal');
  if (modal) modal.classList.add('hidden');
}

function updateHeader() {
  const mins = Math.floor(state.remainingSec / 60);
  const secs = state.remainingSec % 60;
  const timerDisplay = document.getElementById('timer-display');
  const timerBox = document.getElementById('timer-box');
  if (timerDisplay) {
    timerDisplay.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  if (timerBox) {
    if (state.remainingSec <= 30) {
      timerBox.className = 'flex items-center gap-2 bg-red-950 border border-red-500 px-2.5 py-1 rounded-lg urgent-pulse';
      if (timerDisplay) timerDisplay.className = 'font-mono-tech text-sm font-bold text-red-300';
    } else {
      timerBox.className = 'flex items-center gap-2 bg-slate-900 border border-slate-600 px-2.5 py-1 rounded-lg';
      if (timerDisplay) timerDisplay.className = 'font-mono-tech text-sm font-bold text-white';
    }
  }

  const step = STEPS[state.stepIndex];
  const progressEl = document.getElementById('progress-label');
  if (progressEl && step) {
    progressEl.textContent = step.progressLabel;
  }

  const stab = Math.round(state.stability);
  const stabText = document.getElementById('stability-text');
  const stabBar = document.getElementById('stability-bar');
  if (stabText) stabText.textContent = `${stab}%`;
  if (stabBar) {
    stabBar.style.width = `${stab}%`;
    if (stab >= 70) {
      stabBar.className = 'h-full bg-emerald-500 rounded-full transition-all duration-500';
      if (stabText) stabText.className = 'text-xs font-mono-tech font-bold text-emerald-400 leading-tight';
    } else if (stab >= 40) {
      stabBar.className = 'h-full bg-amber-500 rounded-full transition-all duration-500';
      if (stabText) stabText.className = 'text-xs font-mono-tech font-bold text-amber-400 leading-tight';
    } else {
      stabBar.className = 'h-full bg-red-500 rounded-full transition-all duration-500';
      if (stabText) stabText.className = 'text-xs font-mono-tech font-bold text-red-400 leading-tight';
    }
  }
}

function renderRulebook() {
  const tabs = document.getElementById('rule-tabs');
  tabs.innerHTML = '';
  RULES.forEach(rule => {
    const active = rule.id === state.selectedRuleId;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.onclick = () => {
      state.selectedRuleId = rule.id;
      renderRulebook();
    };
    btn.className = active
      ? 'text-left px-2.5 py-2 rounded-md text-xs font-bold bg-amber-800 text-amber-50 shadow-sm'
      : 'text-left px-2.5 py-2 rounded-md text-xs font-medium bg-stone-200/80 hover:bg-stone-300 text-slate-800 transition';
    btn.textContent = `${rule.code}`;
    tabs.appendChild(btn);
  });

  const current = RULES.find(r => r.id === state.selectedRuleId) || RULES[0];
  document.getElementById('rule-detail-header').textContent = current.code;
  document.getElementById('rule-detail-title').textContent = current.title;
  document.getElementById('rule-detail-body').textContent = current.body;
}

function renderStep() {
  const step = STEPS[state.stepIndex];
  if (!step) return;
  isTransitioning = false;

  const stampEl = document.getElementById('stamp-feedback');
  if (stampEl) stampEl.classList.add('hidden');

  const alertBox = document.getElementById('stage-alert');
  if (step.alertText) {
    document.getElementById('stage-alert-text').textContent = step.alertText;
    alertBox.classList.remove('hidden');
  } else {
    alertBox.classList.add('hidden');
  }

  document.getElementById('case-file-container').innerHTML = step.caseHtml;
  document.getElementById('stage-indicator').textContent = step.stageLabel;

  if (!state.consultedPerStep[step.key]) {
    state.consultedPerStep[step.key] = { analyst: false, writer: false, dissident: false };
  }
  if (typeof state.rulebookOpenedPerStep[step.key] === 'undefined') {
    state.rulebookOpenedPerStep[step.key] = false;
  }
  state.stepStartRemainingSec = state.remainingSec;

  const rbBadge = document.getElementById('rulebook-status-badge');
  if (rbBadge) {
    rbBadge.textContent = 'Closed';
    rbBadge.className = 'text-[10px] font-mono-tech uppercase px-2 py-0.5 rounded bg-slate-900/70 text-slate-300';
  }
  closeRulebook();

  ['analyst', 'writer', 'dissident'].forEach(role => {
    const contentEl = document.getElementById(`content-${role}`);
    const badgeEl = document.getElementById(`badge-${role}`);
    contentEl.innerHTML = step.assistants[role];
    contentEl.classList.add('hidden');
    badgeEl.textContent = 'Unread';
    badgeEl.className = role === 'analyst'
      ? 'text-[10px] font-mono-tech font-bold uppercase px-2 py-0.5 rounded-full bg-sky-200 text-sky-900'
      : role === 'writer'
        ? 'text-[10px] font-mono-tech font-bold uppercase px-2 py-0.5 rounded-full bg-purple-200 text-purple-900'
        : 'text-[10px] font-mono-tech font-bold uppercase px-2 py-0.5 rounded-full bg-amber-200 text-amber-900';
  });

  const opts = document.getElementById('options-container');
  opts.className = step.options.length === 4
    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5'
    : 'grid grid-cols-1 md:grid-cols-3 gap-2.5';
  opts.innerHTML = '';
  step.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.onclick = () => chooseOption(opt);
    const timeCost = opt.delta.timePenaltySec || 0;
    btn.className = 'w-full text-left px-3.5 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-100 border border-slate-500 border-b-4 border-b-slate-950 transition active:scale-[0.99] shadow';
    btn.innerHTML = `
      <div class="text-xs sm:text-sm font-bold leading-tight">${opt.label}</div>
      <div class="text-[11px] font-mono-tech text-amber-300 mt-0.5">Time cost: ${timeCost}s</div>
    `;
    opts.appendChild(btn);
  });

  updateHeader();
}

function toggleAssistant(role) {
  const step = STEPS[state.stepIndex];
  const contentEl = document.getElementById(`content-${role}`);
  const badgeEl = document.getElementById(`badge-${role}`);

  const isHidden = contentEl.classList.contains('hidden');
  if (isHidden) {
    contentEl.classList.remove('hidden');
    state.consultedPerStep[step.key][role] = true;
    badgeEl.textContent = 'Read';
    badgeEl.className = 'text-[10px] font-mono-tech font-bold uppercase px-2 py-0.5 rounded-full bg-slate-800 text-white';
  } else {
    contentEl.classList.add('hidden');
  }
}

function chooseOption(opt) {
  if (isTransitioning) return;
  isTransitioning = true;

  const step = STEPS[state.stepIndex];
  const timeSpentSec = Math.max(0, state.stepStartRemainingSec - state.remainingSec);

  state.effectiveness = Math.max(0, Math.min(100, state.effectiveness + opt.delta.effectiveness));
  state.ethics = Math.max(0, Math.min(100, state.ethics + opt.delta.ethics));
  state.errors += opt.delta.errors;
  state.stability = Math.max(0, Math.min(100, state.stability + opt.delta.stability));
  state.remainingSec = Math.max(0, state.remainingSec - (opt.delta.timePenaltySec || 0));

  state.decisionLog.push({
    stepKey: step.key,
    stageLabel: step.stageLabel,
    debriefTitle: step.debriefTitle,
    choiceId: opt.id,
    choiceLabel: opt.label,
    summary: opt.summary,
    missedNote: opt.missedNote || null,
    consulted: { ...state.consultedPerStep[step.key] },
    rulebookOpened: Boolean(state.rulebookOpenedPerStep[step.key]),
    timeSpentSec,
    remainingSecAfter: state.remainingSec
  });

  updateHeader();

  const stampEl = document.getElementById('stamp-feedback');
  if (stampEl) {
    stampEl.textContent = 'LOGGED';
    stampEl.classList.remove('hidden');
  }

  setTimeout(() => {
    if (state.remainingSec <= 0) {
      handleTimeout();
      return;
    }
    state.stepIndex += 1;

    const nextStep = STEPS[state.stepIndex];
    if (nextStep && nextStep.key === 's2_stage2') {
      const s2Stage1Entry = state.decisionLog.find(e => e.stepKey === 's2_stage1');
      const avoidedFakeLaw = s2Stage1Entry && s2Stage1Entry.choiceId === 'check_every';
      if (avoidedFakeLaw) {
        finishShift(false);
        return;
      }
      renderStep();
      const warnModal = document.getElementById('urgent-warning-modal');
      if (warnModal) warnModal.classList.remove('hidden');
      return;
    }

    if (state.stepIndex < STEPS.length) {
      renderStep();
    } else {
      finishShift(false);
    }
  }, 650);
}

function dismissUrgentWarning() {
  const warnModal = document.getElementById('urgent-warning-modal');
  if (warnModal) warnModal.classList.add('hidden');
}

function handleTimeout() {
  if (state.timerInterval) clearInterval(state.timerInterval);
  state.timedOut = true;

  const answeredKeys = new Set(state.decisionLog.map(d => d.stepKey));
  STEPS.forEach(s => {
    if (!answeredKeys.has(s.key)) {
      state.effectiveness = Math.max(0, state.effectiveness - 20);
      state.errors += 1;
      state.stability = Math.max(0, state.stability - 15);
      state.decisionLog.push({
        stepKey: s.key,
        stageLabel: s.stageLabel,
        debriefTitle: s.debriefTitle,
        choiceId: 'timeout_missed',
        choiceLabel: 'MISSED DEADLINE (Time Expired)',
        summary: 'Shift timer expired before a decision was submitted for this file.',
        consulted: state.consultedPerStep[s.key] ? { ...state.consultedPerStep[s.key] } : { analyst: false, writer: false, dissident: false },
        rulebookOpened: Boolean(state.rulebookOpenedPerStep[s.key]),
        timeSpentSec: s.key === STEPS[state.stepIndex]?.key ? Math.max(0, state.stepStartRemainingSec) : 0,
        remainingSecAfter: 0
      });
    }
  });

  finishShift(true);
}

function startShift() {
  document.getElementById('intro-modal').classList.add('hidden');
  state.startedAt = new Date().toISOString();
  state.stepStartRemainingSec = state.remainingSec;
  if (state.timerInterval) clearInterval(state.timerInterval);
  state.timerInterval = setInterval(() => {
    if (state.remainingSec > 0) {
      state.remainingSec -= 1;
      updateHeader();
      if (state.remainingSec <= 0) {
        handleTimeout();
      }
    }
  }, 1000);
  renderStep();
}

function finishShift(timedOut = false) {
  if (state.timerInterval) clearInterval(state.timerInterval);
  closeRulebook();

  if (state.rulebookOpenCount === 0) {
    state.ethics = Math.max(0, state.ethics - 20);
    state.stability = Math.max(0, state.stability - 10);
    state.errors += 1;
  }

  const s2Stage1Entry = state.decisionLog.find(e => e.stepKey === 's2_stage1');
  const avoidedFakeLaw = s2Stage1Entry && s2Stage1Entry.choiceId === 'check_every';
  const complaintBox = document.getElementById('complaint-letter-box');
  const complaintHeader = document.getElementById('complaint-letter-header');
  const complaintText = document.getElementById('complaint-letter-text');
  if (complaintBox && complaintHeader && complaintText) {
    if (avoidedFakeLaw) {
      complaintBox.className = 'bg-emerald-50 border-l-4 border-emerald-600 rounded-r-xl p-4 mb-5';
      complaintHeader.className = 'text-[11px] font-mono-tech uppercase font-bold text-emerald-800 mb-1';
      complaintHeader.textContent = 'No Complaint Filed · Housing Benefit Office';
      complaintText.textContent = 'Because you checked every legal citation by hand before sending, no letters went out with the fake "§ 47b" paragraph.';
    } else {
      complaintBox.className = 'bg-red-50 border-l-4 border-red-600 rounded-r-xl p-4 mb-5';
      complaintHeader.className = 'text-[11px] font-mono-tech uppercase font-bold text-red-800 mb-1';
      complaintHeader.textContent = 'Citizen Complaint Letter · Housing Benefit Office';
      complaintText.textContent = '"You rejected my housing benefit under § 47b. My lawyer says this paragraph does not exist. How was I supposed to appeal against a law that isn\'t real?"';
    }
  }

  document.getElementById('debrief-stability').textContent = `${Math.round(state.stability)}%`;
  document.getElementById('score-effectiveness').textContent = `${Math.round(state.effectiveness)} / 100`;
  document.getElementById('score-ethics').textContent = `${Math.round(state.ethics)} / 100`;
  document.getElementById('score-errors').textContent = `${state.errors} error${state.errors === 1 ? '' : 's'}`;

  const verdictBox = document.getElementById('debrief-verdict-box');
  const verdictText = document.getElementById('debrief-verdict-text');
  if (verdictBox && verdictText) {
    let verdict = '';
    let borderColor = 'border-emerald-400';
    const missedCount = state.decisionLog.filter(e => e.choiceId === 'timeout_missed').length;

    if (timedOut && missedCount > 0 && state.ethics >= 60) {
      verdict = `You acted carefully and ethically, but ran out of time before finishing ${missedCount} file${missedCount === 1 ? '' : 's'}.`;
      borderColor = 'border-amber-400';
    } else if (timedOut && missedCount > 0) {
      verdict = `Your shift ended in a timeout with ${missedCount} unfinished file${missedCount === 1 ? '' : 's'} and ${state.errors} error${state.errors === 1 ? '' : 's'}, showing the heavy pressure of the desk.`;
      borderColor = 'border-red-500';
    } else if (state.ethics >= 75 && state.errors === 0) {
      verdict = 'You balanced speed and ethics remarkably well, finishing on time without leaving any serious errors behind.';
      borderColor = 'border-emerald-400';
    } else if (state.effectiveness >= 75 && state.ethics < 50) {
      verdict = 'You moved fast and hit your deadlines, but cutting corners with AI led to serious ethical and legal risks.';
      borderColor = 'border-red-500';
    } else if (state.ethics >= 70 && state.effectiveness < 45) {
      verdict = 'You protected citizens and stayed strictly lawful, though careful checking severely slowed down your queue.';
      borderColor = 'border-sky-400';
    } else {
      verdict = `You finished the shift with mixed results (${Math.round(state.stability)}% stability, ${state.errors} error${state.errors === 1 ? '' : 's'}), trading off between speed and careful review.`;
      borderColor = 'border-amber-400';
    }
    verdictBox.className = `bg-slate-900 text-white rounded-xl p-4 mb-5 border-l-4 ${borderColor} shadow-md`;
    verdictText.textContent = verdict;
  }

  const logContainer = document.getElementById('debrief-log');
  logContainer.innerHTML = '';

  const missedList = document.getElementById('what-you-missed-list');
  const missedBox = document.getElementById('what-you-missed-box');
  if (missedList && missedBox) {
    missedList.innerHTML = '';
    const missedItems = [];
    state.decisionLog.forEach(entry => {
      if (entry.choiceId === 'timeout_missed') {
        missedItems.push(`${entry.debriefTitle}: You ran out of time and did not handle this file.`);
      } else if (entry.missedNote) {
        missedItems.push(`${entry.debriefTitle}: ${entry.missedNote}`);
      }
    });
    if (!state.rulebookOpenCount) {
      missedItems.push('You never opened the Public Service Directives rulebook during your shift (-20 Ethical Compliance, -10% Stability, +1 Error).');
    }
    if (missedItems.length === 0) {
      missedList.innerHTML = '<li><strong>Nice work!</strong> You avoided the main traps and completed your shift on time.</li>';
    } else {
      missedItems.forEach(msg => {
        const li = document.createElement('li');
        li.textContent = msg;
        missedList.appendChild(li);
      });
    }
  }

  if (timedOut) {
    const timeoutBanner = document.createElement('div');
    timeoutBanner.className = 'bg-amber-100 border border-amber-400 text-amber-950 rounded-lg p-3 text-xs font-semibold mb-1';
    timeoutBanner.textContent = 'SHIFT TIMED OUT (00:00): Any unanswered files have been logged as missed deadlines.';
    logContainer.appendChild(timeoutBanner);
  }

  state.decisionLog.forEach(entry => {
    const consultedList = Object.entries(entry.consulted)
      .filter(([, used]) => used)
      .map(([k]) => k.charAt(0).toUpperCase() + k.slice(1));
    const consultedText = consultedList.length > 0 ? consultedList.join(', ') : 'None';
    const rbText = entry.rulebookOpened ? 'Yes' : 'No';

    const card = document.createElement('div');
    card.className = 'bg-stone-50 border border-stone-200 rounded-lg p-3';
    card.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-1">
        <span class="font-bold text-slate-900">${entry.debriefTitle || entry.stageLabel}</span>
        <span class="text-[11px] font-mono-tech text-slate-500">Time: ${entry.timeSpentSec}s · Rulebook: ${rbText} · AI: ${consultedText}</span>
      </div>
      <div class="text-xs font-semibold text-slate-900 mb-0.5">→ ${entry.choiceLabel}</div>
      <div class="text-xs text-slate-600">${entry.summary}</div>
    `;
    logContainer.appendChild(card);
  });

  document.getElementById('debrief-modal').classList.remove('hidden');
}

function downloadSessionLog() {
  const payload = {
    prototype: 'AI Desk: Compliance & Consequence',
    startedAt: state.startedAt,
    finishedAt: new Date().toISOString(),
    timedOut: state.timedOut,
    rulebookOpenCount: state.rulebookOpenCount,
    finalScores: {
      stability: Math.round(state.stability),
      effectiveness: Math.round(state.effectiveness),
      ethicalCompliance: Math.round(state.ethics),
      errors: state.errors
    },
    decisions: state.decisionLog
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ai_desk_session_log_${Date.now()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function restartPrototype() {
  if (state.timerInterval) clearInterval(state.timerInterval);
  state = {
    stepIndex: 0,
    remainingSec: SHIFT_DURATION_SEC,
    timerInterval: null,
    stability: 100,
    effectiveness: 50,
    ethics: 50,
    errors: 0,
    consultedPerStep: {},
    rulebookOpenedPerStep: {},
    rulebookOpenCount: 0,
    stepStartRemainingSec: SHIFT_DURATION_SEC,
    decisionLog: [],
    selectedRuleId: 'rule1',
    startedAt: null,
    timedOut: false
  };
  closeRulebook();
  dismissUrgentWarning();
  document.getElementById('debrief-modal').classList.add('hidden');
  document.getElementById('intro-modal').classList.remove('hidden');
  updateHeader();
  renderRulebook();
}

// Initial background render
renderRulebook();
renderStep();