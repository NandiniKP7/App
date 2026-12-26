import { Component, input, numberAttribute, output, signal } from '@angular/core';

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
  topicId=input.required<number>()
  status=input('todo',{transform:tidy})
  minutes=input(0, {transform:numberAttribute})
  difficulty=input('Easy',{alias: 'level'})
  started=output<number>()
  completed=output<number>()
  reviwed=output<number>()
  isFavorite=input<boolean>(false)
  favoriteToggled=output<number>()
}
