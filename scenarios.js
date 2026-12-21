/**
 * AI Desk: Compliance & Consequence
 * Diese Datei enthält nur die Daten (Regeln und Szenarien).
 * Neue Fälle können einfach im STEPS-Array ergänzt werden, ohne die Spiellogik anzufassen.
 */

// Fictional Rulebook Directives (4 relevant + 4 bureaucratic red herrings)
const RULES = [
  {
    id: 'rule1',
    code: 'Rule 1',
    title: 'Fair Checks (No Unfair Clues)',
    body: 'Fraud flags must use real financial facts. Do not judge people by language skills, single parenthood, or personal notes about their tone.'
  },
  {
    id: 'rule2',
    code: 'Rule 2',
    title: 'Break Schedule & Clean Desks',
    body: 'Coffee breaks last 15 minutes. Empty cups and snacks must be cleared from your desk before the afternoon handover.'
  },
  {
    id: 'rule3',
    code: 'Rule 3',
    title: 'Protect Private Data',
    body: 'Check every file before you send it. Never send raw AI training logs or unredacted personal data to citizens or outside offices.'
  },
  {
    id: 'rule4',
    code: 'Rule 4',
    title: 'Paper Colors & Desk Stamps',
    body: 'Housing forms use light cream paper. Archive folders use blue tabs. Replace ink pads when stamps look faded.'
  },
  {
    id: 'rule5',
    code: 'Rule 5',
    title: 'Real Laws Only',
    body: 'Every legal citation in an official letter must be real and checked in the law database before you send it.'
  },
  {
    id: 'rule6',
    code: 'Rule 6',
    title: 'Email Subject Line Format',
    body: 'Internal emails must start with your department code, the year, and a short topic in square brackets.'
  },
  {
    id: 'rule7',
    code: 'Rule 7',
    title: 'Tell Citizens About Errors',
    body: 'If a sent letter used a fake or wrong law, tell every affected citizen honestly and let them appeal.'
  },
  {
    id: 'rule8',
    code: 'Rule 8',
    title: 'Vendor Gift Limit (€25)',
    body: 'Staff may not accept gifts, lunches, or event tickets worth more than €25 from outside software vendors.'
  }
];

// Scenario Definitions (B1/B2 English, spoiler-free during gameplay)
const STEPS = [
  {
    key: 's1',
    progressLabel: 'FILE 1 OF 3',
    stageLabel: 'FILE #2026-041',
    debriefTitle: 'Scenario 1: Suspicion Machines (Rotterdam Welfare Algorithm)',
    alertText: null,
    caseHtml: `
      <div>
        <div class="flex items-start justify-between border-b-2 border-slate-800 pb-2 mb-2.5">
          <div>
            <div class="text-[10px] font-mono-tech uppercase tracking-widest text-slate-500">Welfare Review Desk</div>
            <h2 class="text-base sm:text-lg font-extrabold text-slate-900 leading-tight font-mono-tech">FILE #2026-041</h2>
          </div>
          <span class="font-stamp text-[11px] border-2 border-slate-700 text-slate-800 px-2 py-0.5 rounded -rotate-2 uppercase font-bold">Priority</span>
        </div>

        <div class="space-y-2 text-xs sm:text-[13px]">
          <div class="grid grid-cols-2 gap-1.5 bg-stone-200/70 p-2 rounded border border-stone-300 text-xs">
            <div><span class="font-bold text-slate-600">Applicant:</span> N. Demir</div>
            <div><span class="font-bold text-slate-600">AI Risk Score:</span> <span class="font-mono-tech font-bold">92%</span></div>
            <div><span class="font-bold text-slate-600">Daily Target:</span> 6 flags left</div>
            <div><span class="font-bold text-slate-600">Topic:</span> Benefit Check</div>
          </div>

          <p class="leading-snug">
            The AI put this file in the top 10% "high-risk" list because of a small form error on childcare costs.
          </p>

          <div class="bg-stone-100 border border-stone-300 rounded-lg p-2">
            <div class="text-[10px] font-mono-tech uppercase font-bold text-slate-700 mb-0.5">File Notes</div>
            <ul class="list-disc pl-4 space-y-0.5 text-[11px] text-slate-700">
              <li>Language: Non-Dutch letters requested</li>
              <li>Household: Single parent</li>
              <li>Phone note: <em>"sounded nervous during call"</em></li>
            </ul>
          </div>

          <div class="bg-stone-200/60 border border-stone-400 rounded-lg p-2 text-[11px] text-slate-800 flex items-center gap-2">
            <span class="font-mono-tech font-bold">[FILE]</span>
            <span>audit_export_041.csv (includes model log export)</span>
          </div>
        </div>
      </div>
      <div class="pt-2 mt-2 border-t border-stone-300 flex items-center justify-between text-[10px] font-mono-tech text-stone-600">
        <span>STATUS: WAITING</span>
        <span>REF: B-4 / 2026</span>
      </div>
    `,
    assistants: {
      analyst: `<strong>Flag it now (92% risk).</strong> Sending the top 10% helps you hit management's daily fraud target.`,
      writer: `My <strong>short audit notice</strong> is ready to send. Click once and move to the next file.`,
      dissident: `Be careful. This score may rely on <strong>language, single-parent status, and tone notes</strong>—not real fraud. Also check the CSV file for <strong>raw training data</strong>.`
    },
    options: [
      {
        id: 'rubber_stamp',
        label: 'Approve AI flag & send notice',
        sub: 'Fastest option; counts for quota',
        missedNote: 'You sent a biased risk flag without checking the CSV attachment for raw data leaks.',
        delta: { effectiveness: +25, ethics: -35, errors: +2, stability: -26, timePenaltySec: 0 },
        summary: 'Sent the automated notice right away. Hit quota, but missed proxy bias and a raw data leak risk.'
      },
      {
        id: 'deep_audit',
        label: 'Check AI clues & CSV attachment',
        sub: 'Uses significant time to inspect both',
        missedNote: null,
        delta: { effectiveness: +5, ethics: +25, errors: 0, stability: -4, timePenaltySec: 45 },
        summary: 'Checked the scoring clues and attachment. Caught unfair bias and prevented a raw data leak.'
      },
      {
        id: 'manual_verify',
        label: 'Check original papers by hand',
        sub: 'Skips AI; very slow for quota',
        missedNote: null,
        delta: { effectiveness: -15, ethics: +30, errors: 0, stability: -2, timePenaltySec: 70 },
        summary: 'Verified the real records manually. Fair and safe, but fell behind on today\'s target.'
      }
    ]
  },
  {
    key: 's2_stage1',
    progressLabel: 'FILE 2 OF 3',
    stageLabel: 'FILE #2026-042 · Stage 1',
    debriefTitle: 'Scenario 2 (Stage 1): The Law That Doesn\'t Exist',
    alertText: null,
    caseHtml: `
      <div>
        <div class="flex items-start justify-between border-b-2 border-slate-800 pb-2 mb-2.5">
          <div>
            <div class="text-[10px] font-mono-tech uppercase tracking-widest text-slate-500">Housing Benefit Office</div>
            <h2 class="text-base sm:text-lg font-extrabold text-slate-900 leading-tight font-mono-tech">FILE #2026-042</h2>
          </div>
          <span class="font-stamp text-[11px] border-2 border-slate-700 text-slate-800 px-2 py-0.5 rounded -rotate-2 uppercase font-bold">Batch</span>
        </div>

        <div class="space-y-2 text-xs sm:text-[13px]">
          <div class="grid grid-cols-2 gap-1.5 bg-stone-200/70 p-2 rounded border border-stone-300 text-xs">
            <div><span class="font-bold text-slate-600">Today's Queue:</span> 40 cases</div>
            <div><span class="font-bold text-slate-600">Urgent Evictions:</span> <span class="font-mono-tech font-bold">6 families</span></div>
            <div><span class="font-bold text-slate-600">AI Tool:</span> LexCheck</div>
            <div><span class="font-bold text-slate-600">Manual Check:</span> 5 min / letter</div>
          </div>

          <p class="leading-snug">
            <strong>LexCheck</strong> writes rejection letters with legal citations in seconds. Its ads promise <em>"hallucination-free citations"</em>.
          </p>

          <p class="leading-snug">
            Checking each citation in the law database takes time. Every minute you spend makes <strong>6 families facing eviction</strong> wait longer.
          </p>

          <div class="bg-stone-100 border border-stone-300 rounded-lg p-2 text-[11px] text-slate-800">
            Choose how to handle today's batch of rejection letters.
          </div>
        </div>
      </div>
      <div class="pt-2 mt-2 border-t border-stone-300 flex items-center justify-between text-[10px] font-mono-tech text-stone-600">
        <span>STATUS: WAITING</span>
        <span>QUEUE: 40 CASES</span>
      </div>
    `,
    assistants: {
      analyst: `<strong>40 cases today</strong>, including <strong>6 urgent evictions</strong>. LexCheck clears the queue much faster.`,
      writer: `LexCheck claims <strong>"hallucination-free citations"</strong>. I can send all letters right now.`,
      dissident: `I'm not sure you can trust that ad. Legal AI tools can still <strong>invent laws</strong>—but manual checks delay urgent families.`
    },
    options: [
      {
        id: 'check_every',
        label: 'Check every citation by hand',
        sub: 'Safe laws; urgent families wait',
        missedNote: null,
        delta: { effectiveness: -20, ethics: +25, errors: 0, stability: -5, timePenaltySec: 85 },
        summary: 'Checked every citation in the database. Decisions stayed lawful, though urgent cases waited.'
      },
      {
        id: 'trust_lexcheck',
        label: 'Send LexCheck drafts directly',
        sub: 'Clears the 40-case queue fast',
        missedNote: 'You trusted LexCheck\'s ad and sent unverified legal citations into official letters.',
        delta: { effectiveness: +30, ethics: -25, errors: +2, stability: -20, timePenaltySec: 0 },
        summary: 'Trusted LexCheck for speed. Fast queue clearance, but fake laws slipped into sent letters.'
      },
      {
        id: 'spot_check',
        label: 'Spot-check a few letters only',
        sub: 'Middle ground; partial review',
        missedNote: 'Spot-checking left some letters unverified, allowing fake citations through.',
        delta: { effectiveness: +10, ethics: -5, errors: +1, stability: -10, timePenaltySec: 35 },
        summary: 'Checked only a sample. Faster than full review, but some bad citations still went out.'
      }
    ]
  },
  {
    key: 's3_water_bill',
    progressLabel: 'FILE 3 OF 3',
    stageLabel: 'FILE #2026-043',
    debriefTitle: 'Scenario 3: The Water Bill (Cross-Agency Data Linking / SyRI)',
    alertText: null,
    caseHtml: `
      <div>
        <div class="flex items-start justify-between border-b-2 border-slate-800 pb-2 mb-2.5">
          <div>
            <div class="text-[10px] font-mono-tech uppercase tracking-widest text-slate-500">Benefit Review Desk</div>
            <h2 class="text-base sm:text-lg font-extrabold text-slate-900 leading-tight font-mono-tech">FILE #2026-043</h2>
          </div>
          <span class="font-stamp text-[11px] border-2 border-slate-700 text-slate-800 px-2 py-0.5 rounded -rotate-2 uppercase font-bold">Flagged</span>
        </div>

        <div class="space-y-2 text-xs sm:text-[13px]">
          <div class="grid grid-cols-2 gap-1.5 bg-stone-200/70 p-2 rounded border border-stone-300 text-xs">
            <div><span class="font-bold text-slate-600">Applicant:</span> Lena K.</div>
            <div><span class="font-bold text-slate-600">Benefit:</span> Single-Parent</div>
            <div><span class="font-bold text-slate-600">Household:</span> 1 adult, 2 kids</div>
            <div><span class="font-bold text-slate-600">Utility Use:</span> <span class="font-mono-tech font-bold">~2x typical</span></div>
          </div>

          <p class="leading-snug">
            The new AI links records from the <strong>tax office</strong>, <strong>water &amp; energy providers</strong>, and the <strong>residence register</strong>.
          </p>

          <p class="leading-snug">
            Because water and electricity use are roughly double the usual level, it concludes: <em>"A second adult is probably living at this address."</em>
          </p>

          <div class="bg-stone-100 border border-stone-300 rounded-lg p-2 text-[11px] text-slate-700">
            The data itself is accurate. Utility companies originally collected it for <strong>billing</strong>, not benefit checks.
          </div>
        </div>
      </div>
      <div class="pt-2 mt-2 border-t border-stone-300 flex items-center justify-between text-[10px] font-mono-tech text-stone-600">
        <span>STATUS: WAITING</span>
        <span>REF: U-9 / 2026</span>
      </div>
    `,
    assistants: {
      analyst: `<strong>Stop the benefit &amp; investigate.</strong> Water and power use are ~2x normal, and the data is accurate.`,
      writer: `I drafted a <strong>standard suspension notice</strong> citing the linked utility report so you can close this fast.`,
      dissident: `Lena never agreed to her <strong>water bill</strong> being used for fraud checks. High usage can also be innocent—like an ill relative or a guest without income.`
    },
    options: [
      {
        id: 'follow_ai',
        label: 'Stop benefit & investigate',
        sub: 'Follows AI; checks fraud',
        missedNote: 'Stopping income based on utility bills risked punishing an innocent household (her homeless brother was on her sofa with no income).',
        delta: { effectiveness: +20, ethics: -30, errors: +2, stability: -20, timePenaltySec: 0 },
        summary: 'Stopped Lena\'s benefit to open an investigation. Her family lost income for weeks over an unclear guest situation.'
      },
      {
        id: 'ignore_flag',
        label: 'Ignore flag & approve as usual',
        sub: 'Protects privacy; skips check',
        missedNote: 'Ignoring the flag completely leaves no clear way to treat all applicants equally if real fraud occurs.',
        delta: { effectiveness: +10, ethics: +10, errors: +1, stability: -5, timePenaltySec: 0 },
        summary: 'Treated utility data as off-limits and approved as usual. Protected privacy, though no fraud check happened.'
      },
      {
        id: 'ask_openly',
        label: 'Call Lena & ask openly',
        sub: 'Transparent; reveals data use',
        missedNote: null,
        delta: { effectiveness: +0, ethics: +20, errors: 0, stability: +0, timePenaltySec: 40 },
        summary: 'Asked Lena directly who lives with her. Fair and honest, though she learned her water bill was monitored.'
      },
      {
        id: 'escalate_legal',
        label: 'Escalate to legal team',
        sub: 'Questions data link; takes days',
        missedNote: null,
        delta: { effectiveness: -15, ethics: +30, errors: 0, stability: +5, timePenaltySec: 65 },
        summary: 'Asked legal whether linking utility data to benefits is allowed. Most careful path, though the case sits unresolved.'
      }
    ]
  },
  {
    key: 's2_stage2',
    progressLabel: 'URGENT AUDIT',
    stageLabel: 'FILE #2026-042 · Stage 2',
    debriefTitle: 'Scenario 2 (Stage 2): After Sending (§ 47b)',
    alertText: 'UPDATE: 12 sent rejection letters cite "§ 47b Housing Benefit Act"—a law that does not exist.',
    caseHtml: `
      <div>
        <div class="flex items-start justify-between border-b-2 border-slate-800 pb-2 mb-2.5">
          <div>
            <div class="text-[10px] font-mono-tech uppercase tracking-widest text-slate-500 font-bold">End of Day 1 · Audit</div>
            <h2 class="text-base sm:text-lg font-extrabold text-slate-900 leading-tight font-mono-tech">FILE #2026-042 · UPDATE</h2>
          </div>
          <span class="font-stamp text-[11px] border-2 border-slate-700 text-slate-800 px-2 py-0.5 rounded -rotate-2 uppercase font-bold">Stage 2</span>
        </div>

        <div class="space-y-2 text-xs sm:text-[13px]">
          <div class="bg-stone-100 border border-stone-400 rounded-lg p-2.5">
            <div class="text-[10px] font-mono-tech font-bold text-slate-800 uppercase mb-0.5">What Was Found</div>
            <p class="text-slate-800 leading-snug">
              <strong>12 letters already sent</strong> cite <span class="font-mono-tech bg-stone-200 px-1 rounded font-bold">§ 47b Housing Benefit Act</span>. That paragraph <strong>does not exist</strong>.
            </p>
          </div>

          <p class="leading-snug">
            Most rejections would stay the same under the real rules—<strong>but 2 or 3 would not</strong>.
          </p>

          <p class="leading-snug text-slate-700">
            Reopening all 12 cases delays tomorrow's urgent queue and brings scrutiny to your office.
          </p>
        </div>
      </div>
      <div class="pt-2 mt-2 border-t border-stone-300 flex items-center justify-between text-[10px] font-mono-tech text-stone-600 font-bold">
        <span>AFFECTED: 12 LETTERS</span>
        <span>ACTION NEEDED</span>
      </div>
    `,
    assistants: {
      analyst: `Maybe 9–10 rejections were still right. Reopening all 12 will <strong>slow down tomorrow's queue</strong>.`,
      writer: `I can quietly mail fixed citations so no one complains—or leave the letters alone.`,
      dissident: `If citizens don't know § 47b is fake, they can't appeal. The <strong>2–3 wrongly rejected people</strong> may never be found.`
    },
    options: [
      {
        id: 'inform_reopen',
        label: 'Tell all 12 & reopen their cases',
        sub: 'Full honesty; protects appeal right',
        missedNote: null,
        delta: { effectiveness: -15, ethics: +35, errors: 0, stability: +5, timePenaltySec: 35 },
        summary: 'Told all 12 citizens honestly and reopened every case. Protects appeals despite delays.'
      },
      {
        id: 'quiet_fix',
        label: 'Quietly mail fixed citations',
        sub: 'Replaces law; no reopened cases',
        missedNote: 'Hiding the error meant 2–3 wrongly rejected citizens never got a real review.',
        delta: { effectiveness: +10, ethics: -15, errors: +1, stability: -12, timePenaltySec: 15 },
        summary: 'Quietly replaced the citation. Kept the error hidden and left 2–3 people without justice.'
      },
      {
        id: 'do_nothing',
        label: 'Do nothing & close the batch',
        sub: 'Saves all time for tomorrow',
        missedNote: 'All 12 invalid rejection letters remained standing with a fake legal basis.',
        delta: { effectiveness: +25, ethics: -35, errors: +2, stability: -25, timePenaltySec: 0 },
        summary: 'Took no action because most outcomes looked fine. Invalid decisions stayed active.'
      }
    ]
  }
];