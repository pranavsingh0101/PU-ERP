/* CourseController - Course Management (CRUD) */
(function () {
  'use strict';

  angular.module('erpApp').controller('CourseController', [
    '$scope', 'DataService',
    function ($scope, DataService) {
      var vm = this;

      vm.departments = DataService.getAll('departments');
      vm.search = '';
      vm.filterDept = '';
      vm.showForm = false;
      vm.isEdit = false;
      vm.form = {};
      vm.deleteTarget = null;
      vm.toast = null;

      function loadAll() { vm.courses = DataService.getAll('courses'); }
      loadAll();

      vm.deptName = function (id) {
        var d = DataService.getById('departments', id);
        return d ? d.name : '—';
      };

      vm.filtered = function () {
        var q = (vm.search || '').toLowerCase();
        return vm.courses.filter(function (c) {
          var matchesSearch = !q || c.name.toLowerCase().indexOf(q) !== -1 || c.code.toLowerCase().indexOf(q) !== -1;
          var matchesDept = !vm.filterDept || c.department === vm.filterDept;
          return matchesSearch && matchesDept;
        });
      };

      vm.openAdd = function () {
        vm.isEdit = false;
        vm.form = { name: '', code: '', department: '', durationYears: 4, totalSemesters: 8 };
        vm.showForm = true;
      };
      vm.openEdit = function (c) {
        vm.isEdit = true;
        vm.form = angular.copy(c);
        vm.showForm = true;
      };
      vm.closeForm = function () { vm.showForm = false; };

      vm.save = function (courseForm) {
        if (courseForm.$invalid) return;
        if (vm.isEdit) {
          DataService.update('courses', vm.form.id, vm.form);
          vm.showToast('Course updated successfully', 'success');
        } else {
          DataService.add('courses', vm.form);
          vm.showToast('Course added successfully', 'success');
        }
        loadAll();
        vm.showForm = false;
      };

      vm.confirmDelete = function (c) { vm.deleteTarget = c; };
      vm.cancelDelete = function () { vm.deleteTarget = null; };
      vm.doDelete = function () {
        DataService.remove('courses', vm.deleteTarget.id);
        vm.deleteTarget = null;
        loadAll();
        vm.showToast('Course deleted', 'success');
      };

      vm.showToast = function (msg, type) {
        vm.toast = { msg: msg, type: type };
        setTimeout(function () { $scope.$apply(function () { vm.toast = null; }); }, 2500);
      };
    }
  ]);
})();