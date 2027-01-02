export interface SubTopic {
  readonly id: number;
  title: string;
  done: boolean;
}
export interface SubTopicToggle {
  readonly topicId: number;
  readonly subtopicId: number;
}