/* ProfileController - Student & Faculty Profile pages */
(function () {
  'use strict';

  angular.module('erpApp').controller('ProfileController', [
    '$location', '$routeParams', 'DataService',
    function ($location, $routeParams, DataService) {
      var vm = this;

      vm.deptName = function (id) {
        var d = DataService.getById('departments', id);
        return d ? d.name : '—';
      };
      vm.courseName = function (id) {
        var c = DataService.getById('courses', id);
        return c ? c.name : '—';
      };

      if ($location.path().indexOf('/profile/student') === 0) {
        vm.student = DataService.getById('students', $routeParams.id);
        if (vm.student) {
          vm.marks = DataService.getAll('marks').filter(function (m) { return m.studentId === vm.student.id; });
          vm.attendance = DataService.getAll('attendance').filter(function (a) { return a.studentId === vm.student.id; });
          var present = vm.attendance.filter(function (a) { return a.status === 'Present' || a.status === 'Late'; }).length;
          vm.attendancePercent = vm.attendance.length ? Math.round((present / vm.attendance.length) * 100) : 0;
          vm.subjectName = function (id) {
            var s = DataService.getById('subjects', id);
            return s ? s.name : '—';
          };
        }
      }

      if ($location.path().indexOf('/profile/faculty') === 0) {
        vm.faculty = DataService.getById('faculty', $routeParams.id);
        if (vm.faculty) {
          vm.subjectsTaught = DataService.getAll('subjects').filter(function (s) { return s.facultyId === vm.faculty.id; });
        }
      }
    }
  ]);
})();