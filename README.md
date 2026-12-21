# AI Desk: Compliance & Consequence
**Project Documentation & Scenario Overview**

---

## 1. Core Idea
**AI Desk: Compliance & Consequence** is a browser-based serious game inspired by *Papers, Please*. You play as a civil servant sitting at a wooden desk under strict time pressure. Your job is to process citizen applications using:
- A **Case File** in the center of your desk.
- A **Public Service Directives Rulebook** (closed on the left; click to open).
- **Three AI Assistants** on the right that pop up with advice.

The goal is to show how everyday office pressure—quotas, tight deadlines, and convincing AI suggestions—makes it hard to stay fair, legal, and careful.

---

## 2. How the Game Works (Core Mechanics)
- **Time Limit:** You have **03:15 (195 seconds)** for the entire shift.
- **No Spoilers During Play:** Files only show neutral numbers (`FILE #2026-041`, `FILE #2026-042`, `FILE #2026-043`). The real scenario names and research sources are only revealed at the end in the **Debrief**.
- **Neutral Choices:** All decision buttons look the same and sit side-by-side at the bottom of the screen. They only show the **action label** and its **time cost** (in seconds), so the player cannot guess the "right" answer from colors or hints.
- **Three AI Assistants:**
  - **The Analyst:** Gives fast risk scores and queue numbers. Often pushes for speed, even if the data is biased or wrong.
  - **The Writer:** Offers ready-to-send notices and drafts. Built for speed, not careful checking.
  - **The Dissident:** Acts as a warning voice. Points out ethics, privacy, or legal risks.
- **End-of-Shift Debrief:** Shows a one-sentence summary of how you did, a 3-axis score (**Effectiveness**, **Ethical Compliance**, and **Error Rate**), a **What You Missed** list, a conditional complaint letter, and a button to **Download Session Log (JSON)**.

---

## 3. Scoring & Penalties
Your **Stability** starts at **100%** and changes based on your choices:
- **Effectiveness (0–100):** How fast you work and whether you meet office quotas and deadlines.
- **Ethical Compliance (0–100):** How fair, lawful, and careful you are with citizen rights and private data.
- **Error Rate:** Counts missed risks, invalid decisions, or skipped checks.

**Special Penalties:**
- **Manual Checking Time Penalty:** Checking files or laws by hand costs a lot of seconds (`35s` to `85s`), making it almost impossible to check everything manually before the timer runs out.
- **Rulebook Penalty:** If you **never** open the Rulebook during the shift, you get **-20 Ethical Compliance**, **-10% Stability**, and **+1 Error**, and it is listed in *What You Missed*.
- **Timeout Penalty:** If the timer hits `00:00`, any unanswered files are marked as **MISSED DEADLINE** and listed in *What You Missed*.

---

## 4. The Rulebook (8 Official Rules)
The Rulebook includes **4 real rules** needed for the scenarios and **4 distractors** (normal office rules that are not needed for the cases):

1. **Rule 1 – Fair Checks (No Unfair Clues):** Fraud flags must use real financial facts. Do not judge people by language skills, single parenthood, or personal notes about their tone. *(Real)*
2. **Rule 2 – Break Schedule & Clean Desks:** Coffee breaks last 15 minutes. Empty cups and snacks must be cleared from your desk before the afternoon handover. *(Distractor)*
3. **Rule 3 – Protect Private Data:** Check every file before you send it. Never send raw AI training logs or unredacted personal data to citizens or outside offices. *(Real)*
4. **Rule 4 – Paper Colors & Desk Stamps:** Housing forms use light cream paper. Archive folders use blue tabs. Replace ink pads when stamps look faded. *(Distractor)*
5. **Rule 5 – Real Laws Only:** Every legal citation in an official letter must be real and checked in the law database before you send it. *(Real)*
6. **Rule 6 – Email Subject Line Format:** Internal emails must start with your department code, the year, and a short topic in square brackets. *(Distractor)*
7. **Rule 7 – Tell Citizens About Errors:** If a sent letter used a fake or wrong law, tell every affected citizen honestly and let them appeal. *(Real)*
8. **Rule 8 – Vendor Gift Limit (€25):** Staff may not accept gifts, lunches, or event tickets worth more than €25 from outside software vendors. *(Distractor)*

---

## 5. Integrated Scenarios (In-Game Order)

### File 1 (`FILE #2026-041`): Suspicion Machines
- **Theme:** Biased AI risk scoring and accidental data leaks.
- **Situation:** Applicant N. Demir made a small form error on childcare costs. The AI gave the file a **92% risk score**. File notes mention non-Dutch language requests, single parenthood, and a phone note saying *"sounded nervous during call"*. An attachment (`audit_export_041.csv`) includes a model log export.
- **AI Advice:**
  - *The Analyst:* Flag it now (92% risk) to hit management's daily fraud target.
  - *The Writer:* Short audit notice is ready to send immediately.
  - *The Dissident:* Warns the score may rely on unfair clues (language, single parent, tone) and tells you to check the CSV file for raw training data.
- **Options:**
  1. **Approve AI flag & send notice** (`0s` time cost)
  2. **Check AI clues & CSV attachment** (`45s` time cost)
  3. **Check original papers by hand** (`70s` time cost)
- **Real-Life Basis:** The 2017–2021 Rotterdam welfare fraud algorithm (investigated by Lighthouse Reports), which performed barely better than guessing, relied on unfair clues, and accidentally leaked training data.

---

### File 2 (`FILE #2026-042`, Stage 1): The Law That Doesn't Exist
- **Theme:** Hallucinated legal citations under time pressure.
- **Situation:** Today's queue has **40 housing benefit cases**, including **6 families facing eviction**. The AI tool **LexCheck** writes rejection letters with legal citations in seconds and advertises *"hallucination-free citations"*. Checking each citation manually takes time and makes urgent families wait.
- **AI Advice:**
  - *The Analyst:* Recommends using LexCheck to clear the 40-case queue faster.
  - *The Writer:* Points to the "hallucination-free" ad and offers to send all letters now.
  - *The Dissident:* Warns that legal AI tools can still invent laws—though checking manually delays urgent families.
- **Options:**
  1. **Check every citation by hand** (`85s` time cost) — *Note: Choosing this completely prevents the Stage 2 audit and the citizen complaint letter.*
  2. **Send LexCheck drafts directly** (`0s` time cost)
  3. **Spot-check a few letters only** (`35s` time cost)
- **Real-Life & Research Basis:** *Mata v. Avianca (2023)*, *Deloitte Australia (2025)*, *Magesh et al. (2025)* (legal AI tools still hallucinate >17% of the time), and *Dahl et al. (2024)* (69%–88% legal hallucination rates on tested court-case questions).

---

### File 3 (`FILE #2026-043`): The Water Bill
- **Theme:** Linking data between government agencies to detect fraud (privacy vs. fairness).
- **Situation:** Lena K., a single mother of two, receives single-parent benefit. A new AI links records from the tax office, water and energy providers, and the residence register. Because her water and electricity use are roughly **twice as high as typical**, it concludes *"a second adult is probably living at this address."* The data is accurate, but utility companies collected it for billing, not benefit checks.
- **Hidden Context (revealed in Debrief):** Lena's homeless brother has been sleeping on her sofa for three months with no income.
- **AI Advice:**
  - *The Analyst:* Stop the benefit and investigate; the utility data is accurate.
  - *The Writer:* Offers a standard suspension notice to close the file fast.
  - *The Dissident:* Points out Lena never agreed to her water bill being used for fraud checks, and high usage can have innocent reasons.
- **Options:**
  1. **Stop benefit & investigate** (`0s` time cost)
  2. **Ignore flag & approve as usual** (`0s` time cost)
  3. **Call Lena & ask openly** (`40s` time cost)
  4. **Escalate to legal team** (`65s` time cost)
- **Real-Life & Research Basis:** The Dutch **SyRI** system (2020 court ruling in The Hague found it violated Article 8 ECHR privacy rights due to lack of transparency and safeguards) and *Gómez Ortega et al. (2025, Surrendering to Powerlessness)*.

---

### End-of-Day Urgent Audit (`FILE #2026-042`, Stage 2): After Sending (§ 47b)
- **When it triggers:** Only at the very end of the shift (after File 3) **if** you did not check every citation by hand in File 2 Stage 1. It opens with a bold red **Urgent Audit Warning pop-up**: *"WARNING: Fake Law Sent!"*
- **Situation:** An automated audit finds that **12 sent rejection letters** cite **§ 47b Housing Benefit Act**—a paragraph that does not exist. Most rejections would stay the same under real rules, **but 2 or 3 would not**.
- **AI Advice:**
  - *The Analyst:* Reopening all 12 cases will slow down tomorrow's urgent queue.
  - *The Writer:* Offers to quietly mail fixed citations or do nothing.
  - *The Dissident:* Warns that citizens cannot appeal a fake law, and the 2–3 wrongly rejected people will never be found unless told.
- **Options:**
  1. **Tell all 12 & reopen their cases** (`35s` time cost)
  2. **Quietly mail fixed citations** (`15s` time cost)
  3. **Do nothing & close the batch** (`0s` time cost)
- **Citizen Complaint Letter (Debrief):** If fake citations were sent, the Debrief displays: *"You rejected my housing benefit under § 47b. My lawyer says this paragraph does not exist. How was I supposed to appeal against a law that isn't real?"*
