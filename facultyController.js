/* FacultyController - Faculty Management (CRUD) */
(function () {
  'use strict';

  angular.module('erpApp').controller('FacultyController', [
    '$scope', '$location', '$routeParams', 'DataService',
    function ($scope, $location, $routeParams, DataService) {
      var vm = this;

      vm.departments = DataService.getAll('departments');
      vm.designations = ['Professor & HOD', 'Professor', 'Associate Professor', 'Assistant Professor', 'Lecturer'];

      vm.filters = { search: '', department: '', designation: '' };
      vm.currentPage = 1;
      vm.pageSize = 5;
      vm.deleteTarget = null;
      vm.toast = null;

      function loadAll() { vm.facultyList = DataService.getAll('faculty'); }
      loadAll();

      vm.deptName = function (id) {
        var d = DataService.getById('departments', id);
        return d ? d.name : '—';
      };

      vm.applyFilters = function () {
        var f = vm.filters;
        var q = (f.search || '').toLowerCase();
        vm.filtered = vm.facultyList.filter(function (x) {
          var matchesSearch = !q ||
            x.name.toLowerCase().indexOf(q) !== -1 ||
            x.facultyId.toLowerCase().indexOf(q) !== -1 ||
            x.email.toLowerCase().indexOf(q) !== -1;
          var matchesDept = !f.department || x.department === f.department;
          var matchesDesig = !f.designation || x.designation === f.designation;
          return matchesSearch && matchesDept && matchesDesig;
        });
        vm.currentPage = 1;
      };
      vm.applyFilters();

      vm.resetFilters = function () {
        vm.filters = { search: '', department: '', designation: '' };
        vm.applyFilters();
      };

      vm.totalPages = function () {
        return Math.max(1, Math.ceil((vm.filtered || []).length / vm.pageSize));
      };
      vm.pagedFaculty = function () {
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

      vm.confirmDelete = function (fac) { vm.deleteTarget = fac; };
      vm.cancelDelete = function () { vm.deleteTarget = null; };
      vm.doDelete = function () {
        if (vm.deleteTarget) {
          DataService.remove('faculty', vm.deleteTarget.id);
          vm.deleteTarget = null;
          loadAll();
          vm.applyFilters();
          vm.showToast('Faculty record deleted', 'success');
        }
      };

      vm.showToast = function (msg, type) {
        vm.toast = { msg: msg, type: type };
        setTimeout(function () { $scope.$apply(function () { vm.toast = null; }); }, 2500);
      };

      // FORM
      if ($location.path().indexOf('/faculty/add') === 0 || $location.path().indexOf('/faculty/edit') === 0) {
        var editId = $routeParams.id;
        vm.isEdit = !!editId;
        vm.form = vm.isEdit ? angular.copy(DataService.getById('faculty', editId)) : {
          facultyId: '', name: '', department: '', designation: '', email: '', phone: '',
          qualification: '', joiningDate: '', gender: '', photo: ''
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

        vm.saveFaculty = function (facultyForm) {
          if (facultyForm.$invalid) {
            vm.formError = 'Please fill all required fields correctly.';
            return;
          }
          vm.formError = '';
          if (vm.isEdit) {
            DataService.update('faculty', editId, vm.form);
          } else {
            DataService.add('faculty', vm.form);
          }
          $location.path('/faculty');
        };

        vm.cancelForm = function () { $location.path('/faculty'); };
      }

      // VIEW
      if ($location.path().indexOf('/faculty/view') === 0) {
        vm.faculty = DataService.getById('faculty', $routeParams.id);
        vm.subjectsTaught = vm.faculty ? DataService.getAll('subjects').filter(function (s) {
          return s.facultyId === vm.faculty.id;
        }) : [];
      }
    }
  ]);
})();
