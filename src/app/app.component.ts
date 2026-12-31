import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

import { DUMMY_USERS } from './dummy-users';
import { HeaderComponent } from './header/header.component';
import { UserComponent } from './user/user.component';
import { TasksComponent } from './tasks/tasks.component';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HeaderComponent, UserComponent, TasksComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  readonly users = DUMMY_USERS;
  readonly selectedUserId = signal<string | undefined>(undefined);

  readonly selectedUser = computed(() =>
    this.users.find((user) => user.id === this.selectedUserId())
  );

  onSelectUser(id: string) {
    this.selectedUserId.set(id);
  }
}
