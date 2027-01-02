import { SubTopic } from "./subtopic.model";

export type TopicStatus = 'todo' | 'in-progress' | 'done';
export type TopicLevel = 'Easy' | 'Medium' | 'Hard';

export interface Topic {
  readonly id: number;
  title: string;
  status: TopicStatus;
  subtopics:SubTopic[]
  minutes: number;
  level: TopicLevel;
  note?: string;
};
