/* QrService - Deterministic matrix code generator for ID cards (dependency-free) */
(function () {
  'use strict';

  angular.module('erpApp').service('QrService', [function () {
    var self = this;

    // Simple deterministic hash to seed the pattern
    function hashString(str) {
      var hash = 0;
      for (var i = 0; i < str.length; i++) {
        hash = ((hash << 5) - hash) + str.charCodeAt(i);
        hash |= 0;
      }
      return hash;
    }

    // Mulberry32 PRNG - deterministic based on seed
    function mulberry32(seed) {
      return function () {
        seed |= 0;
        seed = (seed + 0x6D2B79F5) | 0;
        var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    // Generate an NxN boolean matrix representing scan-style code for given data string
    self.generateMatrix = function (data, size) {
      size = size || 21;
      var seed = hashString(String(data));
      var rand = mulberry32(seed);
      var matrix = [];
      for (var r = 0; r < size; r++) {
        var row = [];
        for (var c = 0; c < size; c++) {
          row.push(rand() > 0.5);
        }
        matrix.push(row);
      }
      // Add finder patterns (corners) like a real QR code for visual authenticity
      function drawFinder(m, top, left) {
        for (var i = 0; i < 7; i++) {
          for (var j = 0; j < 7; j++) {
            var isBorder = (i === 0 || i === 6 || j === 0 || j === 6);
            var isInner = (i >= 2 && i <= 4 && j >= 2 && j <= 4);
            m[top + i][left + j] = isBorder || isInner;
          }
        }
      }
      drawFinder(matrix, 0, 0);
      drawFinder(matrix, 0, size - 7);
      drawFinder(matrix, size - 7, 0);
      return matrix;
    };

    // Build an SVG string for the given data
    self.toSvg = function (data, pixelSize) {
      pixelSize = pixelSize || 6;
      var size = 21;
      var matrix = self.generateMatrix(data, size);
      var totalSize = size * pixelSize;
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + totalSize + ' ' + totalSize + '" width="' + totalSize + '" height="' + totalSize + '">';
      svg += '<rect width="' + totalSize + '" height="' + totalSize + '" fill="#ffffff"/>';
      for (var r = 0; r < size; r++) {
        for (var c = 0; c < size; c++) {
          if (matrix[r][c]) {
            svg += '<rect x="' + (c * pixelSize) + '" y="' + (r * pixelSize) + '" width="' + pixelSize + '" height="' + pixelSize + '" fill="#1a1a2e"/>';
          }
        }
      }
      svg += '</svg>';
      return svg;
    };

  }]);
})();