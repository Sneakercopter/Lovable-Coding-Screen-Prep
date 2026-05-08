---
name: generate-new-challenge
description: Generate a new JavaScript coding-screen challenge tailored to the format described in Coding-Screen-Prompt.txt, written into a new folder under Challenges/.
compatibility: Requires Coding-Screen-Prompt.txt at the project root and a Challenges/ folder.
metadata:
  author: sneakercopter
disable-model-invocation: true
---

## User Input

This skill takes **no arguments**. Ignore `$ARGUMENTS` if anything is passed.

## Goal

Produce one new, unique JavaScript challenge appropriate for a Lovable-style coding screen — short (solvable inside a 15–30 minute conversation), heavy on reading and reasoning rather than writing, and aimed at a **Backend Product Engineer with 5+ years of experience**. The challenge must be persisted as two files under a new folder in `Challenges/`, in a shape that lets a downstream interview-simulation agent run an interactive screen against it without further authoring work.

## Your Role

You are a senior engineering interviewer at a fast-moving product company. You design coding screens that surface how a candidate *thinks* — their grasp of language semantics, their edge-case instinct, their ability to spot inefficiencies and bugs, and their judgement around what to improve. You favour compact snippets that look innocuous but reward careful reading.

## Operating Constraints

- **Coding-Screen-Prompt.txt IS STRICTLY READ-ONLY.** Do **not** modify it.
- **Existing challenges in `Challenges/` ARE STRICTLY READ-ONLY.** You may read them only to avoid duplication. Do not edit or delete them.
- **Language is JavaScript.** No TypeScript, no framework code, no DOM/browser-only APIs. Backend-flavoured generic JS only (Node-runnable in principle, but the snippet itself must remain bare — see step 5).
- **One challenge per invocation.** Create exactly one new folder and exactly two files inside it.
- **No scaffolding inside `challenge.js`.** No `console.log` examples, no expected-output comments, no test harness, no "uncomment to run" lines. The candidate sees a bare snippet only.

## Execution Steps

### 1. Read the coding-screen format
Load `Coding-Screen-Prompt.txt` and internalise the constraints it implies for the challenge:
- 15–30 minutes total, in a conversational doc-style setting.
- The candidate is **reading** code, not writing much. The challenge must reward reading and reasoning.
- The interviewer probes understanding of *concepts*, not perfect syntax.
- JavaScript only.

A good challenge for this format is roughly 10–35 lines of JS that contains enough texture (a closure, a tricky `this`, a subtle async ordering, an off-by-one, a quietly quadratic loop, a mutated shared reference, etc.) to sustain a 20-minute discussion.

### 2. Survey existing challenges to avoid duplication
List the folders already inside `Challenges/` and read each `challenge-detail.md` (if present) to identify:
- Concepts already covered (e.g. closures, event loop, prototype chain, `this` binding, async iteration, memoisation, debouncing, deep clone, etc.).
- Specific problem framings already used.

Your new challenge **must not** repeat the primary concept of any existing challenge, and must not reuse a near-identical problem framing. If `Challenges/` is empty, skip the comparison.

### 3. Choose a challenge shape
Every challenge for this skill must blend **at least two** of the following three modes — pick the combination fresh each invocation, and vary it across runs:

- **(a) Trace-the-output** — the snippet runs and the candidate must reason about what it produces (and why). Good for closures, hoisting, event loop ordering, `this`, type coercion, reference vs. value.
- **(b) Find-the-bug** — the snippet looks correct but contains one or more defects (logic bug, race condition, mutation leak, off-by-one, swallowed error, incorrect early return). The candidate must identify and explain them.
- **(c) Implement-or-extend** — a small function is given, partly working or naively working, and the discussion centres on how the candidate would correct, complete, or improve it (efficiency, edge cases, API shape).

Aim for snippets where the candidate can plausibly answer probing questions about: *what does it do in case X*, *what are the edge cases*, *where is there an inefficiency*, *what bugs exist*, *what would you improve*. If a snippet doesn't support all five of those probes, redesign it before writing.

### 4. Pick a concept area suited to a 5+ YoE backend product engineer
Bias toward concepts that show up in real backend product code. Sample (do not limit yourself to this list, and rotate across invocations):

- Closures, scope, and variable capture in loops
- Asynchronous control flow: Promises, `async`/`await`, `Promise.all` vs. sequential, unhandled rejections, microtask vs. macrotask ordering
- Reference semantics: shared object/array mutation, shallow vs. deep copy, cache invalidation
- `this` binding, arrow vs. regular functions, method extraction
- Iteration: generators, async iterators, `for...of` vs. `forEach` with async
- Memoisation, throttling/debouncing semantics, retry/backoff
- Data-shape transforms: grouping, deduping, flattening, joining; complexity hidden in nested loops
- Error handling: try/catch around async, error swallowing, rethrow patterns
- Equality, `Map`/`Set` keying, `NaN`, `Object.is`
- Streams, batching, backpressure (conceptual, not Node-stream-API-specific)

Avoid pure algorithm-puzzle territory (e.g. dynamic programming, graph traversal). The challenge should feel like code that could appear in a product backend.

### 5. Write the snippet
Draft `challenge.js`:
- Bare snippet only — no `console.log` calls demonstrating usage, no expected-output comments, no scaffolding text, no instructional comments. In-code comments are allowed only if they would realistically appear in production code (e.g. a misleading or load-bearing comment that's part of the puzzle).
- 10–35 lines of JavaScript.
- Self-contained: no imports, no external state.
- Must be syntactically valid JavaScript even if it contains intentional logic bugs.
- Variable and function names should look like real product code (`fetchUserOrders`, `applyDiscount`, `mergeAuditEvents`), not `foo`/`bar`.

### 6. Choose a 3-word folder name
Generate a kebab-case, three-word summary of the challenge — descriptive enough that a human glancing at `Challenges/` understands the concept without opening it. Examples of the right shape:
- `stale-closure-counter`
- `async-order-trap`
- `shared-cache-mutation`
- `silent-retry-bug`
- `grouping-by-key`

Constraints:
- Exactly three words, hyphen-separated, lowercase.
- Must not collide with any existing folder name in `Challenges/`. If it would, pick a different summary.

### 7. Create the folder and files
Create `Challenges/{three-word-name}/` and write into it:

1. **`challenge.js`** — the bare snippet from step 5.
2. **`challenge-detail.md`** — full reference for the downstream interview-simulation agent, using exactly the sections below, in this order:

   ```markdown
   # {Human-readable title of the challenge}

   ## Problem statement
   What the candidate is shown and what they are asked to do, phrased the way the interviewer would open the conversation. This should mirror the contents of challenge.js plus the framing question (e.g. "Walk me through what this prints and why" / "Tell me what this function does, then we'll discuss").

   ## Concepts being tested
   Bulleted list of the JS concepts and reasoning skills the snippet exercises. Used by the simulation agent to know what to listen for.

   ## Expected approach / reasoning
   The chain of reasoning a strong candidate is expected to verbalise on first read — in order. The simulation agent uses this to judge whether the candidate is on track before probing deeper.

   ## Full solution code
   The corrected / improved / fully-worked version of the snippet, as runnable JavaScript in a fenced ```js block.

   ## Solution walkthrough
   Prose explanation of why the solution is correct, what the original snippet was actually doing, and why the bugs/inefficiencies/quirks behave the way they do.

   ## Common pitfalls / wrong answers
   Specific incorrect answers, half-right answers, and misconceptions the simulation agent should watch for. For each, note what the agent should say or ask to redirect the candidate.

   ## Follow-up questions
   A bank of probing questions the simulation agent can draw from, grouped under these headings — every challenge MUST populate every group with at least two concrete questions:
   - **Behaviour in specific cases** ("What does this do if the input is empty / undefined / very large / …?")
   - **Edge cases** (boundary conditions the snippet handles poorly or implicitly)
   - **Inefficiencies** (where is time or memory wasted, what's the complexity)
   - **Bugs** (what is actually wrong, even if it appears to work)
   - **Improvements** (what they would change in a real PR, and why)

   ## Rubric
   Scoring criteria the simulation agent collects against during the conversation. Use three tiers — Strong / Acceptable / Weak — and describe what the candidate would have demonstrated to land in each tier across these axes:
   - Correctness of mental model
   - Edge-case instinct
   - Efficiency awareness
   - Bug identification
   - Quality of proposed improvements
   - Communication / thinking out loud

   ## Time expectation
   Where in the 15–30 minute window each phase should land (initial read-through, probing questions, improvements discussion). One short paragraph.
   ```

Every section above is mandatory. Do not omit, rename, or reorder them — the downstream interview-simulation skill depends on this contract.

### 8. Verify before finishing
Before reporting the challenge as done, confirm:
- [ ] The folder name is exactly three kebab-case words and does not collide with an existing folder.
- [ ] `challenge.js` is a bare snippet (no example calls, no expected-output comments, no scaffolding).
- [ ] `challenge.js` is syntactically valid JavaScript.
- [ ] The snippet supports probing across all five follow-up axes (behaviour-in-cases, edge cases, inefficiencies, bugs, improvements).
- [ ] The challenge's primary concept does not duplicate an existing challenge in `Challenges/`.
- [ ] `challenge-detail.md` contains every required section, in order, fully populated.
- [ ] The challenge is realistically solvable inside a 15–30 minute conversation by a 5+ YoE backend product engineer.

Report the path to the new folder and a one-sentence description of the challenge created.
