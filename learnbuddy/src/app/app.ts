import { Component } from '@angular/core';
import { Sidebar } from './sidebar/sidebar';
import { FormsModule } from '@angular/forms';
import { STARTER_TOPICS, Topic } from './topics';
import { TopicCard } from './topic-card/topic-card';

@Component({
  imports: [Sidebar, FormsModule,TopicCard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = '❖ LearnBuddy';
  tagline = 'Learn · Practice · Improve';
  learnerName = 'Nandini';
  todayLabel = 'Monday, 14 December 2026';
  selectedTrack = 'Angular';
  sessionsDone = 6;
  sessionsTotal = 76;
  topicsList: Topic[] = [...STARTER_TOPICS];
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
    this.selectedTrack = value;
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
    this.selectedTrack = 'Angular';
  }
  binding: number = 30;
  saveNumber: number = 30;

  savebtn() {
    if (this.binding != this.saveNumber) {
      this.saveNumber = this.binding;
    }
  }
  clearList()
  {
    this.topicsList=[]
  }
  restoreList()
  {
    this.topicsList=[...STARTER_TOPICS];
  }
  reverseList()
  {
    //this.topicsList=this.topicsList.sort((a,b)=>b.id-a.id)
    this.topicsList = [...this.topicsList].reverse();
  }
  lastAction="Nothing yet"
  startedAction(id:number)
  {
    const topic=this.topicsList.find(t=>t.id===id)
    this.lastAction='Started:'+(topic? topic.title:'Unknown Topic'+id)
  }
  reviewedAction(id:number)
  {
    const topic=this.topicsList.find(t=>t.id===id)
      this.lastAction='Reviewed:'+(topic? topic.title:'Unknown Topic'+id)
  }
  completeAction(id:number)
  {
    const topic=this.topicsList.find(t=>t.id===id)
      this.lastAction='Complete:'+(topic? topic.title:'Unknown Topic'+id)
  }
}
