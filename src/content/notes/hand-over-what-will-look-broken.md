---
title: "Don't hand over what you built — hand over what will look broken and isn't"
standfirst: "The usual handover describes the work: what changed, where it lives, how to run it. But the receiver can recover all of that from the work itself, and what they cannot recover is the short list of ways a correct result will look wrong, which exists only in the head of the person leaving."
date: 2026-12-07
topic: "Communication"
draft: false
---

> From the handover instructions in one of our internal repos, on what to write for the
> person who will test a change: "Before writing the steps, ask what a competent tester
> could do right and still read the result wrong on this specific change, and write that
> down in their words. You know it from building the thing; QA cannot infer it from the
> screen."

Most handover notes I have read, and most I have written, answer the question the author
finds easiest: what did I do. Here is the change, here is where it lives, here is how to run
it. It feels complete because it took effort, and it is close to useless, because all of it can be recovered from the work. The diff says what changed. The ticket says why.

What the receiver cannot find is in that quoted sentence. It does not
ask what could go wrong. It asks what a competent person could do right and still read
wrong. That is a narrower and stranger category: the result that only settles over several
runs, the effect that takes a while to arrive, the old records that will correctly go on
looking old, the neighbouring thing that is still broken and was never in scope. None of
these is a defect. Each looks exactly like one to somebody standing where the receiver
stands.

The cost of leaving them out is not that the receiver gets stuck. Stuck people ask. The cost
is that they proceed, confidently, and report a correct result as a failure, or wave a real
failure through as the known oddity whose edges nobody described. I used to count a
handover as good if nobody had questions afterwards. Silence tells me very little. False
alarms tell me precisely what I left out.

This knowledge stays behind so reliably because, by the end of a piece of work, the builder
has stopped seeing it. The quirk that cost an afternoon early on has become something they step around without noticing. So the note is
written from a state of mind in which every surprise has been worn smooth, for a reader to
whom all of it is still sharp.

That gap widens as more of the building is delegated. When an agent does the implementation,
the person handing over was already one step removed from those afternoons; the surprises
were met by something that will not be in the room next week. A description of the work has
never been cheaper to produce. The list of what will mislead has never been scarcer, because
nobody was made to write it down while it was still surprising.

Two phrases in that sentence do the work. "On this specific change" rules out the boilerplate
caveats every note carries and nobody reads. "In their words" forces the author to stand
where the receiver stands, the only position from which the trap is visible.

So the test I now apply before I send a handover or accept one: delete every sentence the
receiver could have worked out from the work itself. If nothing is left, it was a
description, and the handover has not happened yet.
