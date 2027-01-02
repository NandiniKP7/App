import { Component, computed, input, numberAttribute, output, signal } from '@angular/core';
import { Topic, TopicLevel, TopicStatus } from '../topic.model';
import { SubTopic,SubTopicToggle } from '../subtopic.model';
export function tidy(value: string): TopicStatus | 'unknown' {
  const clean = value.trim().toLowerCase();
  return clean === 'todo' || clean === 'in-progress' || clean === 'done' ? clean : 'unknown';
}
@Component({
  imports: [],
  selector: 'app-topic-card',
  styleUrl: './topic-card.css',
  templateUrl: './topic-card.html',
})
export class TopicCard {
  name = input.required<string>();
  topicId = input.required<number>();
  status = input<TopicStatus | 'unknown', string>('todo', { transform: tidy });
  minutes = input(0, { transform: numberAttribute });
  difficulty = input<TopicLevel>('Easy', { alias: 'level' });
  started = output<number>();
  completed = output<number>();
  reviwed = output<number>();
  isFavorite = input<boolean>(false);
  favoriteToggled = output<number>();
  details = signal<boolean>(false);
  subtopics=input<SubTopic[]>([]);
  subtopicLine = computed(() => {
    const list = this.subtopics();
    if (list.length === 0) {
      return 'No subtopics yet.';
    }
    const done = list.filter((s) => s.done).length;
    return done + ' of ' + list.length + ' subtopics done';
  });
  detailsVisible(id: number) {
    id = this.topicId();
    this.details.set(!this.details());
  }
  meta = computed(() => {
    const label = this.minutes() > 0 ? this.minutes() + 'min' : 'No estimate';
    return label + '.' + this.difficulty();
  });
  detail = computed(() => {
    const m = this.minutes();
    if (this.note() !== undefined) {
      return m > 0
        ? 'About ' + m + ' minutes at ' + this.difficulty() + ' level.' + 'Note:' + this.note()
        : 'No time estimate yet.';
    } else {
      return m > 0
        ? 'About ' + m + ' minutes at ' + this.difficulty() + ' level.'
        : 'No time estimate yet.';
    }
  });
  note = input<string>();
  subtopicToggled = output<SubTopicToggle>();
  toggleSubtopic(subtopicId: number) {
    this.subtopicToggled.emit({ topicId: this.topicId(), subtopicId });
  }
}
