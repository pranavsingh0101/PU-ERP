/* AssignmentController - Assignment Management */
(function () {
  'use strict';

  angular.module('erpApp').controller('AssignmentController', [
    '$scope', 'DataService',
    function ($scope, DataService) {
      var vm = this;

      vm.subjects = DataService.getAll('subjects');
      vm.search = '';
      vm.filterSubject = '';
      vm.showForm = false;
      vm.isEdit = false;
      vm.form = {};
      vm.deleteTarget = null;
      vm.toast = null;

      function loadAll() { vm.assignments = DataService.getAll('assignments'); }
      loadAll();

      vm.subjectName = function (id) {
        var s = DataService.getById('subjects', id);
        return s ? s.name : '—';
      };

      vm.filtered = function () {
        var q = (vm.search || '').toLowerCase();
        return vm.assignments.filter(function (a) {
          var matchesSearch = !q || a.title.toLowerCase().indexOf(q) !== -1;
          var matchesSubject = !vm.filterSubject || a.subjectId === vm.filterSubject;
          return matchesSearch && matchesSubject;
        }).sort(function (a, b) { return new Date(a.dueDate) - new Date(b.dueDate); });
      };

      vm.isOverdue = function (dueDate) {
        return new Date(dueDate) < new Date(new Date().toISOString().substring(0, 10));
      };

      vm.openAdd = function () {
        vm.isEdit = false;
        vm.form = { title: '', subjectId: '', description: '', dueDate: '', maxMarks: 20 };
        vm.showForm = true;
      };
      vm.openEdit = function (a) {
        vm.isEdit = true;
        vm.form = angular.copy(a);
        vm.showForm = true;
      };
      vm.closeForm = function () { vm.showForm = false; };

      vm.save = function (assignForm) {
        if (assignForm.$invalid) return;
        if (vm.isEdit) {
          DataService.update('assignments', vm.form.id, vm.form);
          vm.showToast('Assignment updated successfully', 'success');
        } else {
          DataService.add('assignments', vm.form);
          vm.showToast('Assignment posted successfully', 'success');
        }
        loadAll();
        vm.showForm = false;
      };

      vm.confirmDelete = function (a) { vm.deleteTarget = a; };
      vm.cancelDelete = function () { vm.deleteTarget = null; };
      vm.doDelete = function () {
        DataService.remove('assignments', vm.deleteTarget.id);
        vm.deleteTarget = null;
        loadAll();
        vm.showToast('Assignment deleted', 'success');
      };

      vm.showToast = function (msg, type) {
        vm.toast = { msg: msg, type: type };
        setTimeout(function () { $scope.$apply(function () { vm.toast = null; }); }, 2500);
      };
    }
  ]);
})();