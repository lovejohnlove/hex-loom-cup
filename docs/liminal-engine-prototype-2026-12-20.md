# Time Loom / Liminal Engine — Local Dialogue Prototype

**Status:** exploratory software prototype, version 0.1.0. It is not a scientific finding, a theory of consciousness, or a reconstruction of the earlier Liminal Engine.

## What this tries

This small browser experiment turns the Time Loom conversation into a current, runnable situation: a person offers a thought; a transparent rule selects a reply; words that recur in the current exchange can be counted and shown back. The aim is to explore consciousness, reality, time/Now, the double-L mark, infinity, and the circulation of words without requiring an institution to host, interpret, or certify the inquiry.

The existing Time Loom record offers a starting distinction: **“What is: All that is. Now: A distinction within it.”** The interface treats this as a formulation from the conversation, not an established result. The project is a place to try further cuts while keeping what they include and exclude visible.

## What is in the code

- `public/time-loom-lab/index.html` is the standalone entry page.
- `public/time-loom-lab/engine.mjs` is the complete deterministic response table and word-counter logic.
- `public/time-loom-lab/app.mjs` holds turns in browser memory, builds the transcript with text-only DOM operations, and exports only after the user presses Export.
- `public/time-loom-lab/styles.css` contains the interface styling; there are no remote fonts, image requests, analytics, or third-party scripts.
- `test/time-loom-engine.test.mjs` exercises the rules and session behavior.

Open `/time-loom-lab/` on the existing Express app, or serve the repository's `public` directory with any static HTTP server. It needs no account, model API, research service, or server-side conversation store. Reloading or leaving the page clears the live session; export is an explicit local download.

## Distinctions deliberately kept open

**LL and αα are not equated.** The double-L mark is a term in the current request. αα is named in the earlier Liminal Engine reconstruction record. This prototype does not claim that LL is αα, does not import the reconstruction's mathematics, and does not decide whether either mark denotes the same operation.

**Infinity is a prompt, not a result.** The rule asks whether a speaker means endless continuation, a completed whole, or an uncrossable boundary. It does not establish a mathematical or cosmological claim.

**Conversation order is not all of time.** A response can distinguish order in a text, an agent's turn, psychological time, and a broader Now. The prototype does not collapse those into one definition.

**A rule reply is not evidence of consciousness.** It demonstrates that a local pattern-matching program can return language. It does not establish subjective experience, selfhood, or an account of reality.

**Word counts are not meanings.** A returning word is surfaced as a count from this local session. The engine does not infer importance, intention, or truth from recurrence.

## Independence and its boundary

The inquiry and the runnable logic do not depend on an institute, grant, proprietary language model, or external data source. The files can be copied, audited, hosted, and modified independently. The repository currently lives on GitHub, so GitHub is a practical distribution host—not a neutral authority and not proof of independence. A local copy can be run without sending turns to a service.

Institutional independence is an arrangement, not a guarantee of truth. This prototype has its own limits: its rule table was written by collaborators, its categories make cuts, and it has not been evaluated with participants. The code exposes those choices for inspection rather than presenting them as objective or complete.

## Provenance and next checks

The conceptual starting point is the user's Time Loom / “What Is and Now” record in `docs/what-is-and-now-combined.md`, together with the user's current request to bring consciousness, reality, time, LL, and infinity into a working experiment. The earlier reconstruction described in the Liminal Engine record is a separate artifact; this is a new, deliberately smaller implementation. The prototype was prepared by John Young in collaboration with Cue from that direction. No external research institution supplied, reviewed, or validated these rules.

Current checks cover deterministic rule selection, the LL/αα distinction, and local-session word counts. They do not test whether the prompts are philosophically adequate, how people interpret them, or whether a conversation changes anyone's experience. Useful next cuts would be to keep an immutable source transcript beside edited interpretations; let a participant compare two readings of one turn; and ask what evidence would distinguish “the words returned” from “the thought was understood.” Those are proposals, not completed features.

## Rights and reuse

The new prototype code and text in `public/time-loom-lab/` and this design note are licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), with the scoped terms recorded in [`public/time-loom-lab/LICENSE.md`](../public/time-loom-lab/LICENSE.md). This noncommercial license applies to this contribution only; the repository's root `LICENSE` remains for its pre-existing material, and the existing `docs/what-is-and-now-combined.md` source record is not relicensed here. Credit John Young / @joack, retain this notice when sharing the prototype, and preserve source wording when quoting the conversation record.
