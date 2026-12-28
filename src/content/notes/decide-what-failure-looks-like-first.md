---
title: "Decide what would count as failure before you see the result, not after"
standfirst: "The usual way to judge a piece of work is to look at the result and ask whether it seems good enough. By then the result is already arguing its own case, so the standard has to be written down, agreed and closed to edits before anyone sees what it will be applied to."
date: 2026-12-28
topic: "Delegation"
draft: false
---

> From one of our internal repos, instructions for an agent that runs a tester's scenarios,
> on what happens once the tester approves the plan: "From then on the expected results and
> checks are frozen — never edit them during the run."

At first glance the rule looks like a guard against a dishonest agent. I read it as a guard against something more ordinary, which is what happens to anyone's judgement once a result is in front of them.

Suppose the plan says the page should show a confirmation. The run finishes, and the page shows the saved record but no confirmation. Before the run, nobody would have called that a pass. Afterwards, it takes one reasonable sentence to turn it into one: the record is there, so the user can tell it worked. Nothing in that sentence is false. But the standard has just been rewritten by the thing it was supposed to measure.

People do this constantly, and rarely on purpose. A trial of a new process ends with a mixed outcome, and the goal quietly becomes "we learned a lot". A project misses the number it was funded to reach, and the review discovers a different number that went up. Each step is a sincere reading of the evidence. That is why it is hard to argue with, and why arguing about it afterwards is the wrong place to spend the effort.

The same instructions close a second door. A failure may be run again once, and never a third time "to get a pass". Repeating a check until it agrees with you is the same move as editing the expectation, only slower. If the second run disagrees with the first, the honest result is that the behaviour is inconsistent, and a person should look at it.

Delegation makes this more pressing. When I did the work myself, I at least remembered what I had meant by finished. When somebody else does it, whether a colleague or an agent, the report arrives already shaped as a conclusion, fluent and well organised, with its reasons attached. If I never said what would have disappointed me, I am left grading the explanation instead of the work.

There is a real cost to freezing the standard early. Sometimes the expectation was wrong, and the run is how you find out. The answer is not to pretend otherwise. Record the failure against the standard you had, then change the standard in the open, for the next run, with a name beside the change. A standard that moves between runs is learning. A standard that moves during one is an excuse, even when it moves in a sensible direction.

This also makes the conversation at the start better. Asking "what are we hoping for?" produces ambition. Asking "what would we have to see to call this a failure?" produces disagreement, and it surfaces while it is still cheap, between people who have nothing to defend yet.

So before I hand anything over now, I try to finish one sentence and send it along with the work: I will consider this failed if. When I can't complete it, I am not ready to delegate the task, because I am not ready to judge it either.
