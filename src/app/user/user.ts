import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Card } from "../shared/card/card";

interface IUser {
    id: string;
    name: string;
    avatar: string;
  }

@Component({
  selector: 'app-user',
  imports: [Card],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  @Input({ required:true}) user! : IUser;
  @Input({required: true}) selected!: boolean;
  @Output() select = new EventEmitter();

  get imagePath(){
    return 'users/' + this.user.avatar;
  }

  onSelectUser(){
    this.select.emit(this.user.id);
  }
}
