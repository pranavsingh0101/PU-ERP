/* LoginController */
(function () {
  'use strict';

  angular.module('erpApp').controller('LoginController', [
    '$location', 'AuthService', 'DataService',
    function ($location, AuthService, DataService) {
      var vm = this;

      DataService.initSeedData();

      vm.credentials = { username: '', password: '' };
      vm.errorMessage = '';
      vm.loading = false;

      vm.submit = function (loginForm) {
        vm.errorMessage = '';
        if (loginForm.$invalid) {
          vm.errorMessage = 'Please enter both username and password.';
          return;
        }
        vm.loading = true;
        var user = AuthService.login(vm.credentials.username.trim(), vm.credentials.password.trim());
        vm.loading = false;
        if (user) {
          $location.path('/dashboard');
        } else {
          vm.errorMessage = 'Invalid username or password. Please try again.';
        }
      };

      vm.fillDemo = function (role) {
        if (role === 'admin') { vm.credentials = { username: 'admin', password: 'admin123' }; }
        if (role === 'faculty') { vm.credentials = { username: 'anil.sharma', password: 'faculty123' }; }
        if (role === 'student') { vm.credentials = { username: 'rahul.verma', password: 'student123' }; }
      };
    }
  ]);
})();