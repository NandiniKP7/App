import { Component, computed, effect, signal } from '@angular/core';
import { Sidebar } from './sidebar/sidebar';
import { FormsModule } from '@angular/forms';
import { STARTER_TOPICS} from './topics';
import { Topic } from "./topic.model";
import { SubTopicToggle } from "./subtopic.model";
import { TopicCard } from './topic-card/topic-card';
import { DatePipe, LowerCasePipe, TitleCasePipe, UpperCasePipe, } from '@angular/common';

// UI: the name of the browser storage slot that holds the starred topic ids
const FAVORITES_KEY = 'learnbuddy.favorites';

// UI: reads the saved stars when the page opens; gives [] if nothing is saved or the text is broken
function loadFavorites(): number[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    const parsed: unknown = raw === null ? [] : JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(
      (x): x is number => typeof x === 'number' && STARTER_TOPICS.some((t) => t.id === x),
    );
  } catch {
    return [];
  }
}

@Component({
  imports: [Sidebar, FormsModule, TopicCard, DatePipe, UpperCasePipe,LowerCasePipe,TitleCasePipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  // UI hero card: title = big heading, tagline = line below it, learnerName = "Welcome back", todayLabel = date pill
  title = '❖ LearnBuddy';
  tagline = 'Learn · Practice · Improve';
  learnerName = 'Nandini';
  today = new Date();
  lastStudied: Date | null = new Date(this.today.getFullYear(), this.today.getMonth(), this.today.getDate() - 1, 18, 30);
  // UI: hero "Selected track" badge, the green border on the Angular / TypeScript card, and the "Selected:" line under the cards
  selectedTrack = signal<string>('Angular');
  // UI hero card: "6 of 76 sessions done" and "70 sessions left"
  sessionsDone = 6;
  sessionsTotal = 76;
  // UI: the rows under "Topics", the four tiles, and the "N Topics" count line
  topicsList = signal<Topic[]>([...STARTER_TOPICS]);
  //topicsList: Topic[] = [STARTER_TOPICS[0]];
  // angularProgress = Math.round((6 / 76) * 100);
  // UI: progress bar and "% complete" on the Angular card; typeScriptProgress is the same for the TypeScript card
  angularProgress = 0;
  isDone = false;
  //typeScriptProgress = Math.round((52 / 146) * 100);
  typeScriptProgress = 100;

  // UI: the small icons on the Angular and TypeScript cards
  aPath = 'track-a.svg';
  tPath = 'track-ts.svg';
  // UI: gives each track card its look (not-started / in-progress / complete)
  state(value: number): string {
    if (value == 0) {
      return 'not-started';
    } else if (value == 100) {
      return 'complete';
    } else return 'in-progress';
  }
  // UI: keeps the bar width and the "% complete" between 0 and 100
  clamp(value: number): number {
    return Math.max(0, Math.min(100, value));
  }
  // UI: the search box ("Type to search") and the line under it; Reset button clears it (clearText)
  searchText: string = '';

  // UI: clicking the Angular or TypeScript card title selects that track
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
  // UI: "Today's check-in": binding = chosen radio (15/30/45/60 min), saveNumber = the "Today's check-in: N mins" line, savebtn = Save plan button
  binding: number = 30;
  saveNumber: number = 30;

  savebtn() {
    if (this.binding != this.saveNumber) {
      this.saveNumber = this.binding;
    }
  }
  // UI: Clear list button
  clearList() {
    this.topicsList.set([]);
    this.selectedId.set(null);
  }
  // UI: Restore list button
  restoreList() {
    this.topicsList.set([...STARTER_TOPICS]);
    this.selectedId.set(1);
  }
  // UI: Reverse order button
  reverseList() {
    //this.topicsList=this.topicsList.sort((a,b)=>b.id-a.id)
    this.topicsList.set([...this.topicsList()].reverse());
  }
  // UI: text of the "Last action: ..." line at the bottom
  lastAction = 'Nothing yet';
  // UI: the "Actions so far: N" number in the grey line at the bottom
  actionCount = signal<number>(0);
  // UI: runs when a row's Start button is clicked
  startedAction(id: number) {
    const topic = this.topicsList().find((t) => t.id === id);
    this.lastAction = 'Started:' + (topic ? topic.title : 'Unknown Topic' + id);
    this.actionCount.update((n) => n + 1);
    this.topicsList.update((list) =>
      list.map((t) => (t.id === id ? { ...t, status: 'in-progress' } : t)),
    );
  }
  // UI: runs when a row's Review button is clicked
  reviewedAction(id: number) {
    const topic = this.topicsList().find((t) => t.id === id);
    this.lastAction = 'Reviewed:' + (topic ? topic.title : 'Unknown Topic' + id);
    this.actionCount.update((n) => n + 1);
  }
  // UI: runs when a row's Complete button is clicked
  completeAction(id: number) {
    const topic = this.topicsList().find((t) => t.id === id);
    this.lastAction = 'Complete:' + (topic ? topic.title : 'Unknown Topic' + id);
    this.actionCount.update((n) => n + 1);
    this.topicsList.update((list) => list.map((t) => (t.id == id ? { ...t, status: 'done' } : t)));
  }
  // UI: which row has the green ring (id of the selected row)
  selectedId = signal<number | null>(1);
  // UI: the "Selected: <title>" line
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
  // UI: Select Next button moves the green ring to the next row
  selectNext(): void {
    const ids = this.topicsList().map((t) => t.id);
    if (ids.length === 0) {
      this.selectedId.set(null);
    }
    const current = this.selectedId();
    const at = current === null ? -1 : ids.indexOf(current);
    this.selectedId.set(ids[(at + 1) % ids.length]);
  }
  // UI: Sort By Time button
  sortByTime(): void {
    //this.topicsList.set([...this.topicsList()].sort((a,b)=>a.minutes-b.minutes))
    this.topicsList.update((list) => [...list].sort((a, b) => a.minutes - b.minutes));
  }
  // UI: which rows have a filled star, and the "N Favorites" count
  favoriteIds = signal<number[]>(loadFavorites());
  // UI: ticking a subtopic box. Copies every level on the path: list, topic, subtopics, subtopic
  toggleSubtopic(event: SubTopicToggle) {
    this.topicsList.update((list) =>
      list.map((t) =>
        t.id !== event.topicId
          ? t
          : {
              ...t,
              subtopics: t.subtopics.map((s) =>
                s.id === event.subtopicId ? { ...s, done: !s.done } : s,
              ),
            },
      ),
    );
    const topic = this.topicsList().find((t) => t.id === event.topicId);
    this.lastAction = 'Subtopic changed: ' + (topic ? topic.title : 'Unknown Topic' + event.topicId);
    this.actionCount.update((n) => n + 1);
  }
  // UI: runs when the star on a row is clicked
  toggleFavorite(id: number) {
    const topic = this.topicsList().find((t) => t.id === id);
    this.favoriteIds.update((list) =>
      list.includes(id) ? list.filter((r) => r !== id) : [...list, id],
    );
  }
  // UI: tile 1 "Completed" number
  doneCount = computed(() => this.topicsList().filter((t) => t.status === 'done').length + 1);
  // UI: tile 2 "In Progress" number
  inProgressCount = computed(
    () => this.topicsList().filter((t) => t.status === 'in-progress').length,
  );
  // UI: tile 3 "Not Started" number
  notStartedCount = computed(
    () => this.topicsList().length - this.doneCount() - this.inProgressCount(),
  );
  // UI: tile 4 "Done" percent and its green bar
  percentDone = computed(() => {
    const total = this.topicsList().length;
    return total === 0 ? 0 : Math.round((this.doneCount() / total) * 100);
  });
  // UI: on/off of the "Start Lesson" button (row 2 of buttons)
  selectedTopicStartLessonStatus(): boolean {
    const topic = this.topicsList().find((t) => t.id === this.selectedId());
    if (topic !== undefined && topic.status == 'todo') {
      return false;
    }
    return true;
  }
  // UI: runs when the "Start Lesson" button is clicked
  startLesson() {
    const topic = this.topicsList().find((t) => t.id === this.selectedId());
    this.lastAction = 'Started:' + (topic ? topic.title : 'Unknown Topic' + this.selectedId());
    this.actionCount.update((n) => n + 1);
    this.topicsList.update((list) =>
      list.map((t) => (t.id === this.selectedId() ? { ...t, status: 'in-progress' } : t)),
    );
  }
  selectedTopicPauseLessonStatus(): boolean {
    const topic = this.topicsList().find((t) => t.id === this.selectedId());
    if (topic !== undefined && topic.status == 'in-progress') {
      return false;
    }
    return true;
  }
  pauseLesson() {
    const topic = this.topicsList().find((t) => t.id === this.selectedId());
    this.lastAction = 'Paused:' + (topic ? topic.title : 'Unknown Topic' + this.selectedId());
    this.actionCount.update((n) => n + 1);
    this.topicsList.update((list) =>
      list.map((t) => (t.id === this.selectedId() ? { ...t, status: 'todo' } : t)),
    );
  }
  selectedTopicMarkCompleteStatus() {
    const topic = this.topicsList().find((t) => t.id === this.selectedId());
    if (topic !== undefined && topic.status != 'done') {
      return false;
    }
    return true;
  }
  markComplete() {
    const topic = this.topicsList().find((t) => t.id === this.selectedId());
    this.lastAction = 'Complete:' + (topic ? topic.title : 'Unknown Topic' + this.selectedId());
    this.actionCount.update((n) => n + 1);
    this.topicsList.update((list) =>
      list.map((t) => (t.id == this.selectedId() ? { ...t, status: 'done' } : t)),
    );
  }
  // UI: on/off of the "Remove Selected" button (disabled when nothing is selected)
  selectedTopicRemoveStatus(): boolean {
    const topic = this.topicsList().find((t) => t.id === this.selectedId());
    return topic === undefined;
  }
  removeSelected() {
    const id = this.selectedId();
    const topic = this.topicsList().find((t) => t.id === id);
    this.lastAction = 'Removed:' + (topic ? topic.title : 'Unknown Topic' + id);
    this.actionCount.update((n) => n + 1);
    const remaining = this.topicsList().filter((t) => t.id !== id);
    this.topicsList.set(remaining);
    this.favoriteIds.update((ids) => ids.filter((x) => x !== id));
    this.selectedId.set(remaining.length > 0 ? remaining[0].id : null);
  }
  addTopic() {
    const nextId = Math.max(0, ...this.topicsList().map((t) => t.id)) + 1;
    const topic: Topic = {
      id: nextId,
      title: 'New topic ' + nextId,
      status: 'todo',
      minutes: 30,
      level: 'Easy',
      subtopics: [],
    };
    this.topicsList.update((list) => [...list, topic]);
    this.selectedId.set(nextId);
    this.lastAction = 'Added:' + topic.title;
    this.actionCount.update((n) => n + 1);
  }
  isHiding = signal<boolean>(false);
  // UI: the rows shown in the list: all topics, or only the not-done ones when Hide done topics is on
  visibleTopics = computed(() =>
    this.isHiding() ? this.topicsList().filter((t) => t.status !== 'done') : this.topicsList(),
  );
  hideDoneTopics() {
    this.topicsList().filter((t) => t.status !== 'done');
    this.isHiding.update((hidden) => !hidden);
  }
  tabTitle = computed(() => this.title + ' . ' + this.percentDone() + '% done');
  // UI: the browser tab text: copies tabTitle to the tab (effect 1)
  constructor() {
    effect(() => {
      document.title = this.tabTitle();
    });
    effect(()=>console.log("Selected topic now:"+ this.selectedName()))
    // UI: saves the starred ids to the browser every time a star changes (effect 3)
    effect(() => {
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(this.favoriteIds()));
      } catch {
        // storage can be blocked; the app still works without saving
      }
    });
  }
  subtopicsTotal=computed(()=>{
    const list =this.topicsList()
    return list.reduce((n, t) => n + t.subtopics.length, 0);
  })
  subtopicsDone=computed(()=>{
    const list=this.topicsList()
    return list.reduce((n, t) => n + t.subtopics.filter((s) => s.done).length, 0);
  })
}
