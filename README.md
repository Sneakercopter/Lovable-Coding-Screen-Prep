# Lovable Coding-Screen Prep

A small Claude Code workspace for practising Lovable-style JavaScript coding screens. Two skills work together: one generates fresh challenges, the other runs you through a realistic mock interview against any challenge you've already generated.

## Setup

Before the skills will produce useful output, replace the placeholder in `Coding-Screen-Prompt.txt` at the project root with the actual prompt / brief you've been given for the coding screen (the format description, time-box, expectations, etc.).

The `generate-new-challenge` skill reads this file every run and uses it as the source of truth for what shape of challenge to produce. If you leave the placeholder in, the generated challenges will reflect only the placeholder text and won't match the real screen.

`Coding-Screen-Prompt.txt` is treated as **read-only** by the skills — they will never modify it. Edit it yourself.

## Project layout

```
Lovable-Coding-Screen-Prep/
├── Coding-Screen-Prompt.txt        # the brief — replace before first run
├── Challenges/                     # one folder per generated challenge
│   └── {three-word-name}/
│       ├── challenge.js            # bare snippet shown to the candidate
│       ├── challenge-detail.md     # interviewer notes (do not read before sitting the challenge)
│       └── feedback-*.md           # written by interview-me after each run
└── .claude/skills/
    ├── generate-new-challenge/
    └── interview-me/
```

## Skills

### `/generate-new-challenge`

Creates one new JavaScript challenge tailored to the brief in `Coding-Screen-Prompt.txt`, written into a fresh folder under `Challenges/`.

**Usage**

```
/generate-new-challenge
```

Takes no arguments. Each invocation produces exactly one new folder containing:

- `challenge.js` — a bare 10–35 line snippet (no example calls, no expected-output comments).
- `challenge-detail.md` — full interviewer reference: problem statement, concepts tested, expected reasoning, full solution, pitfalls, follow-up question bank, rubric, and time expectation.

The skill surveys existing folders in `Challenges/` to avoid repeating concepts or framings, so running it repeatedly builds up a varied set.

**Tip:** don't open `challenge-detail.md` for a challenge you intend to attempt — it contains the solution and the rubric. Only `challenge.js` should be visible while you're sitting the interview.

### `/interview-me <challenge-folder-name>`

Runs an adaptive mock coding-screen interview against an existing challenge folder, then writes timestamped feedback.

**Usage**

```
/interview-me silent-order-aggregator
```

The argument is the folder name under `Challenges/` (not a path). The folder must contain both `challenge.js` and `challenge-detail.md` — otherwise the skill aborts with an error.

**What it does**

1. Loads the challenge privately. The interviewer's solution, rubric, and pitfall notes are never shown to you during the interview.
2. Opens with a framing question and waits — you should have `challenge.js` open in your IDE.
3. Asks one question at a time, adapting based on which rubric axes still need signal. Syntax clarifications are free; conceptual hints count against you.
4. Ends as soon as every rubric axis has enough signal to score, then writes `Challenges/{name}/feedback-{YYYYMMDD-HHMMSS}.md` containing:
   - Pass / No pass verdict
   - Per-axis rubric scores with concrete evidence
   - What went well, what didn't
   - Concepts to study next
   - A suggestion for what kind of challenge to try next
5. After feedback is written, walks you through the intended solution and the bugs / quirks you missed.

**Pass rule**: no `Weak` on *Correctness of mental model* AND no `Weak` on *Bug identification*, AND at least 4 of 6 rubric axes at `Acceptable` or better.

## Typical workflow

1. Replace the placeholder in `Coding-Screen-Prompt.txt` with the real brief.
2. `/generate-new-challenge` — produces e.g. `Challenges/stale-closure-counter/`.
3. Open only `challenge.js` in your editor. Do not read `challenge-detail.md`.
4. `/interview-me stale-closure-counter` — sit the interview.
5. Read the generated `feedback-*.md` and the in-chat solution walkthrough.
6. Repeat from step 2 for a new challenge.
