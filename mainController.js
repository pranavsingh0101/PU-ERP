/* MainController - controls shell: sidebar, navbar, dark mode, global search */
(function () {
  'use strict';

  angular.module('erpApp').controller('MainController', [
    '$scope', '$location', '$rootScope', 'AuthService', 'DataService',
    function ($scope, $location, $rootScope, AuthService, DataService) {
      var vm = this;

      DataService.initSeedData();

      vm.sidebarCollapsed = false;
      vm.darkMode = localStorage.getItem('erp_dark_mode') === 'true';
      vm.showNotifications = false;
      vm.globalSearch = '';
      vm.globalResults = [];

      vm.isLoggedIn = function () {
        return AuthService.isLoggedIn();
      };

      vm.currentUser = function () {
        return AuthService.getCurrentUser() || {};
      };

      vm.hasAccess = function (roles) {
        return AuthService.hasRole(roles);
      };

      vm.isActive = function (path) {
        return $location.path().indexOf(path) === 0;
      };

      vm.toggleSidebar = function () {
        vm.sidebarCollapsed = !vm.sidebarCollapsed;
      };

      vm.toggleDarkMode = function () {
        vm.darkMode = !vm.darkMode;
        localStorage.setItem('erp_dark_mode', vm.darkMode);
      };

      vm.toggleNotifications = function () {
        vm.showNotifications = !vm.showNotifications;
      };

      vm.recentNotices = function () {
        var notices = DataService.getAll('notices');
        return notices.sort(function (a, b) {
          return new Date(b.date) - new Date(a.date);
        }).slice(0, 5);
      };

      vm.unreadNotices = function () {
        return DataService.getAll('notices').length;
      };

      vm.doGlobalSearch = function () {
        var q = (vm.globalSearch || '').toLowerCase().trim();
        if (!q) { vm.globalResults = []; return; }
        var results = [];
        DataService.getAll('students').forEach(function (s) {
          if (s.name.toLowerCase().indexOf(q) !== -1 || s.enrollmentNo.toLowerCase().indexOf(q) !== -1) {
            results.push({ type: 'students', id: s.id, name: s.name });
          }
        });
        DataService.getAll('faculty').forEach(function (f) {
          if (f.name.toLowerCase().indexOf(q) !== -1 || f.facultyId.toLowerCase().indexOf(q) !== -1) {
            results.push({ type: 'faculty', id: f.id, name: f.name });
          }
        });
        vm.globalResults = results.slice(0, 8);
      };

      vm.clearSearch = function () {
        vm.globalSearch = '';
        vm.globalResults = [];
      };

      vm.goProfile = function () {
        var user = vm.currentUser();
        if (user.role === 'student') { $location.path('/profile/student/' + user.refId); }
        else if (user.role === 'faculty') { $location.path('/profile/faculty/' + user.refId); }
        else { $location.path('/settings'); }
      };

      vm.logout = function () {
        AuthService.logout();
        $location.path('/login');
      };
    }
  ]);
})();