import { Component, computed, signal } from '@angular/core';
import { Sidebar } from './sidebar/sidebar';
import { FormsModule } from '@angular/forms';
import { STARTER_TOPICS, Topic } from './topics';
import { TopicCard } from './topic-card/topic-card';

@Component({
  imports: [Sidebar, FormsModule, TopicCard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = '❖ LearnBuddy';
  tagline = 'Learn · Practice · Improve';
  learnerName = 'Nandini';
  todayLabel = 'Monday, 14 December 2026';
  selectedTrack = signal<string>('Angular');
  sessionsDone = 6;
  sessionsTotal = 76;
  topicsList = signal<Topic[]>([...STARTER_TOPICS]);
  //topicsList: Topic[] = [STARTER_TOPICS[0]];
  // angularProgress = Math.round((6 / 76) * 100);
  angularProgress = 0;
  isDone = false;
  //typeScriptProgress = Math.round((52 / 146) * 100);
  typeScriptProgress = 100;

  aPath = 'track-a.svg';
  tPath = 'track-ts.svg';
  state(value: number): string {
    if (value == 0) {
      return 'not-started';
    } else if (value == 100) {
      return 'complete';
    } else return 'in-progress';
  }
  clamp(value: number): number {
    return Math.max(0, Math.min(100, value));
  }
  searchText: string = '';

  getSelectedCard(value: string) {
    this.selectedTrack.set(value);
  }
  onSearch(event: Event): void {
    this.searchText = (event.target as HTMLInputElement).value;
  }
  get searchLine(): string {
    if (this.searchText == '') {
      return 'Type to search';
    }
    return 'Searching for: ' + this.searchText;
  }
  clearText() {
    this.searchText = '';
    this.selectedTrack.set('Angular');
  }
  binding: number = 30;
  saveNumber: number = 30;

  savebtn() {
    if (this.binding != this.saveNumber) {
      this.saveNumber = this.binding;
    }
  }
  clearList() {
    this.topicsList.set([]);
    this.selectedId.set(null);
  }
  restoreList() {
    this.topicsList.set([...STARTER_TOPICS]);
    this.selectedId.set(1);
  }
  reverseList() {
    //this.topicsList=this.topicsList.sort((a,b)=>b.id-a.id)
    this.topicsList.set([...this.topicsList()].reverse());
  }
  lastAction = 'Nothing yet';
  startedAction(id: number) {
    const topic = this.topicsList().find((t) => t.id === id);
    this.lastAction = 'Started:' + (topic ? topic.title : 'Unknown Topic' + id);
    this.topicsList.update((list) =>
      list.map((t) => (t.id === id ? { ...t, status: 'in-progress' } : t)),
    );
  }
  reviewedAction(id: number) {
    const topic = this.topicsList().find((t) => t.id === id);
    this.lastAction = 'Reviewed:' + (topic ? topic.title : 'Unknown Topic' + id);
  }
  completeAction(id: number) {
    const topic = this.topicsList().find((t) => t.id === id);
    this.lastAction = 'Complete:' + (topic ? topic.title : 'Unknown Topic' + id);
    this.topicsList.update((list) => list.map((t) => (t.id == id ? { ...t, status: 'done' } : t)));
  }
  selectedId = signal<number | null>(1);
  selectedName(): string {
    const row = this.topicsList().find((t) => t.id === this.selectedId());
    return row ? row.title : 'undefined';
  }
  // selectNext() {
  //   const currentVal = this.selectedId(); // to get current value
  //   if (this.topicsList.length >0 && currentVal!=null&& currentVal < this.topicsList.length) {
  //     this.selectedId.set(currentVal + 1);
  //   } else {
  //     this.selectedId.set(1);
  //   }
  // }
  selectNext(): void {
    const ids = this.topicsList().map((t) => t.id);
    if (ids.length === 0) {
      this.selectedId.set(null);
    }
    const current = this.selectedId();
    const at = current === null ? -1 : ids.indexOf(current);
    this.selectedId.set(ids[(at + 1) % ids.length]);
  }
  sortByTime(): void {
    //this.topicsList.set([...this.topicsList()].sort((a,b)=>a.minutes-b.minutes))
    this.topicsList.update((list) => [...list].sort((a, b) => a.minutes - b.minutes));
  }
  favoriteIds = signal<number[]>([]);
  toggleFavorite(id: number) {
    const topic = this.topicsList().find((t) => t.id === id);
    this.favoriteIds.update((list) =>
      list.includes(id) ? list.filter((r) => r !== id) : [...list, id],
    );
  }
  doneCount = computed(() => this.topicsList().filter((t) => t.status === 'done').length);
  inProgressCount = computed(
    () => this.topicsList().filter((t) => t.status === 'in-progress').length,
  );
  notStartedCount = computed(() => this.topicsList().length - this.doneCount() - this.inProgressCount());
  percentDone = computed(() => {
    const total = this.topicsList().length;
    return total === 0 ? 0 : Math.round((this.doneCount() / total) * 100);
  });
}
