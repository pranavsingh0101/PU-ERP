/* IdCardController - Virtual ID Card generation for students & faculty */
(function () {
  'use strict';

  angular.module('erpApp').controller('IdCardController', [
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
      vm.settings = DataService.getAll('settings')[0] || { collegeName: 'Smart College' };

      var path = $location.path();

      if (path === '/id-cards') {
        vm.students = DataService.getAll('students');
        vm.faculty = DataService.getAll('faculty');
      }

      if (path.indexOf('/id-card/student') === 0) {
        vm.student = DataService.getById('students', $routeParams.id);
        if (vm.student) {
          vm.qrData = JSON.stringify({ type: 'student', id: vm.student.id, enrollmentNo: vm.student.enrollmentNo, name: vm.student.name });
        }
      }

      if (path.indexOf('/id-card/faculty') === 0) {
        vm.faculty = DataService.getById('faculty', $routeParams.id);
        if (vm.faculty) {
          vm.qrData = JSON.stringify({ type: 'faculty', id: vm.faculty.id, facultyId: vm.faculty.facultyId, name: vm.faculty.name });
        }
      }

      vm.printCard = function () {
        window.print();
      };
    }
  ]);
})();