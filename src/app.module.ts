import { NewTaskComponent } from './app/tasks/new-task/new-task.component';
import { NgModule } from "@angular/core";
import { AppComponent } from "./app/app.component";
import { HeaderComponent } from "./app/header/header.component";
import { TaskComponent } from "./app/tasks/task/task.component";
import { TasksComponent } from "./app/tasks/tasks.component";
import { UserComponent } from './app/user/user.component';

import { BrowserModule } from '@angular/platform-browser';
import { CardComponent } from './app/shared/card/card.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    UserComponent,
    CardComponent,
    TasksComponent,
    TaskComponent,
    NewTaskComponent],
  bootstrap: [AppComponent],
  imports: [BrowserModule, FormsModule],
})

export class AppModule {
}
