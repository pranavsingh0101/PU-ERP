/* AuthService - Handles login, logout, session and role-based access */
(function () {
  'use strict';

  angular.module('erpApp').service('AuthService', ['DataService', function (DataService) {
    var self = this;
    var SESSION_KEY = 'erp_current_session';

    self.login = function (username, password) {
      var users = DataService.getAll('users');
      var match = null;
      for (var i = 0; i < users.length; i++) {
        if (users[i].username === username && users[i].password === password) {
          match = users[i];
          break;
        }
      }
      if (match) {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(match));
        return match;
      }
      return null;
    };

    self.logout = function () {
      sessionStorage.removeItem(SESSION_KEY);
    };

    self.isLoggedIn = function () {
      return sessionStorage.getItem(SESSION_KEY) !== null;
    };

    self.getCurrentUser = function () {
      var raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    };

    self.hasRole = function (roles) {
      var user = self.getCurrentUser();
      if (!user) return false;
      return roles.indexOf(user.role) !== -1;
    };

  }]);
})();