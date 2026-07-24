/* DataService - Generic LocalStorage CRUD layer for all ERP collections */
(function () {
  'use strict';

  angular.module('erpApp').service('DataService', ['$rootScope', function ($rootScope) {
    var self = this;

    var COLLECTIONS = [
      'students', 'faculty', 'departments', 'courses', 'subjects',
      'attendance', 'marks', 'assignments', 'notices', 'settings',
      'users', 'timetable'
    ];

    function nowStr() {
      var d = new Date();
      return d.toISOString();
    }

    function isSafePhotoValue(value) {
      return !value ||
        /^data:image\/(png|jpe?g|gif|webp|svg\+xml);base64,/i.test(value) ||
        /^assets\/[-a-z0-9_/]+\.(png|jpe?g|gif|webp|svg)$/i.test(value);
    }

    function cleanPhotoFields(collection, items) {
      if (collection !== 'students' && collection !== 'faculty' && collection !== 'users') {
        return items;
      }

      var changed = false;
      var cleaned = items.map(function (item) {
        if (item && item.photo && !isSafePhotoValue(item.photo)) {
          item = angular.copy(item);
          item.photo = '';
          changed = true;
        }
        return item;
      });

      if (changed) write(collection, cleaned);
      return cleaned;
    }

    function read(collection) {
      var raw = localStorage.getItem('erp_' + collection);
      return cleanPhotoFields(collection, raw ? JSON.parse(raw) : []);
    }

    function write(collection, arr) {
      localStorage.setItem('erp_' + collection, JSON.stringify(arr));
    }

    self.getAll = function (collection) {
      return read(collection);
    };

    self.getById = function (collection, id) {
      var items = read(collection);
      var found = null;
      for (var i = 0; i < items.length; i++) {
        if (String(items[i].id) === String(id)) { found = items[i]; break; }
      }
      return found;
    };

    self.add = function (collection, item) {
      var items = read(collection);
      item.id = Date.now() + '' + Math.floor(Math.random() * 1000);
      item.createdAt = nowStr();
      item.updatedAt = nowStr();
      items.push(item);
      write(collection, items);
      return item;
    };

    self.update = function (collection, id, updated) {
      var items = read(collection);
      for (var i = 0; i < items.length; i++) {
        if (String(items[i].id) === String(id)) {
          updated.id = items[i].id;
          updated.createdAt = items[i].createdAt;
          updated.updatedAt = nowStr();
          items[i] = updated;
          write(collection, items);
          return updated;
        }
      }
      return null;
    };

    self.remove = function (collection, id) {
      var items = read(collection);
      var filtered = items.filter(function (it) { return String(it.id) !== String(id); });
      write(collection, filtered);
      return true;
    };

    self.removeAll = function (collection) {
      write(collection, []);
    };

    self.count = function (collection) {
      return read(collection).length;
    };

    // ---------------- SEED DATA ----------------
    self.initSeedData = function () {
      // Departments
      if (read('departments').length === 0) {
        write('departments', [
          { id: 'd1', name: 'Computer Science & Engineering', code: 'CSE', hod: 'Dr. Anil Sharma', establishedYear: 2001, createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'd2', name: 'Electronics & Communication', code: 'ECE', hod: 'Dr. Priya Menon', establishedYear: 2003, createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'd3', name: 'Mechanical Engineering', code: 'ME', hod: 'Dr. Ramesh Iyer', establishedYear: 1998, createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'd4', name: 'Business Administration', code: 'MBA', hod: 'Dr. Kavita Rao', establishedYear: 2010, createdAt: nowStr(), updatedAt: nowStr() }
        ]);
      }

      // Courses
      if (read('courses').length === 0) {
        write('courses', [
          { id: 'c1', name: 'B.Tech Computer Science', code: 'BTECH-CSE', department: 'd1', durationYears: 4, totalSemesters: 8, createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'c2', name: 'B.Tech Electronics', code: 'BTECH-ECE', department: 'd2', durationYears: 4, totalSemesters: 8, createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'c3', name: 'B.Tech Mechanical', code: 'BTECH-ME', department: 'd3', durationYears: 4, totalSemesters: 8, createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'c4', name: 'Master of Business Administration', code: 'MBA', department: 'd4', durationYears: 2, totalSemesters: 4, createdAt: nowStr(), updatedAt: nowStr() }
        ]);
      }

      // Subjects
      if (read('subjects').length === 0) {
        write('subjects', [
          { id: 's1', name: 'Data Structures', code: 'CS201', course: 'c1', semester: 3, credits: 4, facultyId: 'f1', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 's2', name: 'Database Management Systems', code: 'CS301', course: 'c1', semester: 5, credits: 4, facultyId: 'f1', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 's3', name: 'Digital Electronics', code: 'EC201', course: 'c2', semester: 3, credits: 3, facultyId: 'f2', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 's4', name: 'Thermodynamics', code: 'ME201', course: 'c3', semester: 3, credits: 4, facultyId: 'f3', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 's5', name: 'Operating Systems', code: 'CS302', course: 'c1', semester: 5, credits: 4, facultyId: 'f1', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 's6', name: 'Marketing Management', code: 'MBA101', course: 'c4', semester: 1, credits: 3, facultyId: 'f4', createdAt: nowStr(), updatedAt: nowStr() }
        ]);
      }

      // Faculty
      if (read('faculty').length === 0) {
        write('faculty', [
          { id: 'f1', facultyId: 'FAC-1001', name: 'Dr. Anil Sharma', department: 'd1', designation: 'Professor & HOD', email: 'anil.sharma@college.edu', phone: '9876543210', photo: '', qualification: 'Ph.D Computer Science', joiningDate: '2010-06-15', gender: 'Male', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'f2', facultyId: 'FAC-1002', name: 'Dr. Priya Menon', department: 'd2', designation: 'Professor & HOD', email: 'priya.menon@college.edu', phone: '9876543211', photo: '', qualification: 'Ph.D Electronics', joiningDate: '2012-07-01', gender: 'Female', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'f3', facultyId: 'FAC-1003', name: 'Dr. Ramesh Iyer', department: 'd3', designation: 'Associate Professor', email: 'ramesh.iyer@college.edu', phone: '9876543212', photo: '', qualification: 'Ph.D Mechanical', joiningDate: '2011-01-10', gender: 'Male', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'f4', facultyId: 'FAC-1004', name: 'Dr. Kavita Rao', department: 'd4', designation: 'Professor & HOD', email: 'kavita.rao@college.edu', phone: '9876543213', photo: '', qualification: 'Ph.D Management', joiningDate: '2014-08-20', gender: 'Female', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'f5', facultyId: 'FAC-1005', name: 'Prof. Suresh Nair', department: 'd1', designation: 'Assistant Professor', email: 'suresh.nair@college.edu', phone: '9876543214', photo: '', qualification: 'M.Tech CSE', joiningDate: '2018-03-05', gender: 'Male', createdAt: nowStr(), updatedAt: nowStr() }
        ]);
      }

      // Students
      if (read('students').length === 0) {
        write('students', [
          { id: 'st1', enrollmentNo: 'ENR2022001', studentId: 'STU-0001', rollNo: '01', name: 'Rahul Verma', department: 'd1', course: 'c1', semester: 5, section: 'A', bloodGroup: 'B+', dob: '2004-05-12', email: 'rahul.verma@student.edu', phone: '9998887771', guardianName: 'Suresh Verma', guardianPhone: '9998887772', address: 'Ahmedabad, Gujarat', photo: '', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'st2', enrollmentNo: 'ENR2022002', studentId: 'STU-0002', rollNo: '02', name: 'Sneha Patel', department: 'd1', course: 'c1', semester: 5, section: 'A', bloodGroup: 'O+', dob: '2004-08-22', email: 'sneha.patel@student.edu', phone: '9998887773', guardianName: 'Mahesh Patel', guardianPhone: '9998887774', address: 'Surat, Gujarat', photo: '', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'st3', enrollmentNo: 'ENR2022003', studentId: 'STU-0003', rollNo: '03', name: 'Arjun Singh', department: 'd2', course: 'c2', semester: 3, section: 'B', bloodGroup: 'A+', dob: '2005-01-15', email: 'arjun.singh@student.edu', phone: '9998887775', guardianName: 'Vikram Singh', guardianPhone: '9998887776', address: 'Vadodara, Gujarat', photo: '', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'st4', enrollmentNo: 'ENR2022004', studentId: 'STU-0004', rollNo: '04', name: 'Priyanka Joshi', department: 'd3', course: 'c3', semester: 3, section: 'A', bloodGroup: 'AB+', dob: '2004-11-30', email: 'priyanka.joshi@student.edu', phone: '9998887777', guardianName: 'Ravi Joshi', guardianPhone: '9998887778', address: 'Rajkot, Gujarat', photo: '', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'st5', enrollmentNo: 'ENR2022005', studentId: 'STU-0005', rollNo: '05', name: 'Karan Mehta', department: 'd1', course: 'c1', semester: 5, section: 'B', bloodGroup: 'B-', dob: '2004-03-18', email: 'karan.mehta@student.edu', phone: '9998887779', guardianName: 'Ashok Mehta', guardianPhone: '9998887780', address: 'Ahmedabad, Gujarat', photo: '', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'st6', enrollmentNo: 'ENR2022006', studentId: 'STU-0006', rollNo: '06', name: 'Divya Nair', department: 'd4', course: 'c4', semester: 1, section: 'A', bloodGroup: 'O-', dob: '2003-09-09', email: 'divya.nair@student.edu', phone: '9998887781', guardianName: 'Ratan Nair', guardianPhone: '9998887782', address: 'Gandhinagar, Gujarat', photo: '', createdAt: nowStr(), updatedAt: nowStr() }
        ]);
      }

      // Attendance
      if (read('attendance').length === 0) {
        write('attendance', [
          { id: 'a1', studentId: 'st1', subjectId: 's1', date: '2026-07-20', status: 'Present', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'a2', studentId: 'st2', subjectId: 's1', date: '2026-07-20', status: 'Present', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'a3', studentId: 'st5', subjectId: 's1', date: '2026-07-20', status: 'Absent', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'a4', studentId: 'st1', subjectId: 's2', date: '2026-07-21', status: 'Present', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'a5', studentId: 'st2', subjectId: 's2', date: '2026-07-21', status: 'Late', createdAt: nowStr(), updatedAt: nowStr() }
        ]);
      }

      // Marks
      if (read('marks').length === 0) {
        write('marks', [
          { id: 'm1', studentId: 'st1', subjectId: 's1', examType: 'Mid Term', marksObtained: 42, totalMarks: 50, createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'm2', studentId: 'st2', subjectId: 's1', examType: 'Mid Term', marksObtained: 47, totalMarks: 50, createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'm3', studentId: 'st1', subjectId: 's2', examType: 'Mid Term', marksObtained: 38, totalMarks: 50, createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'm4', studentId: 'st5', subjectId: 's1', examType: 'Final', marksObtained: 78, totalMarks: 100, createdAt: nowStr(), updatedAt: nowStr() }
        ]);
      }

      // Assignments
      if (read('assignments').length === 0) {
        write('assignments', [
          { id: 'as1', title: 'Binary Search Tree Implementation', subjectId: 's1', description: 'Implement BST with insert, delete, traversal operations in any language.', dueDate: '2026-08-05', maxMarks: 20, createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'as2', title: 'ER Diagram Design', subjectId: 's2', description: 'Design an ER diagram for a Library Management System.', dueDate: '2026-08-10', maxMarks: 15, createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'as3', title: 'Logic Gate Circuit', subjectId: 's3', description: 'Design a 4-bit adder circuit using logic gates.', dueDate: '2026-08-08', maxMarks: 20, createdAt: nowStr(), updatedAt: nowStr() }
        ]);
      }

      // Notices
      if (read('notices').length === 0) {
        write('notices', [
          { id: 'n1', title: 'Mid Semester Examination Schedule Released', message: 'The mid semester exam schedule has been published on the notice board. Please check your respective department pages.', category: 'Exam', date: '2026-07-22', postedBy: 'Admin', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'n2', title: 'Annual Tech Fest - TechnoVerse 2026', message: 'Registrations are now open for the annual technical festival. Last date to register is 5th August 2026.', category: 'Event', date: '2026-07-21', postedBy: 'Admin', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'n3', title: 'Library Timings Extended', message: 'Library will now remain open till 8 PM on all weekdays for exam preparation.', category: 'General', date: '2026-07-19', postedBy: 'Admin', createdAt: nowStr(), updatedAt: nowStr() }
        ]);
      }

      // Timetable
      if (read('timetable').length === 0) {
        write('timetable', [
          { id: 't1', course: 'c1', semester: 5, section: 'A', day: 'Monday', slot: '09:00 - 10:00', subjectId: 's1', room: 'CS-101', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 't2', course: 'c1', semester: 5, section: 'A', day: 'Monday', slot: '10:00 - 11:00', subjectId: 's2', room: 'CS-102', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 't3', course: 'c1', semester: 5, section: 'A', day: 'Tuesday', slot: '09:00 - 10:00', subjectId: 's5', room: 'CS-101', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 't4', course: 'c2', semester: 3, section: 'B', day: 'Monday', slot: '09:00 - 10:00', subjectId: 's3', room: 'EC-201', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 't5', course: 'c3', semester: 3, section: 'A', day: 'Monday', slot: '11:00 - 12:00', subjectId: 's4', room: 'ME-105', createdAt: nowStr(), updatedAt: nowStr() }
        ]);
      }

      // Settings
      if (read('settings').length === 0) {
        write('settings', [
          { id: 'set1', collegeName: 'Smart College of Engineering & Management', address: 'Ahmedabad, Gujarat, India', email: 'info@smartcollege.edu', phone: '079-12345678', academicYear: '2026-2027', darkMode: false, createdAt: nowStr(), updatedAt: nowStr() }
        ]);
      }

      // Users (login credentials)
      if (read('users').length === 0) {
        write('users', [
          { id: 'u1', username: 'admin', password: 'admin123', role: 'admin', name: 'System Administrator', refId: null, photo: '', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'u2', username: 'anil.sharma', password: 'faculty123', role: 'faculty', name: 'Dr. Anil Sharma', refId: 'f1', photo: '', createdAt: nowStr(), updatedAt: nowStr() },
          { id: 'u3', username: 'rahul.verma', password: 'student123', role: 'student', name: 'Rahul Verma', refId: 'st1', photo: '', createdAt: nowStr(), updatedAt: nowStr() }
        ]);
      }
    };

    self.COLLECTIONS = COLLECTIONS;

  }]);
})();
