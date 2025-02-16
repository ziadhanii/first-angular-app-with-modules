import { NgModule } from "@angular/core";
import { AppComponent } from "./app/app.component";
import { HeaderComponent } from "./app/header/header.component";
import { UserComponent } from './app/user/user.component';
import { BrowserModule } from '@angular/platform-browser';
import { SharedModule } from './app/shared/shared.module';
import { TasksModule } from './app/tasks/tasks.module';


@NgModule({
  declarations:
    [
      AppComponent,
      HeaderComponent,
      UserComponent
    ],
  bootstrap: [AppComponent],
  imports:
    [
      BrowserModule,
      SharedModule,
      TasksModule
    ]
})

export class AppModule {
}
