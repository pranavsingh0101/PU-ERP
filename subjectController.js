/* SubjectController - Subject Management (CRUD) */
(function () {
  'use strict';

  angular.module('erpApp').controller('SubjectController', [
    '$scope', 'DataService',
    function ($scope, DataService) {
      var vm = this;

      vm.courses = DataService.getAll('courses');
      vm.facultyList = DataService.getAll('faculty');
      vm.search = '';
      vm.filterCourse = '';
      vm.showForm = false;
      vm.isEdit = false;
      vm.form = {};
      vm.deleteTarget = null;
      vm.toast = null;

      function loadAll() { vm.subjects = DataService.getAll('subjects'); }
      loadAll();

      vm.courseName = function (id) {
        var c = DataService.getById('courses', id);
        return c ? c.name : '—';
      };
      vm.facultyName = function (id) {
        var f = DataService.getById('faculty', id);
        return f ? f.name : '—';
      };

      vm.filtered = function () {
        var q = (vm.search || '').toLowerCase();
        return vm.subjects.filter(function (s) {
          var matchesSearch = !q || s.name.toLowerCase().indexOf(q) !== -1 || s.code.toLowerCase().indexOf(q) !== -1;
          var matchesCourse = !vm.filterCourse || s.course === vm.filterCourse;
          return matchesSearch && matchesCourse;
        });
      };

      vm.openAdd = function () {
        vm.isEdit = false;
        vm.form = { name: '', code: '', course: '', semester: 1, credits: 3, facultyId: '' };
        vm.showForm = true;
      };
      vm.openEdit = function (s) {
        vm.isEdit = true;
        vm.form = angular.copy(s);
        vm.showForm = true;
      };
      vm.closeForm = function () { vm.showForm = false; };

      vm.save = function (subjectForm) {
        if (subjectForm.$invalid) return;
        if (vm.isEdit) {
          DataService.update('subjects', vm.form.id, vm.form);
          vm.showToast('Subject updated successfully', 'success');
        } else {
          DataService.add('subjects', vm.form);
          vm.showToast('Subject added successfully', 'success');
        }
        loadAll();
        vm.showForm = false;
      };

      vm.confirmDelete = function (s) { vm.deleteTarget = s; };
      vm.cancelDelete = function () { vm.deleteTarget = null; };
      vm.doDelete = function () {
        DataService.remove('subjects', vm.deleteTarget.id);
        vm.deleteTarget = null;
        loadAll();
        vm.showToast('Subject deleted', 'success');
      };

      vm.showToast = function (msg, type) {
        vm.toast = { msg: msg, type: type };
        setTimeout(function () { $scope.$apply(function () { vm.toast = null; }); }, 2500);
      };
    }
  ]);
})();