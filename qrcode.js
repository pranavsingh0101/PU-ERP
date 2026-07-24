/* qrCode directive - renders a matrix code svg for the bound data string */
(function () {
  'use strict';

  angular.module('erpApp').directive('qrCode', ['QrService', '$sce', function (QrService, $sce) {
    return {
      restrict: 'E',
      scope: {
        data: '=',
        size: '@'
      },
      template: '<div class="qr-wrap" ng-bind-html="svgHtml"></div>',
      link: function (scope) {
        function render() {
          if (scope.data === undefined || scope.data === null || scope.data === '') {
            scope.svgHtml = '';
            return;
          }
          var px = scope.size ? parseInt(scope.size, 10) : 6;
          var svg = QrService.toSvg(scope.data, px);
          scope.svgHtml = $sce.trustAsHtml(svg);
        }
        scope.$watch('data', render);
        render();
      }
    };
  }]);
})();