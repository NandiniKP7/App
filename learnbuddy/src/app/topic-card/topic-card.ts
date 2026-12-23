import { Component, input, numberAttribute } from '@angular/core';

export function tidy(value:string):string
{
   return value.trim().toLowerCase()
}
@Component({
  imports: [],
  selector: 'app-topic-card',
  styleUrl: './topic-card.css',
  templateUrl: './topic-card.html',
})
export class TopicCard {
  name =input.required<string>()
  status=input('todo',{transform:tidy})
  minutes=input(0, {transform:numberAttribute})
  difficulty=input('Easy',{alias: 'level'})
}
