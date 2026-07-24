/* ReportController - Reports Module */
(function () {
  'use strict';

  angular.module('erpApp').controller('ReportController', [
    'DataService',
    function (DataService) {
      var vm = this;

      vm.departments = DataService.getAll('departments');
      vm.courses = DataService.getAll('courses');
      vm.students = DataService.getAll('students');
      vm.faculty = DataService.getAll('faculty');
      vm.marks = DataService.getAll('marks');
      vm.attendance = DataService.getAll('attendance');

      vm.reportType = 'enrollment';

      // Enrollment by department
      vm.enrollmentReport = vm.departments.map(function (d) {
        var count = vm.students.filter(function (s) { return s.department === d.id; }).length;
        return { name: d.name, code: d.code, count: count };
      });

      // Faculty distribution by department
      vm.facultyReport = vm.departments.map(function (d) {
        var count = vm.faculty.filter(function (f) { return f.department === d.id; }).length;
        return { name: d.name, code: d.code, count: count };
      });

      // Performance report per student (avg percentage)
      vm.performanceReport = vm.students.map(function (s) {
        var studentMarks = vm.marks.filter(function (m) { return m.studentId === s.id; });
        var avg = 0;
        if (studentMarks.length) {
          var totalPct = studentMarks.reduce(function (sum, m) {
            return sum + (m.marksObtained / m.totalMarks) * 100;
          }, 0);
          avg = Math.round(totalPct / studentMarks.length);
        }
        return { name: s.name, enrollmentNo: s.enrollmentNo, avgPercent: avg, examCount: studentMarks.length };
      });

      // Attendance report per student
      vm.attendanceReport = vm.students.map(function (s) {
        var recs = vm.attendance.filter(function (a) { return a.studentId === s.id; });
        var present = recs.filter(function (a) { return a.status === 'Present' || a.status === 'Late'; }).length;
        var pct = recs.length ? Math.round((present / recs.length) * 100) : 0;
        return { name: s.name, enrollmentNo: s.enrollmentNo, percent: pct, totalDays: recs.length };
      });

      vm.printReport = function () {
        window.print();
      };
    }
  ]);
})();