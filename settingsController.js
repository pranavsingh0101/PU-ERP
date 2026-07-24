/* SettingsController - Settings Module */
(function () {
  'use strict';

  angular.module('erpApp').controller('SettingsController', [
    '$scope', 'DataService', 'AuthService',
    function ($scope, DataService, AuthService) {
      var vm = this;

      vm.tab = 'general';
      vm.user = AuthService.getCurrentUser();
      vm.isAdmin = AuthService.hasRole(['admin']);
      vm.toast = null;

      var settingsList = DataService.getAll('settings');
      vm.settingsId = settingsList.length ? settingsList[0].id : null;
      vm.general = settingsList.length ? angular.copy(settingsList[0]) : {
        collegeName: '', address: '', email: '', phone: '', academicYear: ''
      };

      vm.saveGeneral = function (genForm) {
        if (genForm.$invalid) return;
        DataService.update('settings', vm.settingsId, vm.general);
        vm.showToast('College settings updated successfully', 'success');
      };

      // Account / password change (demo - updates users collection)
      vm.passwordForm = { currentPassword: '', newPassword: '', confirmPassword: '' };
      vm.passwordError = '';
      vm.changePassword = function (pwForm) {
        vm.passwordError = '';
        if (pwForm.$invalid) {
          vm.passwordError = 'Please fill all password fields.';
          return;
        }
        var users = DataService.getAll('users');
        var current = users.find(function (u) { return u.id === vm.user.id; });
        if (!current || current.password !== vm.passwordForm.currentPassword) {
          vm.passwordError = 'Current password is incorrect.';
          return;
        }
        if (vm.passwordForm.newPassword !== vm.passwordForm.confirmPassword) {
          vm.passwordError = 'New password and confirmation do not match.';
          return;
        }
        current.password = vm.passwordForm.newPassword;
        DataService.update('users', current.id, current);
        vm.passwordForm = { currentPassword: '', newPassword: '', confirmPassword: '' };
        vm.showToast('Password changed successfully', 'success');
      };

      // Data management
      vm.exportData = function () {
        var exportObj = {};
        DataService.COLLECTIONS.forEach(function (c) {
          exportObj[c] = DataService.getAll(c);
        });
        var blob = new Blob([JSON.stringify(exportObj, null, 2)], { type: 'application/json' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'college-erp-backup.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        vm.showToast('Data exported successfully', 'success');
      };

      vm.confirmReset = false;
      vm.askReset = function () { vm.confirmReset = true; };
      vm.cancelReset = function () { vm.confirmReset = false; };
      vm.resetData = function () {
        DataService.COLLECTIONS.forEach(function (c) {
          if (c !== 'users') DataService.removeAll(c);
        });
        DataService.initSeedData();
        vm.confirmReset = false;
        vm.showToast('All data has been reset to defaults', 'success');
      };

      vm.showToast = function (msg, type) {
        vm.toast = { msg: msg, type: type };
        setTimeout(function () { $scope.$apply(function () { vm.toast = null; }); }, 2500);
      };
    }
  ]);
})();