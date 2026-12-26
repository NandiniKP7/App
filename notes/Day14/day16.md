# Day 16 notes

## Ex 1: Favorites without a second copy
- Favorites hold ids because we don't need to hold the full object, we just need a unique way to track the record.
- (Claude's wording) A copy goes stale: if I favorite topic 4 and then complete it, the topics list gets a new topic 4 with status done, but a stored copy would still say in-progress. The id list still points to the real, current topic.
