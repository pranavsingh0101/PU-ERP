/* MarksController - Marks Management */
(function () {
  'use strict';

  angular.module('erpApp').controller('MarksController', [
    '$scope', 'DataService',
    function ($scope, DataService) {
      var vm = this;

      vm.students = DataService.getAll('students');
      vm.subjects = DataService.getAll('subjects');
      vm.examTypes = ['Mid Term', 'Final', 'Quiz', 'Assignment'];
      vm.filters = { studentId: '', subjectId: '', examType: '' };
      vm.showForm = false;
      vm.isEdit = false;
      vm.form = {};
      vm.deleteTarget = null;
      vm.toast = null;

      function loadAll() { vm.marks = DataService.getAll('marks'); }
      loadAll();

      vm.studentName = function (id) {
        var s = DataService.getById('students', id);
        return s ? s.name : '—';
      };
      vm.subjectName = function (id) {
        var s = DataService.getById('subjects', id);
        return s ? s.name : '—';
      };

      vm.filtered = function () {
        var f = vm.filters;
        return vm.marks.filter(function (m) {
          var mS = !f.studentId || m.studentId === f.studentId;
          var mSub = !f.subjectId || m.subjectId === f.subjectId;
          var mE = !f.examType || m.examType === f.examType;
          return mS && mSub && mE;
        });
      };

      vm.percentOf = function (m) {
        if (!m.totalMarks) return 0;
        return Math.round((m.marksObtained / m.totalMarks) * 100);
      };
      vm.gradeOf = function (pct) {
        if (pct >= 90) return 'A+';
        if (pct >= 80) return 'A';
        if (pct >= 70) return 'B+';
        if (pct >= 60) return 'B';
        if (pct >= 50) return 'C';
        if (pct >= 40) return 'D';
        return 'F';
      };

      vm.openAdd = function () {
        vm.isEdit = false;
        vm.form = { studentId: '', subjectId: '', examType: 'Mid Term', marksObtained: 0, totalMarks: 100 };
        vm.showForm = true;
      };
      vm.openEdit = function (m) {
        vm.isEdit = true;
        vm.form = angular.copy(m);
        vm.showForm = true;
      };
      vm.closeForm = function () { vm.showForm = false; };

      vm.save = function (marksForm) {
        if (marksForm.$invalid) return;
        if (parseFloat(vm.form.marksObtained) > parseFloat(vm.form.totalMarks)) {
          vm.formError = 'Marks obtained cannot exceed total marks.';
          return;
        }
        vm.formError = '';
        if (vm.isEdit) {
          DataService.update('marks', vm.form.id, vm.form);
          vm.showToast('Marks updated successfully', 'success');
        } else {
          DataService.add('marks', vm.form);
          vm.showToast('Marks added successfully', 'success');
        }
        loadAll();
        vm.showForm = false;
      };

      vm.confirmDelete = function (m) { vm.deleteTarget = m; };
      vm.cancelDelete = function () { vm.deleteTarget = null; };
      vm.doDelete = function () {
        DataService.remove('marks', vm.deleteTarget.id);
        vm.deleteTarget = null;
        loadAll();
        vm.showToast('Marks record deleted', 'success');
      };

      vm.showToast = function (msg, type) {
        vm.toast = { msg: msg, type: type };
        setTimeout(function () { $scope.$apply(function () { vm.toast = null; }); }, 2500);
      };
    }
  ]);
})();