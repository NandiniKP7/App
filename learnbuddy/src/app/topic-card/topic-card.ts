import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-topic-card',
  styleUrl: './topic-card.css',
  templateUrl: './topic-card.html',
})
export class TopicCard {
  name =input('')
  status=input('todo')
}
