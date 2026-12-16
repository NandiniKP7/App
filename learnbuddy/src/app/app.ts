import { Component } from '@angular/core';
import { Sidebar } from './sidebar/sidebar';

@Component({
  imports: [Sidebar],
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
  angularProgress=Math.round(6/76*100)
  isDone=false
  typeScriptProgress=Math.round(52/146*100)
}
