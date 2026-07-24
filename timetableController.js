/* TimetableController - Timetable Management */
(function () {
  'use strict';

  angular.module('erpApp').controller('TimetableController', [
    '$scope', 'DataService', 'AuthService',
    function ($scope, DataService, AuthService) {
      var vm = this;

      vm.courses = DataService.getAll('courses');
      vm.subjects = DataService.getAll('subjects');
      vm.days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      vm.slots = ['09:00 - 10:00', '10:00 - 11:00', '11:00 - 12:00', '12:00 - 01:00', '02:00 - 03:00', '03:00 - 04:00'];
      vm.canManage = AuthService.hasRole(['admin', 'faculty']);

      vm.selection = { course: vm.courses.length ? vm.courses[0].id : '', semester: 1, section: 'A' };
      vm.showForm = false;
      vm.form = {};
      vm.deleteTarget = null;
      vm.toast = null;

      function loadAll() { vm.timetable = DataService.getAll('timetable'); }
      loadAll();

      vm.subjectName = function (id) {
        var s = DataService.getById('subjects', id);
        return s ? s.name : '';
      };

      vm.cellFor = function (day, slot) {
        var sel = vm.selection;
        return vm.timetable.find(function (t) {
          return t.day === day && t.slot === slot && t.course === sel.course &&
            String(t.semester) === String(sel.semester) && t.section === sel.section;
        });
      };

      vm.openAdd = function (day, slot) {
        vm.form = {
          course: vm.selection.course, semester: vm.selection.semester, section: vm.selection.section,
          day: day, slot: slot, subjectId: '', room: ''
        };
        vm.showForm = true;
      };
      vm.openEdit = function (cell) {
        vm.form = angular.copy(cell);
        vm.showForm = true;
      };
      vm.closeForm = function () { vm.showForm = false; };

      vm.save = function (ttForm) {
        if (ttForm.$invalid) return;
        if (vm.form.id) {
          DataService.update('timetable', vm.form.id, vm.form);
        } else {
          DataService.add('timetable', vm.form);
        }
        loadAll();
        vm.showForm = false;
        vm.showToast('Timetable updated successfully', 'success');
      };

      vm.confirmDelete = function (cell) { vm.deleteTarget = cell; };
      vm.cancelDelete = function () { vm.deleteTarget = null; };
      vm.doDelete = function () {
        DataService.remove('timetable', vm.deleteTarget.id);
        vm.deleteTarget = null;
        loadAll();
        vm.showForm = false;
        vm.showToast('Timetable entry removed', 'success');
      };

      vm.showToast = function (msg, type) {
        vm.toast = { msg: msg, type: type };
        setTimeout(function () { $scope.$apply(function () { vm.toast = null; }); }, 2500);
      };
    }
  ]);
})();