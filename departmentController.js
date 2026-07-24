/* DepartmentController - Department Management (CRUD) */
(function () {
  'use strict';

  angular.module('erpApp').controller('DepartmentController', [
    '$scope', 'DataService',
    function ($scope, DataService) {
      var vm = this;

      vm.search = '';
      vm.showForm = false;
      vm.isEdit = false;
      vm.form = {};
      vm.deleteTarget = null;
      vm.toast = null;

      function loadAll() { vm.departments = DataService.getAll('departments'); }
      loadAll();

      vm.filtered = function () {
        var q = (vm.search || '').toLowerCase();
        if (!q) return vm.departments;
        return vm.departments.filter(function (d) {
          return d.name.toLowerCase().indexOf(q) !== -1 || d.code.toLowerCase().indexOf(q) !== -1;
        });
      };

      vm.studentCount = function (deptId) {
        return DataService.getAll('students').filter(function (s) { return s.department === deptId; }).length;
      };
      vm.facultyCount = function (deptId) {
        return DataService.getAll('faculty').filter(function (f) { return f.department === deptId; }).length;
      };

      vm.openAdd = function () {
        vm.isEdit = false;
        vm.form = { name: '', code: '', hod: '', establishedYear: new Date().getFullYear() };
        vm.showForm = true;
      };
      vm.openEdit = function (dept) {
        vm.isEdit = true;
        vm.form = angular.copy(dept);
        vm.showForm = true;
      };
      vm.closeForm = function () { vm.showForm = false; };

      vm.save = function (deptForm) {
        if (deptForm.$invalid) return;
        if (vm.isEdit) {
          DataService.update('departments', vm.form.id, vm.form);
          vm.showToast('Department updated successfully', 'success');
        } else {
          DataService.add('departments', vm.form);
          vm.showToast('Department added successfully', 'success');
        }
        loadAll();
        vm.showForm = false;
      };

      vm.confirmDelete = function (dept) { vm.deleteTarget = dept; };
      vm.cancelDelete = function () { vm.deleteTarget = null; };
      vm.doDelete = function () {
        DataService.remove('departments', vm.deleteTarget.id);
        vm.deleteTarget = null;
        loadAll();
        vm.showToast('Department deleted', 'success');
      };

      vm.showToast = function (msg, type) {
        vm.toast = { msg: msg, type: type };
        setTimeout(function () { $scope.$apply(function () { vm.toast = null; }); }, 2500);
      };
    }
  ]);
})();