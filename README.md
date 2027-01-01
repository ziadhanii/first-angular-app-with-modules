# First Angular App (with Modules)

**Live demo:** https://ziadhanii.github.io/first-angular-app-with-modules/

A task management web application built with Angular 22 using NgModules. Users can select a user profile, view their assigned tasks, create new tasks, and mark tasks as completed.

## Technologies Used

- **Angular 22** (`@angular/core`, `@angular/forms`, `@angular/router`, `@angular/platform-browser`)
- **NgModules** (`AppModule`, `SharedModule`, `TasksModule`)
- **TypeScript 6.0**
- **RxJS 7.8.0**
- **Angular CLI 22.3** & **Karma / Jasmine** for testing

## Project Structure

```text
src/
├── app/
│   ├── header/          # Application header component
│   ├── shared/          # SharedModule and reusable CardComponent
│   ├── tasks/           # TasksModule, TasksService, Task, and NewTask components
│   ├── user/            # User selection component and model
│   ├── app.module.ts    # Root NgModule
│   └── app.component.*  # Root application component
└── assets/              # Static images and user avatars
```

## Screenshots

The app, annotated. Images live in `docs/screenshots`.

| | |
|:--:|:--:|
| <img src="docs/screenshots/user-select.png" alt="Pick a user on the left to see their tasks." width="420"> | <img src="docs/screenshots/tasks.png" alt="Each task shows its title, date and description; Add Task adds another and Complete closes one." width="420"> |

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm start
   ```
   Open `http://localhost:4200/` in your browser.
3. Build for production:
   ```bash
   npm run build
   ```
4. Run unit tests:
   ```bash
   npm test
   ```
