/* Smart College ERP Portal - Main App Module & Routing */
(function () {
  'use strict';

  var erpApp = angular.module('erpApp', ['ngRoute']);

  erpApp.config(['$routeProvider', '$locationProvider', function ($routeProvider, $locationProvider) {

    $routeProvider
      .when('/login', {
        templateUrl: 'views/login.html',
        controller: 'LoginController',
        controllerAs: 'vm'
      })
      .when('/dashboard', {
        templateUrl: 'views/dashboard.html',
        controller: 'DashboardController',
        controllerAs: 'vm'
      })
      .when('/students', {
        templateUrl: 'views/students-list.html',
        controller: 'StudentController',
        controllerAs: 'vm'
      })
      .when('/students/add', {
        templateUrl: 'views/students-form.html',
        controller: 'StudentController',
        controllerAs: 'vm'
      })
      .when('/students/edit/:id', {
        templateUrl: 'views/students-form.html',
        controller: 'StudentController',
        controllerAs: 'vm'
      })
      .when('/students/view/:id', {
        templateUrl: 'views/students-view.html',
        controller: 'StudentController',
        controllerAs: 'vm'
      })
      .when('/faculty', {
        templateUrl: 'views/faculty-list.html',
        controller: 'FacultyController',
        controllerAs: 'vm'
      })
      .when('/faculty/add', {
        templateUrl: 'views/faculty-form.html',
        controller: 'FacultyController',
        controllerAs: 'vm'
      })
      .when('/faculty/edit/:id', {
        templateUrl: 'views/faculty-form.html',
        controller: 'FacultyController',
        controllerAs: 'vm'
      })
      .when('/faculty/view/:id', {
        templateUrl: 'views/faculty-view.html',
        controller: 'FacultyController',
        controllerAs: 'vm'
      })
      .when('/departments', {
        templateUrl: 'views/departments.html',
        controller: 'DepartmentController',
        controllerAs: 'vm'
      })
      .when('/courses', {
        templateUrl: 'views/courses.html',
        controller: 'CourseController',
        controllerAs: 'vm'
      })
      .when('/subjects', {
        templateUrl: 'views/subjects.html',
        controller: 'SubjectController',
        controllerAs: 'vm'
      })
      .when('/attendance', {
        templateUrl: 'views/attendance.html',
        controller: 'AttendanceController',
        controllerAs: 'vm'
      })
      .when('/marks', {
        templateUrl: 'views/marks.html',
        controller: 'MarksController',
        controllerAs: 'vm'
      })
      .when('/assignments', {
        templateUrl: 'views/assignments.html',
        controller: 'AssignmentController',
        controllerAs: 'vm'
      })
      .when('/notices', {
        templateUrl: 'views/notices.html',
        controller: 'NoticeController',
        controllerAs: 'vm'
      })
      .when('/timetable', {
        templateUrl: 'views/timetable.html',
        controller: 'TimetableController',
        controllerAs: 'vm'
      })
      .when('/profile/student/:id', {
        templateUrl: 'views/student-profile.html',
        controller: 'ProfileController',
        controllerAs: 'vm'
      })
      .when('/profile/faculty/:id', {
        templateUrl: 'views/faculty-profile.html',
        controller: 'ProfileController',
        controllerAs: 'vm'
      })
      .when('/id-cards', {
        templateUrl: 'views/id-card-select.html',
        controller: 'IdCardController',
        controllerAs: 'vm'
      })
      .when('/id-card/student/:id', {
        templateUrl: 'views/id-card-student.html',
        controller: 'IdCardController',
        controllerAs: 'vm'
      })
      .when('/id-card/faculty/:id', {
        templateUrl: 'views/id-card-faculty.html',
        controller: 'IdCardController',
        controllerAs: 'vm'
      })
      .when('/reports', {
        templateUrl: 'views/reports.html',
        controller: 'ReportController',
        controllerAs: 'vm'
      })
      .when('/settings', {
        templateUrl: 'views/settings.html',
        controller: 'SettingsController',
        controllerAs: 'vm'
      })
      .otherwise({ redirectTo: '/login' });
  }]);

  // Route guard - redirect to login if not authenticated
  erpApp.run(['$rootScope', '$location', 'AuthService', function ($rootScope, $location, AuthService) {
    $rootScope.$on('$routeChangeStart', function (event, next, current) {
      var publicPaths = ['/login'];
      var path = $location.path();
      if (!AuthService.isLoggedIn() && publicPaths.indexOf(path) === -1) {
        $location.path('/login');
      }
      if (AuthService.isLoggedIn() && path === '/login') {
        $location.path('/dashboard');
      }
    });
  }]);

})();