# Day 12: Who owns what?

| Piece | Owner (App or TopicCard) | Reason |
|---|---|---|
| Number chip | App | because @for loop has n index |
| Tooltip | App | because it also needs n value and count (total length) from the for loop |
| Zebra | App | needs even number value for styling |
| Labels (First/Last/OnlyTopic) | App | because those are also part of the for loop |
| `li` | App | li class holds zebra value |
| Checkbox | TopicCard | because it is independent of the for loop and contains information from the topic card itself |
| Title | TopicCard | it is a variable in the topic card |
| Badge | TopicCard | because it is independent of the for loop and contains information from the topic card itself |
| Start | TopicCard | because it is independent of the for loop and contains information from the topic card itself |

**Hardest piece to place:** `<app-topic-card [name]="topic.title" [status]="topic.status" />`

Because I have to consider what goes in `[ ]`: it is the variable name of the child class. The value should come from the parent. Since it goes through the for loop, I have to pick that topic, and the field I want is the variable `title`.