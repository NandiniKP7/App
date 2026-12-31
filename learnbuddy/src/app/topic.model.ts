export type TopicStatus = 'todo' | 'in-progress' | 'done';
export type TopicLevel = 'Easy' | 'Medium' | 'Hard';

export interface Topic {
  readonly id: number;
  title: string;
  status: TopicStatus;
  minutes: number;
  level: TopicLevel;
  note?: string;
};
