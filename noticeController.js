/* NoticeController - Notice Board Management */
(function () {
  'use strict';

  angular.module('erpApp').controller('NoticeController', [
    '$scope', 'DataService', 'AuthService',
    function ($scope, DataService, AuthService) {
      var vm = this;

      vm.categories = ['General', 'Exam', 'Event', 'Holiday', 'Urgent'];
      vm.search = '';
      vm.filterCategory = '';
      vm.showForm = false;
      vm.isEdit = false;
      vm.form = {};
      vm.deleteTarget = null;
      vm.toast = null;
      vm.canManage = AuthService.hasRole(['admin', 'faculty']);

      function loadAll() { vm.notices = DataService.getAll('notices'); }
      loadAll();

      vm.filtered = function () {
        var q = (vm.search || '').toLowerCase();
        return vm.notices.filter(function (n) {
          var matchesSearch = !q || n.title.toLowerCase().indexOf(q) !== -1 || n.message.toLowerCase().indexOf(q) !== -1;
          var matchesCategory = !vm.filterCategory || n.category === vm.filterCategory;
          return matchesSearch && matchesCategory;
        }).sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
      };

      vm.openAdd = function () {
        vm.isEdit = false;
        vm.form = { title: '', message: '', category: 'General', date: new Date().toISOString().substring(0, 10), postedBy: AuthService.getCurrentUser().name };
        vm.showForm = true;
      };
      vm.openEdit = function (n) {
        vm.isEdit = true;
        vm.form = angular.copy(n);
        vm.showForm = true;
      };
      vm.closeForm = function () { vm.showForm = false; };

      vm.save = function (noticeForm) {
        if (noticeForm.$invalid) return;
        if (vm.isEdit) {
          DataService.update('notices', vm.form.id, vm.form);
          vm.showToast('Notice updated successfully', 'success');
        } else {
          DataService.add('notices', vm.form);
          vm.showToast('Notice published successfully', 'success');
        }
        loadAll();
        vm.showForm = false;
      };

      vm.confirmDelete = function (n) { vm.deleteTarget = n; };
      vm.cancelDelete = function () { vm.deleteTarget = null; };
      vm.doDelete = function () {
        DataService.remove('notices', vm.deleteTarget.id);
        vm.deleteTarget = null;
        loadAll();
        vm.showToast('Notice deleted', 'success');
      };

      vm.showToast = function (msg, type) {
        vm.toast = { msg: msg, type: type };
        setTimeout(function () { $scope.$apply(function () { vm.toast = null; }); }, 2500);
      };
    }
  ]);
})();