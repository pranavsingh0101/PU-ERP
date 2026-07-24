/* AttendanceController - Attendance Management */
(function () {
  'use strict';

  angular.module('erpApp').controller('AttendanceController', [
    '$scope', 'DataService',
    function ($scope, DataService) {
      var vm = this;

      vm.subjects = DataService.getAll('subjects');
      vm.students = DataService.getAll('students');
      vm.statuses = ['Present', 'Absent', 'Late'];
      vm.toast = null;

      vm.markForm = {
        subjectId: vm.subjects.length ? vm.subjects[0].id : '',
        date: new Date().toISOString().substring(0, 10)
      };

      vm.filters = { subjectId: '', studentId: '', date: '', status: '' };

      function loadAll() { vm.records = DataService.getAll('attendance'); }
      loadAll();

      vm.studentName = function (id) {
        var s = DataService.getById('students', id);
        return s ? s.name : '—';
      };
      vm.subjectName = function (id) {
        var s = DataService.getById('subjects', id);
        return s ? s.name : '—';
      };

      // Build a roster of students for the selected subject's course to mark attendance
      vm.roster = [];
      vm.buildRoster = function () {
        var subj = DataService.getById('subjects', vm.markForm.subjectId);
        if (!subj) { vm.roster = []; return; }
        var courseStudents = vm.students.filter(function (s) { return s.course === subj.course; });
        vm.roster = courseStudents.map(function (s) {
          var existing = vm.records.find ? vm.records.find(function (r) {
            return r.studentId === s.id && r.subjectId === subj.id && r.date === vm.markForm.date;
          }) : null;
          return { studentId: s.id, name: s.name, rollNo: s.rollNo, status: existing ? existing.status : 'Present' };
        });
      };
      vm.buildRoster();

      vm.saveAttendance = function () {
        var subjId = vm.markForm.subjectId;
        var date = vm.markForm.date;
        vm.roster.forEach(function (r) {
          var existing = vm.records.find(function (rec) {
            return rec.studentId === r.studentId && rec.subjectId === subjId && rec.date === date;
          });
          var payload = { studentId: r.studentId, subjectId: subjId, date: date, status: r.status };
          if (existing) {
            DataService.update('attendance', existing.id, payload);
          } else {
            DataService.add('attendance', payload);
          }
        });
        loadAll();
        vm.showToast('Attendance saved successfully', 'success');
      };

      vm.filteredRecords = function () {
        var f = vm.filters;
        return vm.records.filter(function (r) {
          var mSub = !f.subjectId || r.subjectId === f.subjectId;
          var mStu = !f.studentId || r.studentId === f.studentId;
          var mDate = !f.date || r.date === f.date;
          var mStatus = !f.status || r.status === f.status;
          return mSub && mStu && mDate && mStatus;
        }).sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
      };

      vm.attendancePercent = function (studentId) {
        var recs = vm.records.filter(function (r) { return r.studentId === studentId; });
        if (recs.length === 0) return 0;
        var present = recs.filter(function (r) { return r.status === 'Present' || r.status === 'Late'; }).length;
        return Math.round((present / recs.length) * 100);
      };

      vm.showToast = function (msg, type) {
        vm.toast = { msg: msg, type: type };
        setTimeout(function () { $scope.$apply(function () { vm.toast = null; }); }, 2500);
      };
    }
  ]);
})();