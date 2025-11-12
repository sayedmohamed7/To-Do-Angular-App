````markdown
# Task Tracker App

A modern Angular-based task management application with user authentication, task status management, reminders, and real-time task operations.

## Features

- **User Authentication**
  - User registration with full name, username, and password validation
  - User login with secure authentication
  - Logout functionality
  - Username availability check during registration
  - User name display above tasks dashboard

- **Task Management**
  - Add new tasks with descriptions and dates
  - View all tasks with status filtering (All, To Do, In Progress, Done)
  - Edit task details (text and date)
  - Delete tasks with confirmation dialog
  - Toggle reminder flags for tasks
  - Task status management (To Do → In Progress → Done)
  - Auto-disable reminders when task status changes to In Progress or Done
  - Empty state message when no tasks exist
  - Reminder badge (🔔) displays on tasks with reminders

- **Task Status & Styling**
  - Color-coded tasks by status:
    - **To Do**: Blue background (#e3f2fd)
    - **In Progress**: Orange background (#fff3e0)
    - **Done**: Green background (#e8f5e9)
  - Reminder tasks have green glow effect

- **User Interface**
  - Responsive design with Bootstrap styling
  - Clean and intuitive user interface
  - Real-time form validation
  - Enter key support for login/register forms
  - Delete button positioned on the right for easy access
  - User-specific task isolation
  - Empty state message: "No tasks yet. Add one to get started! ✨"

## Tech Stack

- **Frontend**: Angular 20.3.8 with TypeScript
- **Styling**: CSS with Bootstrap 5.3.8
- **Backend**: JSON Server (mock REST API)
- **HTTP**: Angular HttpClient
- **Routing**: Angular Router with guards
- **Forms**: Angular FormsModule
- **Icons**: FontAwesome
- **State Management**: RxJS Observables, localStorage

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm (v8 or higher)

### Installation

1. Navigate to the project directory
2. Install dependencies:
```bash
npm install
```

### Running the Application

1. **Start the JSON Server (Mock Backend)**:
```bash
npm run server
```
This will start the JSON server on `http://localhost:5000`

2. **Start the Angular Development Server** (in a new terminal):
```bash
npm start
```
The application will be available at `http://localhost:4200`

### Running Tests

```bash
npm test
```

## Authentication

### Registration
- **Full Name**: Minimum 2 characters
- **Username**: Minimum 3 characters with availability check
- **Password**: Minimum 3 characters
- **Confirm Password**: Must match password field
- Users are redirected to login after successful registration
- Error messages display for validation failures and duplicate usernames

### Login
- Username and password are required
- Enter key support for quick submission
- Credentials are validated against the user database
- Upon successful login, user data (including name) is stored in localStorage
- Users are redirected to the tasks dashboard

### Logout
- Available from the header logout button
- Clears user data from localStorage
- Redirects user to login page

## Key Services

### AuthService
Handles all authentication-related operations:
- `login(username, password)` - User login with credentials validation
- `register(user)` - User registration with name, username, and password
- `checkUsernameExists(username)` - Check if username is already taken
- `logout()` - User logout and session clear
- `isLoggedIn()` - Check if user has active session
- `getCurrentUser()` - Retrieve logged-in user data including name

### TaskService
Manages task-related operations:
- `getTasks()` - Get all tasks filtered by current user ID
- `addTask(task)` - Add new task with user association
- `updateTask(task)` - Update task text and date
- `updateTaskStatus(task)` - Change task status (To Do/In Progress/Done)
- `updateTaskReminder(task)` - Toggle reminder flag
- `deleteTask(task)` - Delete task with ownership verification

## Routing

- `/login` - Login page
- `/register` - Registration page
- `/tasks` - Tasks dashboard (protected by auth guard)
- `/dashboard` - Main layout wrapper with header
- `*` - 404 Not Found page

## Form Validation

### Login Form
- Username: minimum 3 characters
- Password: minimum 1 character
- Submit button disabled until form is valid
- Enter key triggers login submission

### Registration Form
- Full Name: minimum 2 characters
- Username: minimum 3 characters (with real-time availability check)
- Password: minimum 3 characters
- Confirm Password: must match password field
- Submit button disabled until all fields are valid
- Enter key triggers registration submission

## Task Features

### Task Status Management
- **To Do**: Initial status for new tasks
- **In Progress**: Task is actively being worked on
- **Done**: Task is completed
- Status buttons clearly show current status with blue highlight
- Reminders automatically disable when moving to In Progress or Done

### Task Reminder System
- Double-click a task to toggle reminder
- Reminder badge (🔔) with pulsing animation indicates reminder is set
- Tasks with reminders have a green glow effect
- Reminders auto-disable when task is marked In Progress or Done
- Reminder state persists when editing task details

### Task Editing
- Click "Edit" button to modify task text and date
- Inline edit form appears with Save and Cancel buttons
- Changes persist to the database
- Edit mode disabled automatically after saving

### Task Deletion
- Click the delete icon (×) on the right side of task
- Confirmation dialog appears: "Are you sure you want to delete this task?"
- Task only deletes after user confirms
- Delete button has hover effect for better UX

### Task Filtering
- Filter by status: All, To Do, In Progress, Done
- Filter buttons show active status with underline
- Empty state only shows when user has ZERO tasks (regardless of filter)

## User-Specific Features

- Tasks are isolated per user - users only see their own tasks
- User name displays at the top: "👤 [Name]'s Tasks"
- User data stored securely in localStorage
- Authorization checks prevent cross-user task access
- TaskService verifies user ownership before update/delete operations

## Troubleshooting

### JSON Server not starting
- Ensure port 5000 is not in use
- Check that `db.json` exists in the project root
- Run `npm install` to ensure all dependencies are installed

### Login/Registration failing
- Verify JSON Server is running on port 5000
- Check browser console for error messages
- Verify credentials format matches the data in `db.json`

### Tasks not loading
- Verify you are logged in with valid credentials
- Ensure JSON Server is running and accessible at `http://localhost:5000`
- Check browser console for network errors

### Username already exists error
- Ensure you've entered at least 3 characters in the username field
- The availability check triggers on the change event
- Wait a moment for the database check to complete

### Enter key not working in forms
- Ensure browser focus is on an input field
- Try refreshing the page (Ctrl+Shift+R for hard refresh)

### Delete confirmation not appearing
- Hard refresh browser (Ctrl+Shift+R)
- Clear browser cache if using old build

## Test Accounts

The `db.json` includes test accounts for development:

| Username | Password | Name  |
| -------- | -------- | ----- |
| asd      | asd      | Ahmed |
| dahab    | dahab    | Dahab |

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── login/
│   │   ├── register/
│   │   ├── tasks/
│   │   ├── task-item/
│   │   ├── add-task/
│   │   ├── header/
│   │   ├── dashboard/
│   │   └── not-found/
│   ├── services/
│   │   ├── auth-service.ts
│   │   ├── task-service.ts
│   │   └── ui-service.ts
│   ├── guards/
│   │   └── auth-guard.ts
│   ├── app.routes.ts
│   └── Task.ts (interface)
├── index.html
├── main.ts
└── styles.css
```

## License

This project is provided as-is for educational purposes.

