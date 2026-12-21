---
title: "A safeguard that depends on the step before it is a trust chain, not a safeguard"
standfirst: "The usual way to protect something is to check once, early, and let everything downstream rely on that check having happened. That holds only while every earlier step keeps doing its job, so the check belongs where the damage would happen, even if it repeats one made upstream."
date: 2026-12-21
topic: "Security"
draft: false
---

> From a rules file in one of our internal repos, explaining why every write must name the
> owner of the record as well as its ID: "Scoping by primary key alone is an implicit trust
> chain: it holds only while every caller checks ownership first, and breaks silently under
> bugs or refactors."

The phrase I keep coming back to is "implicit trust chain". The rule itself is narrow. It is about how a database update should be written. But the shape it describes is everywhere in how teams protect things, and it is worth naming because it looks so much like diligence.

Here is the shape. Somebody checks, early, that an action is allowed. Everything after that point acts as if the check happened. The code that changes the record doesn't ask who owns it, because the code that called it already asked. Nobody decided that the safety of the last step should rest on the first one. It just accumulated, one reasonable shortcut at a time.

On the day it is built, a trust chain works perfectly. Its failure mode is what happens later. Someone adds a new caller and doesn't know the check is expected. Someone refactors the caller and the check moves, or merges into another condition, or disappears in a tidy-up. The step that does the damage hasn't changed, so its tests still pass. Nothing fails until data that belongs to one person is changed on behalf of another.

What has changed recently is who makes those edits. An agent asked to add a feature reads the code around the change, and it reads it well. What it can't read is an assumption that lives in a different file and isn't written down anywhere. The same is true of a new hire in their first month. A trust chain is knowledge held by whoever built the original path, and it doesn't travel with the code.

Teams build the same chains outside the code. The developer ships because review will catch it. The reviewer approves the logic because QA will run the flows. QA passes the build because staging looked like production. Each person is doing their part honestly. But each part was designed on the assumption that some other part would still be there.

The fix the rule asks for is cheap and redundant: repeat the check at the point of harm. The write names the owner even though the caller already verified it. I've stopped treating that redundancy as waste. Where an action can't be undone, a second check costs a line of code and a few seconds of reading. The first check failing quietly costs an incident that nobody can explain from the code that caused it.

It also changes what a review is for. "Is this correct?" is a question about the change in front of you. "What is this step trusting that it can't see?" is a question about the system, and it is the one an agent or a newcomer can't ask for you.

So when I look at anything that can do real damage, whether a query, a deploy step or a sign-off, I now ask one thing. If the step before this one quietly stopped doing its job tomorrow, would this step notice?
