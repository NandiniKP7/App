# Day 17 notes

## Ex 1: A tile that cannot lie
Methods of App that change topics (6): clearList, restoreList, reverseList, startedAction, completeAction, sortByTime.
- None of them was edited for the tiles. We retrieve values from the topics list and then filter based upon need, so the tiles recalculate by themselves when the list changes.

A topic with status `blocked`:
- (Claude's wording) It is counted under Not started, because Not started is the topics list minus done minus in progress.
- The tiles still add up because we are calculating using topiclist - done - inprogress, so whatever is left over lands in Not started.
