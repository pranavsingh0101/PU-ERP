/* DashboardController */
(function () {
  'use strict';

  angular.module('erpApp').controller('DashboardController', [
    'DataService', 'AuthService',
    function (DataService, AuthService) {
      var vm = this;

      vm.user = AuthService.getCurrentUser();

      vm.stats = {
        students: DataService.count('students'),
        faculty: DataService.count('faculty'),
        departments: DataService.count('departments'),
        courses: DataService.count('courses')
      };

      // Build simple bar chart: students per department
      vm.deptChart = [];
      (function buildChart() {
        var depts = DataService.getAll('departments');
        var students = DataService.getAll('students');
        var max = 1;
        var data = depts.map(function (d) {
          var count = students.filter(function (s) { return s.department === d.id; }).length;
          if (count > max) max = count;
          return { label: d.code, count: count };
        });
        vm.deptChart = data.map(function (d) {
          return { label: d.label, count: d.count, pct: Math.round((d.count / max) * 100) };
        });
      })();

      // Recent activities - combine recent records across collections
      vm.recentActivities = (function () {
        var all = [];
        DataService.getAll('students').forEach(function (s) {
          all.push({ text: 'New student registered: ' + s.name, date: s.createdAt });
        });
        DataService.getAll('assignments').forEach(function (a) {
          all.push({ text: 'Assignment posted: ' + a.title, date: a.createdAt });
        });
        DataService.getAll('notices').forEach(function (n) {
          all.push({ text: 'Notice published: ' + n.title, date: n.createdAt });
        });
        all.sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
        return all.slice(0, 8);
      })();

      vm.notices = DataService.getAll('notices').sort(function (a, b) {
        return new Date(b.date) - new Date(a.date);
      }).slice(0, 4);
    }
  ]);
})();