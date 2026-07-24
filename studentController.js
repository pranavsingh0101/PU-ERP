/* StudentController - Student Management (CRUD) */
(function () {
  'use strict';

  angular.module('erpApp').controller('StudentController', [
    '$scope', '$location', '$routeParams', 'DataService',
    function ($scope, $location, $routeParams, DataService) {
      var vm = this;

      vm.departments = DataService.getAll('departments');
      vm.courses = DataService.getAll('courses');
      vm.bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

      vm.filters = { search: '', department: '', course: '', semester: '', section: '' };
      vm.currentPage = 1;
      vm.pageSize = 5;
      vm.toast = null;
      vm.deleteTarget = null;

      function loadAll() {
        vm.students = DataService.getAll('students');
      }
      loadAll();

      vm.deptName = function (id) {
        var d = DataService.getById('departments', id);
        return d ? d.name : '—';
      };
      vm.courseName = function (id) {
        var c = DataService.getById('courses', id);
        return c ? c.name : '—';
      };

      vm.applyFilters = function () {
        var f = vm.filters;
        var q = (f.search || '').toLowerCase();
        vm.filtered = vm.students.filter(function (s) {
          var matchesSearch = !q ||
            s.name.toLowerCase().indexOf(q) !== -1 ||
            s.enrollmentNo.toLowerCase().indexOf(q) !== -1 ||
            s.studentId.toLowerCase().indexOf(q) !== -1 ||
            s.rollNo.toLowerCase().indexOf(q) !== -1;
          var matchesDept = !f.department || s.department === f.department;
          var matchesCourse = !f.course || s.course === f.course;
          var matchesSem = !f.semester || String(s.semester) === String(f.semester);
          var matchesSection = !f.section || s.section === f.section;
          return matchesSearch && matchesDept && matchesCourse && matchesSem && matchesSection;
        });
        vm.currentPage = 1;
      };
      vm.applyFilters();

      vm.resetFilters = function () {
        vm.filters = { search: '', department: '', course: '', semester: '', section: '' };
        vm.applyFilters();
      };

      // Pagination
      vm.totalPages = function () {
        return Math.max(1, Math.ceil((vm.filtered || []).length / vm.pageSize));
      };
      vm.pagedStudents = function () {
        var start = (vm.currentPage - 1) * vm.pageSize;
        return (vm.filtered || []).slice(start, start + vm.pageSize);
      };
      vm.goToPage = function (p) {
        if (p >= 1 && p <= vm.totalPages()) vm.currentPage = p;
      };
      vm.pageRange = function () {
        var arr = [];
        for (var i = 1; i <= vm.totalPages(); i++) arr.push(i);
        return arr;
      };

      vm.confirmDelete = function (student) {
        vm.deleteTarget = student;
      };
      vm.cancelDelete = function () {
        vm.deleteTarget = null;
      };
      vm.doDelete = function () {
        if (vm.deleteTarget) {
          DataService.remove('students', vm.deleteTarget.id);
          vm.deleteTarget = null;
          loadAll();
          vm.applyFilters();
          vm.showToast('Student deleted successfully', 'success');
        }
      };

      vm.showToast = function (msg, type) {
        vm.toast = { msg: msg, type: type };
        setTimeout(function () {
          $scope.$apply(function () { vm.toast = null; });
        }, 2500);
      };

      // ---------------- FORM (Add / Edit) ----------------
      if ($location.path().indexOf('/students/add') === 0 || $location.path().indexOf('/students/edit') === 0) {
        var editId = $routeParams.id;
        vm.isEdit = !!editId;
        vm.form = vm.isEdit ? angular.copy(DataService.getById('students', editId)) : {
          enrollmentNo: '', studentId: '', rollNo: '', name: '', department: '', course: '',
          semester: 1, section: '', bloodGroup: '', dob: '', email: '', phone: '',
          guardianName: '', guardianPhone: '', address: '', photo: ''
        };

        vm.onPhotoSelected = function (files) {
          if (!files || !files.length) return;
          if (!files[0].type || files[0].type.indexOf('image/') !== 0) {
            vm.formError = 'Please choose a valid image file.';
            return;
          }
          var reader = new FileReader();
          reader.onload = function (e) {
            $scope.$apply(function () {
              vm.form.photo = e.target.result;
              vm.formError = '';
            });
          };
          reader.readAsDataURL(files[0]);
        };

        vm.saveStudent = function (studentForm) {
          if (studentForm.$invalid) {
            vm.formError = 'Please fill all required fields correctly.';
            return;
          }
          vm.formError = '';
          if (vm.isEdit) {
            DataService.update('students', editId, vm.form);
          } else {
            DataService.add('students', vm.form);
          }
          $location.path('/students');
        };

        vm.cancelForm = function () {
          $location.path('/students');
        };
      }

      // ---------------- VIEW (Detail) ----------------
      if ($location.path().indexOf('/students/view') === 0) {
        vm.student = DataService.getById('students', $routeParams.id);
      }
    }
  ]);
})();
