# Smart College ERP Portal

Smart College ERP Portal is a browser-based college management system built with AngularJS 1.x, HTML, CSS, and JavaScript. It runs as a static web app and stores demo data in browser `localStorage` and login sessions in `sessionStorage`.

## Features

### Authentication and Access Control

- Login and logout flow with session storage.
- Role-based access for admin, faculty, and student users.
- Protected routes that redirect unauthenticated users to the login page.
- Profile shortcut based on the logged-in user role.

### Dashboard

- Overview cards for students, faculty, departments, courses, subjects, attendance records, notices, and assignments.
- Department-wise student chart.
- Recent activity feed.
- Latest notices summary.

### Student Management

- Add, edit, view, and delete student records.
- Student fields include enrollment number, student ID, roll number, name, department, course, semester, section, blood group, date of birth, email, phone, guardian details, address, and photo.
- Student photo upload with image validation.
- Student list search and filters by department, course, semester, and section.
- Paginated student table.
- Student detail view and student profile page.

### Faculty Management

- Add, edit, view, and delete faculty records.
- Faculty fields include faculty ID, name, department, designation, email, phone, qualification, joining date, gender, and photo.
- Faculty photo upload with image validation.
- Faculty list search and filters.
- Faculty profile page with subjects taught.

### Department Management

- Add, edit, and delete departments.
- Search departments.
- Track department code, HOD, and established year.
- Show student and faculty counts by department.

### Course Management

- Add, edit, and delete courses.
- Search and filter courses by department.
- Track course name, code, department, duration, and total semesters.

### Subject Management

- Add, edit, and delete subjects.
- Search and filter subjects by course.
- Assign subjects to courses, semesters, credits, and faculty members.

### Attendance

- Mark attendance by subject and date.
- Roster is generated from students in the selected subject's course.
- Supports Present, Absent, and Late statuses.
- Filter attendance records by subject, student, date, and status.
- Calculate attendance percentage for students.

### Marks

- Add, edit, and delete marks records.
- Supports exam types such as Mid Term, Final, Quiz, and Assignment.
- Validates that marks obtained do not exceed total marks.
- Calculates percentage and grade.
- Filter marks by student, subject, and exam type.

### Assignments

- Add, edit, and delete assignments.
- Track title, subject, description, due date, and maximum marks.
- Search and filter assignment records.

### Notices

- Add, edit, publish, and delete notices.
- Categorize notices such as Exam, Event, and General.
- Notification panel in the top bar shows recent notices.

### Timetable

- View timetable by course, semester, and section.
- Manage timetable entries for days and time slots.
- Add, edit, and delete subject-room assignments.
- Admin and faculty users can manage timetable data.

### ID Cards

- Select student or faculty records for ID card generation.
- Student and faculty ID card views.
- Includes uploaded photo or default avatar.
- Generates QR data for identity verification.
- Print or save ID cards from the browser.

### Profiles

- Student profile with academic overview, attendance percentage, marks count, blood group, and marks summary.
- Faculty profile with department details and subjects taught.

### Reports

- Enrollment report by department.
- Faculty report by department.
- Student performance report.
- Attendance report.
- Browser print support for reports.

### Settings

- Update college details such as name, address, email, phone, and academic year.
- Change account password.
- Export all application data as a JSON backup.
- Reset demo data back to defaults.
- Dark mode toggle.

### UI and Data Features

- Responsive sidebar and top navigation.
- Global search for students and faculty.
- Toast messages for user actions.
- Default avatar fallback for missing photos.
- Cleanup for invalid stored photo values.
- Seed data for departments, courses, subjects, faculty, students, attendance, marks, assignments, notices, timetable, settings, and users.

## Demo Login Accounts

| Role | Username | Password |
| --- | --- | --- |
| Admin | `admin` | `admin123` |
| Faculty | `anil.sharma` | `faculty123` |
| Student | `rahul.verma` | `student123` |

## How to Run

Because AngularJS route templates are loaded over HTTP, run the project through a local server instead of opening `index.html` directly from the file system.

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000/index.html
```

## Project Structure

```text
assets/                 Default avatar and static assets
css/style.css           Main stylesheet
js/app.js               AngularJS module and route configuration
js/controllers/         Page controllers
js/directives/          QR code directive
js/services/            Auth, data, and QR services
views/                  AngularJS route templates
index.html              Main application shell
```

## Data Storage

- App data is saved in browser `localStorage`.
- Current login session is saved in browser `sessionStorage`.
- Uploaded photos are saved as image data URLs in `localStorage`.
- Data is local to the current browser and device unless a backend is added.

## Tech Stack

- HTML5
- CSS3
- JavaScript
- AngularJS 1.8.3
- Angular Route
- Browser LocalStorage and SessionStorage
