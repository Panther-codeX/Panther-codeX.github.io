var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/can-promise.js
var require_can_promise = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/can-promise.js"(exports, module) {
    module.exports = function() {
      return typeof Promise === "function" && Promise.prototype && Promise.prototype.then;
    };
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/utils.js
var require_utils = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/utils.js"(exports) {
    var toSJISFunction;
    var CODEWORDS_COUNT = [
      0,
      // Not used
      26,
      44,
      70,
      100,
      134,
      172,
      196,
      242,
      292,
      346,
      404,
      466,
      532,
      581,
      655,
      733,
      815,
      901,
      991,
      1085,
      1156,
      1258,
      1364,
      1474,
      1588,
      1706,
      1828,
      1921,
      2051,
      2185,
      2323,
      2465,
      2611,
      2761,
      2876,
      3034,
      3196,
      3362,
      3532,
      3706
    ];
    exports.getSymbolSize = function getSymbolSize(version) {
      if (!version) throw new Error('"version" cannot be null or undefined');
      if (version < 1 || version > 40) throw new Error('"version" should be in range from 1 to 40');
      return version * 4 + 17;
    };
    exports.getSymbolTotalCodewords = function getSymbolTotalCodewords(version) {
      return CODEWORDS_COUNT[version];
    };
    exports.getBCHDigit = function(data) {
      let digit = 0;
      while (data !== 0) {
        digit++;
        data >>>= 1;
      }
      return digit;
    };
    exports.setToSJISFunction = function setToSJISFunction(f) {
      if (typeof f !== "function") {
        throw new Error('"toSJISFunc" is not a valid function.');
      }
      toSJISFunction = f;
    };
    exports.isKanjiModeEnabled = function() {
      return typeof toSJISFunction !== "undefined";
    };
    exports.toSJIS = function toSJIS(kanji) {
      return toSJISFunction(kanji);
    };
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/error-correction-level.js
var require_error_correction_level = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/error-correction-level.js"(exports) {
    exports.L = { bit: 1 };
    exports.M = { bit: 0 };
    exports.Q = { bit: 3 };
    exports.H = { bit: 2 };
    function fromString(string) {
      if (typeof string !== "string") {
        throw new Error("Param is not a string");
      }
      const lcStr = string.toLowerCase();
      switch (lcStr) {
        case "l":
        case "low":
          return exports.L;
        case "m":
        case "medium":
          return exports.M;
        case "q":
        case "quartile":
          return exports.Q;
        case "h":
        case "high":
          return exports.H;
        default:
          throw new Error("Unknown EC Level: " + string);
      }
    }
    exports.isValid = function isValid(level) {
      return level && typeof level.bit !== "undefined" && level.bit >= 0 && level.bit < 4;
    };
    exports.from = function from(value, defaultValue) {
      if (exports.isValid(value)) {
        return value;
      }
      try {
        return fromString(value);
      } catch (e) {
        return defaultValue;
      }
    };
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/bit-buffer.js
var require_bit_buffer = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/bit-buffer.js"(exports, module) {
    function BitBuffer() {
      this.buffer = [];
      this.length = 0;
    }
    BitBuffer.prototype = {
      get: function(index) {
        const bufIndex = Math.floor(index / 8);
        return (this.buffer[bufIndex] >>> 7 - index % 8 & 1) === 1;
      },
      put: function(num, length) {
        for (let i = 0; i < length; i++) {
          this.putBit((num >>> length - i - 1 & 1) === 1);
        }
      },
      getLengthInBits: function() {
        return this.length;
      },
      putBit: function(bit) {
        const bufIndex = Math.floor(this.length / 8);
        if (this.buffer.length <= bufIndex) {
          this.buffer.push(0);
        }
        if (bit) {
          this.buffer[bufIndex] |= 128 >>> this.length % 8;
        }
        this.length++;
      }
    };
    module.exports = BitBuffer;
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/bit-matrix.js
var require_bit_matrix = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/bit-matrix.js"(exports, module) {
    function BitMatrix(size) {
      if (!size || size < 1) {
        throw new Error("BitMatrix size must be defined and greater than 0");
      }
      this.size = size;
      this.data = new Uint8Array(size * size);
      this.reservedBit = new Uint8Array(size * size);
    }
    BitMatrix.prototype.set = function(row, col, value, reserved) {
      const index = row * this.size + col;
      this.data[index] = value;
      if (reserved) this.reservedBit[index] = true;
    };
    BitMatrix.prototype.get = function(row, col) {
      return this.data[row * this.size + col];
    };
    BitMatrix.prototype.xor = function(row, col, value) {
      this.data[row * this.size + col] ^= value;
    };
    BitMatrix.prototype.isReserved = function(row, col) {
      return this.reservedBit[row * this.size + col];
    };
    module.exports = BitMatrix;
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/alignment-pattern.js
var require_alignment_pattern = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/alignment-pattern.js"(exports) {
    var getSymbolSize = require_utils().getSymbolSize;
    exports.getRowColCoords = function getRowColCoords(version) {
      if (version === 1) return [];
      const posCount = Math.floor(version / 7) + 2;
      const size = getSymbolSize(version);
      const intervals = size === 145 ? 26 : Math.ceil((size - 13) / (2 * posCount - 2)) * 2;
      const positions = [size - 7];
      for (let i = 1; i < posCount - 1; i++) {
        positions[i] = positions[i - 1] - intervals;
      }
      positions.push(6);
      return positions.reverse();
    };
    exports.getPositions = function getPositions(version) {
      const coords = [];
      const pos = exports.getRowColCoords(version);
      const posLength = pos.length;
      for (let i = 0; i < posLength; i++) {
        for (let j = 0; j < posLength; j++) {
          if (i === 0 && j === 0 || // top-left
          i === 0 && j === posLength - 1 || // bottom-left
          i === posLength - 1 && j === 0) {
            continue;
          }
          coords.push([pos[i], pos[j]]);
        }
      }
      return coords;
    };
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/finder-pattern.js
var require_finder_pattern = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/finder-pattern.js"(exports) {
    var getSymbolSize = require_utils().getSymbolSize;
    var FINDER_PATTERN_SIZE = 7;
    exports.getPositions = function getPositions(version) {
      const size = getSymbolSize(version);
      return [
        // top-left
        [0, 0],
        // top-right
        [size - FINDER_PATTERN_SIZE, 0],
        // bottom-left
        [0, size - FINDER_PATTERN_SIZE]
      ];
    };
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/mask-pattern.js
var require_mask_pattern = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/mask-pattern.js"(exports) {
    exports.Patterns = {
      PATTERN000: 0,
      PATTERN001: 1,
      PATTERN010: 2,
      PATTERN011: 3,
      PATTERN100: 4,
      PATTERN101: 5,
      PATTERN110: 6,
      PATTERN111: 7
    };
    var PenaltyScores = {
      N1: 3,
      N2: 3,
      N3: 40,
      N4: 10
    };
    exports.isValid = function isValid(mask) {
      return mask != null && mask !== "" && !isNaN(mask) && mask >= 0 && mask <= 7;
    };
    exports.from = function from(value) {
      return exports.isValid(value) ? parseInt(value, 10) : void 0;
    };
    exports.getPenaltyN1 = function getPenaltyN1(data) {
      const size = data.size;
      let points = 0;
      let sameCountCol = 0;
      let sameCountRow = 0;
      let lastCol = null;
      let lastRow = null;
      for (let row = 0; row < size; row++) {
        sameCountCol = sameCountRow = 0;
        lastCol = lastRow = null;
        for (let col = 0; col < size; col++) {
          let module2 = data.get(row, col);
          if (module2 === lastCol) {
            sameCountCol++;
          } else {
            if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
            lastCol = module2;
            sameCountCol = 1;
          }
          module2 = data.get(col, row);
          if (module2 === lastRow) {
            sameCountRow++;
          } else {
            if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
            lastRow = module2;
            sameCountRow = 1;
          }
        }
        if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
        if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
      }
      return points;
    };
    exports.getPenaltyN2 = function getPenaltyN2(data) {
      const size = data.size;
      let points = 0;
      for (let row = 0; row < size - 1; row++) {
        for (let col = 0; col < size - 1; col++) {
          const last = data.get(row, col) + data.get(row, col + 1) + data.get(row + 1, col) + data.get(row + 1, col + 1);
          if (last === 4 || last === 0) points++;
        }
      }
      return points * PenaltyScores.N2;
    };
    exports.getPenaltyN3 = function getPenaltyN3(data) {
      const size = data.size;
      let points = 0;
      let bitsCol = 0;
      let bitsRow = 0;
      for (let row = 0; row < size; row++) {
        bitsCol = bitsRow = 0;
        for (let col = 0; col < size; col++) {
          bitsCol = bitsCol << 1 & 2047 | data.get(row, col);
          if (col >= 10 && (bitsCol === 1488 || bitsCol === 93)) points++;
          bitsRow = bitsRow << 1 & 2047 | data.get(col, row);
          if (col >= 10 && (bitsRow === 1488 || bitsRow === 93)) points++;
        }
      }
      return points * PenaltyScores.N3;
    };
    exports.getPenaltyN4 = function getPenaltyN4(data) {
      let darkCount = 0;
      const modulesCount = data.data.length;
      for (let i = 0; i < modulesCount; i++) darkCount += data.data[i];
      const k = Math.abs(Math.ceil(darkCount * 100 / modulesCount / 5) - 10);
      return k * PenaltyScores.N4;
    };
    function getMaskAt(maskPattern, i, j) {
      switch (maskPattern) {
        case exports.Patterns.PATTERN000:
          return (i + j) % 2 === 0;
        case exports.Patterns.PATTERN001:
          return i % 2 === 0;
        case exports.Patterns.PATTERN010:
          return j % 3 === 0;
        case exports.Patterns.PATTERN011:
          return (i + j) % 3 === 0;
        case exports.Patterns.PATTERN100:
          return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0;
        case exports.Patterns.PATTERN101:
          return i * j % 2 + i * j % 3 === 0;
        case exports.Patterns.PATTERN110:
          return (i * j % 2 + i * j % 3) % 2 === 0;
        case exports.Patterns.PATTERN111:
          return (i * j % 3 + (i + j) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + maskPattern);
      }
    }
    exports.applyMask = function applyMask(pattern, data) {
      const size = data.size;
      for (let col = 0; col < size; col++) {
        for (let row = 0; row < size; row++) {
          if (data.isReserved(row, col)) continue;
          data.xor(row, col, getMaskAt(pattern, row, col));
        }
      }
    };
    exports.getBestMask = function getBestMask(data, setupFormatFunc) {
      const numPatterns = Object.keys(exports.Patterns).length;
      let bestPattern = 0;
      let lowerPenalty = Infinity;
      for (let p = 0; p < numPatterns; p++) {
        setupFormatFunc(p);
        exports.applyMask(p, data);
        const penalty = exports.getPenaltyN1(data) + exports.getPenaltyN2(data) + exports.getPenaltyN3(data) + exports.getPenaltyN4(data);
        exports.applyMask(p, data);
        if (penalty < lowerPenalty) {
          lowerPenalty = penalty;
          bestPattern = p;
        }
      }
      return bestPattern;
    };
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/error-correction-code.js
var require_error_correction_code = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/error-correction-code.js"(exports) {
    var ECLevel = require_error_correction_level();
    var EC_BLOCKS_TABLE = [
      // L  M  Q  H
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2,
      1,
      2,
      2,
      4,
      1,
      2,
      4,
      4,
      2,
      4,
      4,
      4,
      2,
      4,
      6,
      5,
      2,
      4,
      6,
      6,
      2,
      5,
      8,
      8,
      4,
      5,
      8,
      8,
      4,
      5,
      8,
      11,
      4,
      8,
      10,
      11,
      4,
      9,
      12,
      16,
      4,
      9,
      16,
      16,
      6,
      10,
      12,
      18,
      6,
      10,
      17,
      16,
      6,
      11,
      16,
      19,
      6,
      13,
      18,
      21,
      7,
      14,
      21,
      25,
      8,
      16,
      20,
      25,
      8,
      17,
      23,
      25,
      9,
      17,
      23,
      34,
      9,
      18,
      25,
      30,
      10,
      20,
      27,
      32,
      12,
      21,
      29,
      35,
      12,
      23,
      34,
      37,
      12,
      25,
      34,
      40,
      13,
      26,
      35,
      42,
      14,
      28,
      38,
      45,
      15,
      29,
      40,
      48,
      16,
      31,
      43,
      51,
      17,
      33,
      45,
      54,
      18,
      35,
      48,
      57,
      19,
      37,
      51,
      60,
      19,
      38,
      53,
      63,
      20,
      40,
      56,
      66,
      21,
      43,
      59,
      70,
      22,
      45,
      62,
      74,
      24,
      47,
      65,
      77,
      25,
      49,
      68,
      81
    ];
    var EC_CODEWORDS_TABLE = [
      // L  M  Q  H
      7,
      10,
      13,
      17,
      10,
      16,
      22,
      28,
      15,
      26,
      36,
      44,
      20,
      36,
      52,
      64,
      26,
      48,
      72,
      88,
      36,
      64,
      96,
      112,
      40,
      72,
      108,
      130,
      48,
      88,
      132,
      156,
      60,
      110,
      160,
      192,
      72,
      130,
      192,
      224,
      80,
      150,
      224,
      264,
      96,
      176,
      260,
      308,
      104,
      198,
      288,
      352,
      120,
      216,
      320,
      384,
      132,
      240,
      360,
      432,
      144,
      280,
      408,
      480,
      168,
      308,
      448,
      532,
      180,
      338,
      504,
      588,
      196,
      364,
      546,
      650,
      224,
      416,
      600,
      700,
      224,
      442,
      644,
      750,
      252,
      476,
      690,
      816,
      270,
      504,
      750,
      900,
      300,
      560,
      810,
      960,
      312,
      588,
      870,
      1050,
      336,
      644,
      952,
      1110,
      360,
      700,
      1020,
      1200,
      390,
      728,
      1050,
      1260,
      420,
      784,
      1140,
      1350,
      450,
      812,
      1200,
      1440,
      480,
      868,
      1290,
      1530,
      510,
      924,
      1350,
      1620,
      540,
      980,
      1440,
      1710,
      570,
      1036,
      1530,
      1800,
      570,
      1064,
      1590,
      1890,
      600,
      1120,
      1680,
      1980,
      630,
      1204,
      1770,
      2100,
      660,
      1260,
      1860,
      2220,
      720,
      1316,
      1950,
      2310,
      750,
      1372,
      2040,
      2430
    ];
    exports.getBlocksCount = function getBlocksCount(version, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case ECLevel.L:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 0];
        case ECLevel.M:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 1];
        case ECLevel.Q:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 2];
        case ECLevel.H:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
    exports.getTotalCodewordsCount = function getTotalCodewordsCount(version, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case ECLevel.L:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 0];
        case ECLevel.M:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 1];
        case ECLevel.Q:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 2];
        case ECLevel.H:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/galois-field.js
var require_galois_field = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/galois-field.js"(exports) {
    var EXP_TABLE = new Uint8Array(512);
    var LOG_TABLE = new Uint8Array(256);
    (function initTables() {
      let x = 1;
      for (let i = 0; i < 255; i++) {
        EXP_TABLE[i] = x;
        LOG_TABLE[x] = i;
        x <<= 1;
        if (x & 256) {
          x ^= 285;
        }
      }
      for (let i = 255; i < 512; i++) {
        EXP_TABLE[i] = EXP_TABLE[i - 255];
      }
    })();
    exports.log = function log(n) {
      if (n < 1) throw new Error("log(" + n + ")");
      return LOG_TABLE[n];
    };
    exports.exp = function exp(n) {
      return EXP_TABLE[n];
    };
    exports.mul = function mul(x, y) {
      if (x === 0 || y === 0) return 0;
      return EXP_TABLE[LOG_TABLE[x] + LOG_TABLE[y]];
    };
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/polynomial.js
var require_polynomial = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/polynomial.js"(exports) {
    var GF = require_galois_field();
    exports.mul = function mul(p1, p2) {
      const coeff = new Uint8Array(p1.length + p2.length - 1);
      for (let i = 0; i < p1.length; i++) {
        for (let j = 0; j < p2.length; j++) {
          coeff[i + j] ^= GF.mul(p1[i], p2[j]);
        }
      }
      return coeff;
    };
    exports.mod = function mod(divident, divisor) {
      let result = new Uint8Array(divident);
      while (result.length - divisor.length >= 0) {
        const coeff = result[0];
        for (let i = 0; i < divisor.length; i++) {
          result[i] ^= GF.mul(divisor[i], coeff);
        }
        let offset = 0;
        while (offset < result.length && result[offset] === 0) offset++;
        result = result.slice(offset);
      }
      return result;
    };
    exports.generateECPolynomial = function generateECPolynomial(degree) {
      let poly = new Uint8Array([1]);
      for (let i = 0; i < degree; i++) {
        poly = exports.mul(poly, new Uint8Array([1, GF.exp(i)]));
      }
      return poly;
    };
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/reed-solomon-encoder.js
var require_reed_solomon_encoder = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/reed-solomon-encoder.js"(exports, module) {
    var Polynomial = require_polynomial();
    function ReedSolomonEncoder(degree) {
      this.genPoly = void 0;
      this.degree = degree;
      if (this.degree) this.initialize(this.degree);
    }
    ReedSolomonEncoder.prototype.initialize = function initialize(degree) {
      this.degree = degree;
      this.genPoly = Polynomial.generateECPolynomial(this.degree);
    };
    ReedSolomonEncoder.prototype.encode = function encode(data) {
      if (!this.genPoly) {
        throw new Error("Encoder not initialized");
      }
      const paddedData = new Uint8Array(data.length + this.degree);
      paddedData.set(data);
      const remainder = Polynomial.mod(paddedData, this.genPoly);
      const start = this.degree - remainder.length;
      if (start > 0) {
        const buff = new Uint8Array(this.degree);
        buff.set(remainder, start);
        return buff;
      }
      return remainder;
    };
    module.exports = ReedSolomonEncoder;
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/version-check.js
var require_version_check = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/version-check.js"(exports) {
    exports.isValid = function isValid(version) {
      return !isNaN(version) && version >= 1 && version <= 40;
    };
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/regex.js
var require_regex = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/regex.js"(exports) {
    var numeric = "[0-9]+";
    var alphanumeric = "[A-Z $%*+\\-./:]+";
    var kanji = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
    kanji = kanji.replace(/u/g, "\\u");
    var byte = "(?:(?![A-Z0-9 $%*+\\-./:]|" + kanji + ")(?:.|[\r\n]))+";
    exports.KANJI = new RegExp(kanji, "g");
    exports.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
    exports.BYTE = new RegExp(byte, "g");
    exports.NUMERIC = new RegExp(numeric, "g");
    exports.ALPHANUMERIC = new RegExp(alphanumeric, "g");
    var TEST_KANJI = new RegExp("^" + kanji + "$");
    var TEST_NUMERIC = new RegExp("^" + numeric + "$");
    var TEST_ALPHANUMERIC = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
    exports.testKanji = function testKanji(str) {
      return TEST_KANJI.test(str);
    };
    exports.testNumeric = function testNumeric(str) {
      return TEST_NUMERIC.test(str);
    };
    exports.testAlphanumeric = function testAlphanumeric(str) {
      return TEST_ALPHANUMERIC.test(str);
    };
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/mode.js
var require_mode = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/mode.js"(exports) {
    var VersionCheck = require_version_check();
    var Regex = require_regex();
    exports.NUMERIC = {
      id: "Numeric",
      bit: 1 << 0,
      ccBits: [10, 12, 14]
    };
    exports.ALPHANUMERIC = {
      id: "Alphanumeric",
      bit: 1 << 1,
      ccBits: [9, 11, 13]
    };
    exports.BYTE = {
      id: "Byte",
      bit: 1 << 2,
      ccBits: [8, 16, 16]
    };
    exports.KANJI = {
      id: "Kanji",
      bit: 1 << 3,
      ccBits: [8, 10, 12]
    };
    exports.MIXED = {
      bit: -1
    };
    exports.getCharCountIndicator = function getCharCountIndicator(mode, version) {
      if (!mode.ccBits) throw new Error("Invalid mode: " + mode);
      if (!VersionCheck.isValid(version)) {
        throw new Error("Invalid version: " + version);
      }
      if (version >= 1 && version < 10) return mode.ccBits[0];
      else if (version < 27) return mode.ccBits[1];
      return mode.ccBits[2];
    };
    exports.getBestModeForData = function getBestModeForData(dataStr) {
      if (Regex.testNumeric(dataStr)) return exports.NUMERIC;
      else if (Regex.testAlphanumeric(dataStr)) return exports.ALPHANUMERIC;
      else if (Regex.testKanji(dataStr)) return exports.KANJI;
      else return exports.BYTE;
    };
    exports.toString = function toString(mode) {
      if (mode && mode.id) return mode.id;
      throw new Error("Invalid mode");
    };
    exports.isValid = function isValid(mode) {
      return mode && mode.bit && mode.ccBits;
    };
    function fromString(string) {
      if (typeof string !== "string") {
        throw new Error("Param is not a string");
      }
      const lcStr = string.toLowerCase();
      switch (lcStr) {
        case "numeric":
          return exports.NUMERIC;
        case "alphanumeric":
          return exports.ALPHANUMERIC;
        case "kanji":
          return exports.KANJI;
        case "byte":
          return exports.BYTE;
        default:
          throw new Error("Unknown mode: " + string);
      }
    }
    exports.from = function from(value, defaultValue) {
      if (exports.isValid(value)) {
        return value;
      }
      try {
        return fromString(value);
      } catch (e) {
        return defaultValue;
      }
    };
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/version.js
var require_version = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/version.js"(exports) {
    var Utils = require_utils();
    var ECCode = require_error_correction_code();
    var ECLevel = require_error_correction_level();
    var Mode = require_mode();
    var VersionCheck = require_version_check();
    var G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
    var G18_BCH = Utils.getBCHDigit(G18);
    function getBestVersionForDataLength(mode, length, errorCorrectionLevel) {
      for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
        if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, mode)) {
          return currentVersion;
        }
      }
      return void 0;
    }
    function getReservedBitsCount(mode, version) {
      return Mode.getCharCountIndicator(mode, version) + 4;
    }
    function getTotalBitsFromDataArray(segments, version) {
      let totalBits = 0;
      segments.forEach(function(data) {
        const reservedBits = getReservedBitsCount(data.mode, version);
        totalBits += reservedBits + data.getBitsLength();
      });
      return totalBits;
    }
    function getBestVersionForMixedData(segments, errorCorrectionLevel) {
      for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
        const length = getTotalBitsFromDataArray(segments, currentVersion);
        if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, Mode.MIXED)) {
          return currentVersion;
        }
      }
      return void 0;
    }
    exports.from = function from(value, defaultValue) {
      if (VersionCheck.isValid(value)) {
        return parseInt(value, 10);
      }
      return defaultValue;
    };
    exports.getCapacity = function getCapacity(version, errorCorrectionLevel, mode) {
      if (!VersionCheck.isValid(version)) {
        throw new Error("Invalid QR Code version");
      }
      if (typeof mode === "undefined") mode = Mode.BYTE;
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
      if (mode === Mode.MIXED) return dataTotalCodewordsBits;
      const usableBits = dataTotalCodewordsBits - getReservedBitsCount(mode, version);
      switch (mode) {
        case Mode.NUMERIC:
          return Math.floor(usableBits / 10 * 3);
        case Mode.ALPHANUMERIC:
          return Math.floor(usableBits / 11 * 2);
        case Mode.KANJI:
          return Math.floor(usableBits / 13);
        case Mode.BYTE:
        default:
          return Math.floor(usableBits / 8);
      }
    };
    exports.getBestVersionForData = function getBestVersionForData(data, errorCorrectionLevel) {
      let seg;
      const ecl = ECLevel.from(errorCorrectionLevel, ECLevel.M);
      if (Array.isArray(data)) {
        if (data.length > 1) {
          return getBestVersionForMixedData(data, ecl);
        }
        if (data.length === 0) {
          return 1;
        }
        seg = data[0];
      } else {
        seg = data;
      }
      return getBestVersionForDataLength(seg.mode, seg.getLength(), ecl);
    };
    exports.getEncodedBits = function getEncodedBits(version) {
      if (!VersionCheck.isValid(version) || version < 7) {
        throw new Error("Invalid QR Code version");
      }
      let d = version << 12;
      while (Utils.getBCHDigit(d) - G18_BCH >= 0) {
        d ^= G18 << Utils.getBCHDigit(d) - G18_BCH;
      }
      return version << 12 | d;
    };
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/format-info.js
var require_format_info = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/format-info.js"(exports) {
    var Utils = require_utils();
    var G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
    var G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
    var G15_BCH = Utils.getBCHDigit(G15);
    exports.getEncodedBits = function getEncodedBits(errorCorrectionLevel, mask) {
      const data = errorCorrectionLevel.bit << 3 | mask;
      let d = data << 10;
      while (Utils.getBCHDigit(d) - G15_BCH >= 0) {
        d ^= G15 << Utils.getBCHDigit(d) - G15_BCH;
      }
      return (data << 10 | d) ^ G15_MASK;
    };
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/numeric-data.js
var require_numeric_data = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/numeric-data.js"(exports, module) {
    var Mode = require_mode();
    function NumericData(data) {
      this.mode = Mode.NUMERIC;
      this.data = data.toString();
    }
    NumericData.getBitsLength = function getBitsLength(length) {
      return 10 * Math.floor(length / 3) + (length % 3 ? length % 3 * 3 + 1 : 0);
    };
    NumericData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    NumericData.prototype.getBitsLength = function getBitsLength() {
      return NumericData.getBitsLength(this.data.length);
    };
    NumericData.prototype.write = function write(bitBuffer) {
      let i, group, value;
      for (i = 0; i + 3 <= this.data.length; i += 3) {
        group = this.data.substr(i, 3);
        value = parseInt(group, 10);
        bitBuffer.put(value, 10);
      }
      const remainingNum = this.data.length - i;
      if (remainingNum > 0) {
        group = this.data.substr(i);
        value = parseInt(group, 10);
        bitBuffer.put(value, remainingNum * 3 + 1);
      }
    };
    module.exports = NumericData;
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/alphanumeric-data.js
var require_alphanumeric_data = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/alphanumeric-data.js"(exports, module) {
    var Mode = require_mode();
    var ALPHA_NUM_CHARS = [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
      "I",
      "J",
      "K",
      "L",
      "M",
      "N",
      "O",
      "P",
      "Q",
      "R",
      "S",
      "T",
      "U",
      "V",
      "W",
      "X",
      "Y",
      "Z",
      " ",
      "$",
      "%",
      "*",
      "+",
      "-",
      ".",
      "/",
      ":"
    ];
    function AlphanumericData(data) {
      this.mode = Mode.ALPHANUMERIC;
      this.data = data;
    }
    AlphanumericData.getBitsLength = function getBitsLength(length) {
      return 11 * Math.floor(length / 2) + 6 * (length % 2);
    };
    AlphanumericData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    AlphanumericData.prototype.getBitsLength = function getBitsLength() {
      return AlphanumericData.getBitsLength(this.data.length);
    };
    AlphanumericData.prototype.write = function write(bitBuffer) {
      let i;
      for (i = 0; i + 2 <= this.data.length; i += 2) {
        let value = ALPHA_NUM_CHARS.indexOf(this.data[i]) * 45;
        value += ALPHA_NUM_CHARS.indexOf(this.data[i + 1]);
        bitBuffer.put(value, 11);
      }
      if (this.data.length % 2) {
        bitBuffer.put(ALPHA_NUM_CHARS.indexOf(this.data[i]), 6);
      }
    };
    module.exports = AlphanumericData;
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/byte-data.js
var require_byte_data = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/byte-data.js"(exports, module) {
    var Mode = require_mode();
    function ByteData(data) {
      this.mode = Mode.BYTE;
      if (typeof data === "string") {
        this.data = new TextEncoder().encode(data);
      } else {
        this.data = new Uint8Array(data);
      }
    }
    ByteData.getBitsLength = function getBitsLength(length) {
      return length * 8;
    };
    ByteData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    ByteData.prototype.getBitsLength = function getBitsLength() {
      return ByteData.getBitsLength(this.data.length);
    };
    ByteData.prototype.write = function(bitBuffer) {
      for (let i = 0, l = this.data.length; i < l; i++) {
        bitBuffer.put(this.data[i], 8);
      }
    };
    module.exports = ByteData;
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/kanji-data.js
var require_kanji_data = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/kanji-data.js"(exports, module) {
    var Mode = require_mode();
    var Utils = require_utils();
    function KanjiData(data) {
      this.mode = Mode.KANJI;
      this.data = data;
    }
    KanjiData.getBitsLength = function getBitsLength(length) {
      return length * 13;
    };
    KanjiData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    KanjiData.prototype.getBitsLength = function getBitsLength() {
      return KanjiData.getBitsLength(this.data.length);
    };
    KanjiData.prototype.write = function(bitBuffer) {
      let i;
      for (i = 0; i < this.data.length; i++) {
        let value = Utils.toSJIS(this.data[i]);
        if (value >= 33088 && value <= 40956) {
          value -= 33088;
        } else if (value >= 57408 && value <= 60351) {
          value -= 49472;
        } else {
          throw new Error(
            "Invalid SJIS character: " + this.data[i] + "\nMake sure your charset is UTF-8"
          );
        }
        value = (value >>> 8 & 255) * 192 + (value & 255);
        bitBuffer.put(value, 13);
      }
    };
    module.exports = KanjiData;
  }
});

// node_modules/.pnpm/dijkstrajs@1.0.3/node_modules/dijkstrajs/dijkstra.js
var require_dijkstra = __commonJS({
  "node_modules/.pnpm/dijkstrajs@1.0.3/node_modules/dijkstrajs/dijkstra.js"(exports, module) {
    "use strict";
    var dijkstra = {
      single_source_shortest_paths: function(graph, s, d) {
        var predecessors = {};
        var costs = {};
        costs[s] = 0;
        var open = dijkstra.PriorityQueue.make();
        open.push(s, 0);
        var closest, u, v, cost_of_s_to_u, adjacent_nodes, cost_of_e, cost_of_s_to_u_plus_cost_of_e, cost_of_s_to_v, first_visit;
        while (!open.empty()) {
          closest = open.pop();
          u = closest.value;
          cost_of_s_to_u = closest.cost;
          adjacent_nodes = graph[u] || {};
          for (v in adjacent_nodes) {
            if (adjacent_nodes.hasOwnProperty(v)) {
              cost_of_e = adjacent_nodes[v];
              cost_of_s_to_u_plus_cost_of_e = cost_of_s_to_u + cost_of_e;
              cost_of_s_to_v = costs[v];
              first_visit = typeof costs[v] === "undefined";
              if (first_visit || cost_of_s_to_v > cost_of_s_to_u_plus_cost_of_e) {
                costs[v] = cost_of_s_to_u_plus_cost_of_e;
                open.push(v, cost_of_s_to_u_plus_cost_of_e);
                predecessors[v] = u;
              }
            }
          }
        }
        if (typeof d !== "undefined" && typeof costs[d] === "undefined") {
          var msg = ["Could not find a path from ", s, " to ", d, "."].join("");
          throw new Error(msg);
        }
        return predecessors;
      },
      extract_shortest_path_from_predecessor_list: function(predecessors, d) {
        var nodes = [];
        var u = d;
        var predecessor;
        while (u) {
          nodes.push(u);
          predecessor = predecessors[u];
          u = predecessors[u];
        }
        nodes.reverse();
        return nodes;
      },
      find_path: function(graph, s, d) {
        var predecessors = dijkstra.single_source_shortest_paths(graph, s, d);
        return dijkstra.extract_shortest_path_from_predecessor_list(
          predecessors,
          d
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(opts) {
          var T = dijkstra.PriorityQueue, t = {}, key;
          opts = opts || {};
          for (key in T) {
            if (T.hasOwnProperty(key)) {
              t[key] = T[key];
            }
          }
          t.queue = [];
          t.sorter = opts.sorter || T.default_sorter;
          return t;
        },
        default_sorter: function(a, b) {
          return a.cost - b.cost;
        },
        /**
         * Add a new item to the queue and ensure the highest priority element
         * is at the front of the queue.
         */
        push: function(value, cost) {
          var item = { value, cost };
          this.queue.push(item);
          this.queue.sort(this.sorter);
        },
        /**
         * Return the highest priority element in the queue.
         */
        pop: function() {
          return this.queue.shift();
        },
        empty: function() {
          return this.queue.length === 0;
        }
      }
    };
    if (typeof module !== "undefined") {
      module.exports = dijkstra;
    }
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/segments.js
var require_segments = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/segments.js"(exports) {
    var Mode = require_mode();
    var NumericData = require_numeric_data();
    var AlphanumericData = require_alphanumeric_data();
    var ByteData = require_byte_data();
    var KanjiData = require_kanji_data();
    var Regex = require_regex();
    var Utils = require_utils();
    var dijkstra = require_dijkstra();
    function getStringByteLength(str) {
      return unescape(encodeURIComponent(str)).length;
    }
    function getSegments(regex, mode, str) {
      const segments = [];
      let result;
      while ((result = regex.exec(str)) !== null) {
        segments.push({
          data: result[0],
          index: result.index,
          mode,
          length: result[0].length
        });
      }
      return segments;
    }
    function getSegmentsFromString(dataStr) {
      const numSegs = getSegments(Regex.NUMERIC, Mode.NUMERIC, dataStr);
      const alphaNumSegs = getSegments(Regex.ALPHANUMERIC, Mode.ALPHANUMERIC, dataStr);
      let byteSegs;
      let kanjiSegs;
      if (Utils.isKanjiModeEnabled()) {
        byteSegs = getSegments(Regex.BYTE, Mode.BYTE, dataStr);
        kanjiSegs = getSegments(Regex.KANJI, Mode.KANJI, dataStr);
      } else {
        byteSegs = getSegments(Regex.BYTE_KANJI, Mode.BYTE, dataStr);
        kanjiSegs = [];
      }
      const segs = numSegs.concat(alphaNumSegs, byteSegs, kanjiSegs);
      return segs.sort(function(s1, s2) {
        return s1.index - s2.index;
      }).map(function(obj) {
        return {
          data: obj.data,
          mode: obj.mode,
          length: obj.length
        };
      });
    }
    function getSegmentBitsLength(length, mode) {
      switch (mode) {
        case Mode.NUMERIC:
          return NumericData.getBitsLength(length);
        case Mode.ALPHANUMERIC:
          return AlphanumericData.getBitsLength(length);
        case Mode.KANJI:
          return KanjiData.getBitsLength(length);
        case Mode.BYTE:
          return ByteData.getBitsLength(length);
      }
    }
    function mergeSegments(segs) {
      return segs.reduce(function(acc, curr) {
        const prevSeg = acc.length - 1 >= 0 ? acc[acc.length - 1] : null;
        if (prevSeg && prevSeg.mode === curr.mode) {
          acc[acc.length - 1].data += curr.data;
          return acc;
        }
        acc.push(curr);
        return acc;
      }, []);
    }
    function buildNodes(segs) {
      const nodes = [];
      for (let i = 0; i < segs.length; i++) {
        const seg = segs[i];
        switch (seg.mode) {
          case Mode.NUMERIC:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.ALPHANUMERIC, length: seg.length },
              { data: seg.data, mode: Mode.BYTE, length: seg.length }
            ]);
            break;
          case Mode.ALPHANUMERIC:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.BYTE, length: seg.length }
            ]);
            break;
          case Mode.KANJI:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
            ]);
            break;
          case Mode.BYTE:
            nodes.push([
              { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
            ]);
        }
      }
      return nodes;
    }
    function buildGraph(nodes, version) {
      const table = {};
      const graph = { start: {} };
      let prevNodeIds = ["start"];
      for (let i = 0; i < nodes.length; i++) {
        const nodeGroup = nodes[i];
        const currentNodeIds = [];
        for (let j = 0; j < nodeGroup.length; j++) {
          const node = nodeGroup[j];
          const key = "" + i + j;
          currentNodeIds.push(key);
          table[key] = { node, lastCount: 0 };
          graph[key] = {};
          for (let n = 0; n < prevNodeIds.length; n++) {
            const prevNodeId = prevNodeIds[n];
            if (table[prevNodeId] && table[prevNodeId].node.mode === node.mode) {
              graph[prevNodeId][key] = getSegmentBitsLength(table[prevNodeId].lastCount + node.length, node.mode) - getSegmentBitsLength(table[prevNodeId].lastCount, node.mode);
              table[prevNodeId].lastCount += node.length;
            } else {
              if (table[prevNodeId]) table[prevNodeId].lastCount = node.length;
              graph[prevNodeId][key] = getSegmentBitsLength(node.length, node.mode) + 4 + Mode.getCharCountIndicator(node.mode, version);
            }
          }
        }
        prevNodeIds = currentNodeIds;
      }
      for (let n = 0; n < prevNodeIds.length; n++) {
        graph[prevNodeIds[n]].end = 0;
      }
      return { map: graph, table };
    }
    function buildSingleSegment(data, modesHint) {
      let mode;
      const bestMode = Mode.getBestModeForData(data);
      mode = Mode.from(modesHint, bestMode);
      if (mode !== Mode.BYTE && mode.bit < bestMode.bit) {
        throw new Error('"' + data + '" cannot be encoded with mode ' + Mode.toString(mode) + ".\n Suggested mode is: " + Mode.toString(bestMode));
      }
      if (mode === Mode.KANJI && !Utils.isKanjiModeEnabled()) {
        mode = Mode.BYTE;
      }
      switch (mode) {
        case Mode.NUMERIC:
          return new NumericData(data);
        case Mode.ALPHANUMERIC:
          return new AlphanumericData(data);
        case Mode.KANJI:
          return new KanjiData(data);
        case Mode.BYTE:
          return new ByteData(data);
      }
    }
    exports.fromArray = function fromArray(array) {
      return array.reduce(function(acc, seg) {
        if (typeof seg === "string") {
          acc.push(buildSingleSegment(seg, null));
        } else if (seg.data) {
          acc.push(buildSingleSegment(seg.data, seg.mode));
        }
        return acc;
      }, []);
    };
    exports.fromString = function fromString(data, version) {
      const segs = getSegmentsFromString(data, Utils.isKanjiModeEnabled());
      const nodes = buildNodes(segs);
      const graph = buildGraph(nodes, version);
      const path = dijkstra.find_path(graph.map, "start", "end");
      const optimizedSegs = [];
      for (let i = 1; i < path.length - 1; i++) {
        optimizedSegs.push(graph.table[path[i]].node);
      }
      return exports.fromArray(mergeSegments(optimizedSegs));
    };
    exports.rawSplit = function rawSplit(data) {
      return exports.fromArray(
        getSegmentsFromString(data, Utils.isKanjiModeEnabled())
      );
    };
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/qrcode.js
var require_qrcode = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/core/qrcode.js"(exports) {
    var Utils = require_utils();
    var ECLevel = require_error_correction_level();
    var BitBuffer = require_bit_buffer();
    var BitMatrix = require_bit_matrix();
    var AlignmentPattern = require_alignment_pattern();
    var FinderPattern = require_finder_pattern();
    var MaskPattern = require_mask_pattern();
    var ECCode = require_error_correction_code();
    var ReedSolomonEncoder = require_reed_solomon_encoder();
    var Version = require_version();
    var FormatInfo = require_format_info();
    var Mode = require_mode();
    var Segments = require_segments();
    function setupFinderPattern(matrix, version) {
      const size = matrix.size;
      const pos = FinderPattern.getPositions(version);
      for (let i = 0; i < pos.length; i++) {
        const row = pos[i][0];
        const col = pos[i][1];
        for (let r = -1; r <= 7; r++) {
          if (row + r <= -1 || size <= row + r) continue;
          for (let c = -1; c <= 7; c++) {
            if (col + c <= -1 || size <= col + c) continue;
            if (r >= 0 && r <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (r === 0 || r === 6) || r >= 2 && r <= 4 && c >= 2 && c <= 4) {
              matrix.set(row + r, col + c, true, true);
            } else {
              matrix.set(row + r, col + c, false, true);
            }
          }
        }
      }
    }
    function setupTimingPattern(matrix) {
      const size = matrix.size;
      for (let r = 8; r < size - 8; r++) {
        const value = r % 2 === 0;
        matrix.set(r, 6, value, true);
        matrix.set(6, r, value, true);
      }
    }
    function setupAlignmentPattern(matrix, version) {
      const pos = AlignmentPattern.getPositions(version);
      for (let i = 0; i < pos.length; i++) {
        const row = pos[i][0];
        const col = pos[i][1];
        for (let r = -2; r <= 2; r++) {
          for (let c = -2; c <= 2; c++) {
            if (r === -2 || r === 2 || c === -2 || c === 2 || r === 0 && c === 0) {
              matrix.set(row + r, col + c, true, true);
            } else {
              matrix.set(row + r, col + c, false, true);
            }
          }
        }
      }
    }
    function setupVersionInfo(matrix, version) {
      const size = matrix.size;
      const bits = Version.getEncodedBits(version);
      let row, col, mod;
      for (let i = 0; i < 18; i++) {
        row = Math.floor(i / 3);
        col = i % 3 + size - 8 - 3;
        mod = (bits >> i & 1) === 1;
        matrix.set(row, col, mod, true);
        matrix.set(col, row, mod, true);
      }
    }
    function setupFormatInfo(matrix, errorCorrectionLevel, maskPattern) {
      const size = matrix.size;
      const bits = FormatInfo.getEncodedBits(errorCorrectionLevel, maskPattern);
      let i, mod;
      for (i = 0; i < 15; i++) {
        mod = (bits >> i & 1) === 1;
        if (i < 6) {
          matrix.set(i, 8, mod, true);
        } else if (i < 8) {
          matrix.set(i + 1, 8, mod, true);
        } else {
          matrix.set(size - 15 + i, 8, mod, true);
        }
        if (i < 8) {
          matrix.set(8, size - i - 1, mod, true);
        } else if (i < 9) {
          matrix.set(8, 15 - i - 1 + 1, mod, true);
        } else {
          matrix.set(8, 15 - i - 1, mod, true);
        }
      }
      matrix.set(size - 8, 8, 1, true);
    }
    function setupData(matrix, data) {
      const size = matrix.size;
      let inc = -1;
      let row = size - 1;
      let bitIndex = 7;
      let byteIndex = 0;
      for (let col = size - 1; col > 0; col -= 2) {
        if (col === 6) col--;
        while (true) {
          for (let c = 0; c < 2; c++) {
            if (!matrix.isReserved(row, col - c)) {
              let dark = false;
              if (byteIndex < data.length) {
                dark = (data[byteIndex] >>> bitIndex & 1) === 1;
              }
              matrix.set(row, col - c, dark);
              bitIndex--;
              if (bitIndex === -1) {
                byteIndex++;
                bitIndex = 7;
              }
            }
          }
          row += inc;
          if (row < 0 || size <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    }
    function createData(version, errorCorrectionLevel, segments) {
      const buffer = new BitBuffer();
      segments.forEach(function(data) {
        buffer.put(data.mode.bit, 4);
        buffer.put(data.getLength(), Mode.getCharCountIndicator(data.mode, version));
        data.write(buffer);
      });
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
      if (buffer.getLengthInBits() + 4 <= dataTotalCodewordsBits) {
        buffer.put(0, 4);
      }
      while (buffer.getLengthInBits() % 8 !== 0) {
        buffer.putBit(0);
      }
      const remainingByte = (dataTotalCodewordsBits - buffer.getLengthInBits()) / 8;
      for (let i = 0; i < remainingByte; i++) {
        buffer.put(i % 2 ? 17 : 236, 8);
      }
      return createCodewords(buffer, version, errorCorrectionLevel);
    }
    function createCodewords(bitBuffer, version, errorCorrectionLevel) {
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewords = totalCodewords - ecTotalCodewords;
      const ecTotalBlocks = ECCode.getBlocksCount(version, errorCorrectionLevel);
      const blocksInGroup2 = totalCodewords % ecTotalBlocks;
      const blocksInGroup1 = ecTotalBlocks - blocksInGroup2;
      const totalCodewordsInGroup1 = Math.floor(totalCodewords / ecTotalBlocks);
      const dataCodewordsInGroup1 = Math.floor(dataTotalCodewords / ecTotalBlocks);
      const dataCodewordsInGroup2 = dataCodewordsInGroup1 + 1;
      const ecCount = totalCodewordsInGroup1 - dataCodewordsInGroup1;
      const rs = new ReedSolomonEncoder(ecCount);
      let offset = 0;
      const dcData = new Array(ecTotalBlocks);
      const ecData = new Array(ecTotalBlocks);
      let maxDataSize = 0;
      const buffer = new Uint8Array(bitBuffer.buffer);
      for (let b = 0; b < ecTotalBlocks; b++) {
        const dataSize = b < blocksInGroup1 ? dataCodewordsInGroup1 : dataCodewordsInGroup2;
        dcData[b] = buffer.slice(offset, offset + dataSize);
        ecData[b] = rs.encode(dcData[b]);
        offset += dataSize;
        maxDataSize = Math.max(maxDataSize, dataSize);
      }
      const data = new Uint8Array(totalCodewords);
      let index = 0;
      let i, r;
      for (i = 0; i < maxDataSize; i++) {
        for (r = 0; r < ecTotalBlocks; r++) {
          if (i < dcData[r].length) {
            data[index++] = dcData[r][i];
          }
        }
      }
      for (i = 0; i < ecCount; i++) {
        for (r = 0; r < ecTotalBlocks; r++) {
          data[index++] = ecData[r][i];
        }
      }
      return data;
    }
    function createSymbol(data, version, errorCorrectionLevel, maskPattern) {
      let segments;
      if (Array.isArray(data)) {
        segments = Segments.fromArray(data);
      } else if (typeof data === "string") {
        let estimatedVersion = version;
        if (!estimatedVersion) {
          const rawSegments = Segments.rawSplit(data);
          estimatedVersion = Version.getBestVersionForData(rawSegments, errorCorrectionLevel);
        }
        segments = Segments.fromString(data, estimatedVersion || 40);
      } else {
        throw new Error("Invalid data");
      }
      const bestVersion = Version.getBestVersionForData(segments, errorCorrectionLevel);
      if (!bestVersion) {
        throw new Error("The amount of data is too big to be stored in a QR Code");
      }
      if (!version) {
        version = bestVersion;
      } else if (version < bestVersion) {
        throw new Error(
          "\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " + bestVersion + ".\n"
        );
      }
      const dataBits = createData(version, errorCorrectionLevel, segments);
      const moduleCount = Utils.getSymbolSize(version);
      const modules = new BitMatrix(moduleCount);
      setupFinderPattern(modules, version);
      setupTimingPattern(modules);
      setupAlignmentPattern(modules, version);
      setupFormatInfo(modules, errorCorrectionLevel, 0);
      if (version >= 7) {
        setupVersionInfo(modules, version);
      }
      setupData(modules, dataBits);
      if (isNaN(maskPattern)) {
        maskPattern = MaskPattern.getBestMask(
          modules,
          setupFormatInfo.bind(null, modules, errorCorrectionLevel)
        );
      }
      MaskPattern.applyMask(maskPattern, modules);
      setupFormatInfo(modules, errorCorrectionLevel, maskPattern);
      return {
        modules,
        version,
        errorCorrectionLevel,
        maskPattern,
        segments
      };
    }
    exports.create = function create(data, options) {
      if (typeof data === "undefined" || data === "") {
        throw new Error("No input text");
      }
      let errorCorrectionLevel = ECLevel.M;
      let version;
      let mask;
      if (typeof options !== "undefined") {
        errorCorrectionLevel = ECLevel.from(options.errorCorrectionLevel, ECLevel.M);
        version = Version.from(options.version);
        mask = MaskPattern.from(options.maskPattern);
        if (options.toSJISFunc) {
          Utils.setToSJISFunction(options.toSJISFunc);
        }
      }
      return createSymbol(data, version, errorCorrectionLevel, mask);
    };
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/renderer/utils.js
var require_utils2 = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/renderer/utils.js"(exports) {
    function hex2rgba(hex2) {
      if (typeof hex2 === "number") {
        hex2 = hex2.toString();
      }
      if (typeof hex2 !== "string") {
        throw new Error("Color should be defined as hex string");
      }
      let hexCode = hex2.slice().replace("#", "").split("");
      if (hexCode.length < 3 || hexCode.length === 5 || hexCode.length > 8) {
        throw new Error("Invalid hex color: " + hex2);
      }
      if (hexCode.length === 3 || hexCode.length === 4) {
        hexCode = Array.prototype.concat.apply([], hexCode.map(function(c) {
          return [c, c];
        }));
      }
      if (hexCode.length === 6) hexCode.push("F", "F");
      const hexValue = parseInt(hexCode.join(""), 16);
      return {
        r: hexValue >> 24 & 255,
        g: hexValue >> 16 & 255,
        b: hexValue >> 8 & 255,
        a: hexValue & 255,
        hex: "#" + hexCode.slice(0, 6).join("")
      };
    }
    exports.getOptions = function getOptions(options) {
      if (!options) options = {};
      if (!options.color) options.color = {};
      const margin = typeof options.margin === "undefined" || options.margin === null || options.margin < 0 ? 4 : options.margin;
      const width = options.width && options.width >= 21 ? options.width : void 0;
      const scale = options.scale || 4;
      return {
        width,
        scale: width ? 4 : scale,
        margin,
        color: {
          dark: hex2rgba(options.color.dark || "#000000ff"),
          light: hex2rgba(options.color.light || "#ffffffff")
        },
        type: options.type,
        rendererOpts: options.rendererOpts || {}
      };
    };
    exports.getScale = function getScale(qrSize, opts) {
      return opts.width && opts.width >= qrSize + opts.margin * 2 ? opts.width / (qrSize + opts.margin * 2) : opts.scale;
    };
    exports.getImageWidth = function getImageWidth(qrSize, opts) {
      const scale = exports.getScale(qrSize, opts);
      return Math.floor((qrSize + opts.margin * 2) * scale);
    };
    exports.qrToImageData = function qrToImageData(imgData, qr, opts) {
      const size = qr.modules.size;
      const data = qr.modules.data;
      const scale = exports.getScale(size, opts);
      const symbolSize = Math.floor((size + opts.margin * 2) * scale);
      const scaledMargin = opts.margin * scale;
      const palette = [opts.color.light, opts.color.dark];
      for (let i = 0; i < symbolSize; i++) {
        for (let j = 0; j < symbolSize; j++) {
          let posDst = (i * symbolSize + j) * 4;
          let pxColor = opts.color.light;
          if (i >= scaledMargin && j >= scaledMargin && i < symbolSize - scaledMargin && j < symbolSize - scaledMargin) {
            const iSrc = Math.floor((i - scaledMargin) / scale);
            const jSrc = Math.floor((j - scaledMargin) / scale);
            pxColor = palette[data[iSrc * size + jSrc] ? 1 : 0];
          }
          imgData[posDst++] = pxColor.r;
          imgData[posDst++] = pxColor.g;
          imgData[posDst++] = pxColor.b;
          imgData[posDst] = pxColor.a;
        }
      }
    };
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/renderer/canvas.js
var require_canvas = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/renderer/canvas.js"(exports) {
    var Utils = require_utils2();
    function clearCanvas(ctx, canvas, size) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!canvas.style) canvas.style = {};
      canvas.height = size;
      canvas.width = size;
      canvas.style.height = size + "px";
      canvas.style.width = size + "px";
    }
    function getCanvasElement() {
      try {
        return document.createElement("canvas");
      } catch (e) {
        throw new Error("You need to specify a canvas element");
      }
    }
    exports.render = function render(qrData, canvas, options) {
      let opts = options;
      let canvasEl = canvas;
      if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
        opts = canvas;
        canvas = void 0;
      }
      if (!canvas) {
        canvasEl = getCanvasElement();
      }
      opts = Utils.getOptions(opts);
      const size = Utils.getImageWidth(qrData.modules.size, opts);
      const ctx = canvasEl.getContext("2d");
      const image = ctx.createImageData(size, size);
      Utils.qrToImageData(image.data, qrData, opts);
      clearCanvas(ctx, canvasEl, size);
      ctx.putImageData(image, 0, 0);
      return canvasEl;
    };
    exports.renderToDataURL = function renderToDataURL(qrData, canvas, options) {
      let opts = options;
      if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
        opts = canvas;
        canvas = void 0;
      }
      if (!opts) opts = {};
      const canvasEl = exports.render(qrData, canvas, opts);
      const type = opts.type || "image/png";
      const rendererOpts = opts.rendererOpts || {};
      return canvasEl.toDataURL(type, rendererOpts.quality);
    };
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/renderer/svg-tag.js
var require_svg_tag = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/renderer/svg-tag.js"(exports) {
    var Utils = require_utils2();
    function getColorAttrib(color, attrib) {
      const alpha = color.a / 255;
      const str = attrib + '="' + color.hex + '"';
      return alpha < 1 ? str + " " + attrib + '-opacity="' + alpha.toFixed(2).slice(1) + '"' : str;
    }
    function svgCmd(cmd, x, y) {
      let str = cmd + x;
      if (typeof y !== "undefined") str += " " + y;
      return str;
    }
    function qrToPath(data, size, margin) {
      let path = "";
      let moveBy = 0;
      let newRow = false;
      let lineLength = 0;
      for (let i = 0; i < data.length; i++) {
        const col = Math.floor(i % size);
        const row = Math.floor(i / size);
        if (!col && !newRow) newRow = true;
        if (data[i]) {
          lineLength++;
          if (!(i > 0 && col > 0 && data[i - 1])) {
            path += newRow ? svgCmd("M", col + margin, 0.5 + row + margin) : svgCmd("m", moveBy, 0);
            moveBy = 0;
            newRow = false;
          }
          if (!(col + 1 < size && data[i + 1])) {
            path += svgCmd("h", lineLength);
            lineLength = 0;
          }
        } else {
          moveBy++;
        }
      }
      return path;
    }
    exports.render = function render(qrData, options, cb) {
      const opts = Utils.getOptions(options);
      const size = qrData.modules.size;
      const data = qrData.modules.data;
      const qrcodesize = size + opts.margin * 2;
      const bg = !opts.color.light.a ? "" : "<path " + getColorAttrib(opts.color.light, "fill") + ' d="M0 0h' + qrcodesize + "v" + qrcodesize + 'H0z"/>';
      const path = "<path " + getColorAttrib(opts.color.dark, "stroke") + ' d="' + qrToPath(data, size, opts.margin) + '"/>';
      const viewBox = 'viewBox="0 0 ' + qrcodesize + " " + qrcodesize + '"';
      const width = !opts.width ? "" : 'width="' + opts.width + '" height="' + opts.width + '" ';
      const svgTag = '<svg xmlns="http://www.w3.org/2000/svg" ' + width + viewBox + ' shape-rendering="crispEdges">' + bg + path + "</svg>\n";
      if (typeof cb === "function") {
        cb(null, svgTag);
      }
      return svgTag;
    };
  }
});

// node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/browser.js
var require_browser = __commonJS({
  "node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/browser.js"(exports) {
    var canPromise = require_can_promise();
    var QRCode2 = require_qrcode();
    var CanvasRenderer = require_canvas();
    var SvgRenderer = require_svg_tag();
    function renderCanvas(renderFunc, canvas, text, opts, cb) {
      const args = [].slice.call(arguments, 1);
      const argsNum = args.length;
      const isLastArgCb = typeof args[argsNum - 1] === "function";
      if (!isLastArgCb && !canPromise()) {
        throw new Error("Callback required as last argument");
      }
      if (isLastArgCb) {
        if (argsNum < 2) {
          throw new Error("Too few arguments provided");
        }
        if (argsNum === 2) {
          cb = text;
          text = canvas;
          canvas = opts = void 0;
        } else if (argsNum === 3) {
          if (canvas.getContext && typeof cb === "undefined") {
            cb = opts;
            opts = void 0;
          } else {
            cb = opts;
            opts = text;
            text = canvas;
            canvas = void 0;
          }
        }
      } else {
        if (argsNum < 1) {
          throw new Error("Too few arguments provided");
        }
        if (argsNum === 1) {
          text = canvas;
          canvas = opts = void 0;
        } else if (argsNum === 2 && !canvas.getContext) {
          opts = text;
          text = canvas;
          canvas = void 0;
        }
        return new Promise(function(resolve, reject) {
          try {
            const data = QRCode2.create(text, opts);
            resolve(renderFunc(data, canvas, opts));
          } catch (e) {
            reject(e);
          }
        });
      }
      try {
        const data = QRCode2.create(text, opts);
        cb(null, renderFunc(data, canvas, opts));
      } catch (e) {
        cb(e);
      }
    }
    exports.create = QRCode2.create;
    exports.toCanvas = renderCanvas.bind(null, CanvasRenderer.render);
    exports.toDataURL = renderCanvas.bind(null, CanvasRenderer.renderToDataURL);
    exports.toString = renderCanvas.bind(null, function(data, _, opts) {
      return SvgRenderer.render(data, opts);
    });
  }
});

// cloudflare/worker.js
var import_qrcode = __toESM(require_browser(), 1);
var APP_ORIGIN = "https://www.ogmail.tech";
var BOT_RE = /whatsapp|facebookexternalhit|facebot|telegrambot|twitterbot|xbot|discordbot|slackbot|linkedinbot|skypeuripreview|googlebot|bingbot|crawler|spider|preview/i;
var RESERVED = /* @__PURE__ */ new Set(["api", "media", "go", "privacy", "terms", "favicon.ico", "robots.txt", "health"]);
var encoder = new TextEncoder();
var APP_HTML = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f5f7f6"><title>LinkMint \u2014 useful links, clear insight</title><meta name="description" content="Create branded short links with accurate social previews and transparent analytics."><style>
:root{font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#17231f;background:#f5f7f6;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-height:100vh}button,input,textarea,select{font:inherit}button{cursor:pointer}.hidden{display:none!important}.muted{color:#6c7c74}.brand{display:flex;align-items:center;gap:10px;font-size:18px;font-weight:800;color:#183b2d;text-decoration:none}.brand-mark{height:34px;width:34px;border-radius:11px;background:#167a54;color:#fff;display:grid;place-items:center;font-size:18px}.auth-wrap{min-height:100vh;display:grid;grid-template-columns:minmax(320px,1fr) minmax(320px,480px);background:#f5f7f6}.auth-story{padding:52px 8vw;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(140deg,#e5f4eb,#f4f7f5 58%,#e8f0ec)}.story-copy{max-width:560px;margin:auto 0}.eyebrow{font-size:11px;letter-spacing:.15em;text-transform:uppercase;color:#16805a;font-weight:800}.story-copy h1{font-size:clamp(38px,5vw,66px);line-height:1.02;letter-spacing:-.055em;margin:18px 0}.story-copy p{font-size:17px;line-height:1.7;color:#53675d;max-width:500px}.story-note{font-size:12px;color:#62746a}.auth-panel{display:flex;align-items:center;padding:40px clamp(24px,5vw,64px);background:#fff}.auth-box{width:100%;max-width:370px;margin:auto}.auth-box h2{font-size:28px;letter-spacing:-.04em;margin:12px 0 6px}.auth-box>p{font-size:14px;line-height:1.6;color:#687a70}.switcher{display:flex;gap:5px;padding:4px;background:#f1f5f2;border-radius:12px;margin:26px 0 20px}.switcher button{flex:1;border:0;background:transparent;color:#607067;border-radius:9px;padding:10px;font-weight:700}.switcher button.active{background:white;color:#1b3e30;box-shadow:0 1px 4px #173b2a12}.field{display:block;margin:14px 0;font-size:12px;font-weight:700;color:#33473d}.field small{float:right;font-size:11px;color:#87958e;font-weight:500}.field input,.field textarea,.field select{display:block;width:100%;margin-top:7px;border:1px solid #dbe4de;border-radius:10px;background:#fff;padding:11px 12px;outline:none;color:#17231f}.field input:focus,.field textarea:focus{border-color:#4aa27b;box-shadow:0 0 0 3px #37a06a1a}.field textarea{min-height:76px;resize:vertical}.btn{border:0;border-radius:10px;background:#167a54;color:#fff;font-weight:750;padding:11px 15px;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:transform .15s,background .15s}.btn:hover{background:#116744;transform:translateY(-1px)}.btn:disabled{opacity:.55;cursor:wait;transform:none}.btn.secondary{background:#fff;color:#284738;border:1px solid #dce5df}.btn.secondary:hover{background:#f6f9f7}.btn.danger{background:#fff;color:#a7473b;border:1px solid #f0d7d3}.btn.small{padding:7px 9px;font-size:12px;border-radius:8px}.btn.full{width:100%;margin-top:9px}.message{padding:10px 12px;border-radius:10px;font-size:13px;margin:12px 0;line-height:1.45}.message.error{color:#9c3e34;background:#fff0ed}.message.ok{color:#176442;background:#eaf7ef}.auth-footer{font-size:11px;line-height:1.6;color:#819087;margin-top:20px}.app{min-height:100vh;display:grid;grid-template-columns:250px minmax(0,1fr)}.sidebar{background:#fff;border-right:1px solid #e6ece8;padding:24px 16px;display:flex;flex-direction:column;min-height:100vh}.sidebar .brand{padding:0 10px 26px}.workspace{display:flex;gap:10px;align-items:center;padding:11px 10px;border:1px solid #e8eeea;border-radius:12px;margin-bottom:24px}.avatar{width:34px;height:34px;border-radius:11px;background:#e4f3ea;color:#1b7652;font-weight:800;display:grid;place-items:center;flex:none}.workspace-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;font-weight:700}.workspace-name small{display:block;color:#88978f;font-size:10px;margin-top:3px;font-weight:500}.nav-label{font-size:10px;letter-spacing:.12em;color:#9aa69f;font-weight:800;padding:0 11px 8px}.nav{display:grid;gap:4px}.nav button{border:0;background:transparent;text-align:left;color:#627168;border-radius:10px;padding:10px 11px;font-size:13px;font-weight:650;display:flex;align-items:center;gap:11px}.nav button.active,.nav button:hover{background:#edf6f0;color:#176d4b}.nav .nav-icon{font-size:16px;width:18px;text-align:center}.side-bottom{margin-top:auto}.side-card{background:#f2f8f4;border:1px solid #e1efe5;padding:14px;border-radius:13px;margin:20px 2px}.side-card b{font-size:12px}.side-card p{font-size:11px;color:#667b6f;line-height:1.5;margin:7px 0 0}.user-row{border-top:1px solid #edf0ee;padding:14px 7px 0;display:flex;align-items:center;gap:9px;font-size:12px;font-weight:650;min-width:0}.user-row span.email{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}.user-row button{border:0;background:none;color:#718078;font-size:17px}.main{min-width:0}.topbar{height:66px;background:#fff;border-bottom:1px solid #e8eeea;display:flex;align-items:center;justify-content:space-between;padding:0 clamp(18px,4vw,52px);position:sticky;top:0;z-index:2}.crumb{font-size:12px;color:#88958d}.crumb b{color:#34493e}.topright{display:flex;align-items:center;gap:14px;font-size:11px;color:#698075}.secure{display:flex;align-items:center;gap:6px}.content{max-width:1220px;padding:34px clamp(18px,4vw,52px) 50px;margin:0 auto}.heading-row{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:22px}.heading-row h1{font-size:clamp(26px,3vw,34px);letter-spacing:-.045em;margin:7px 0}.heading-row p{margin:0;color:#6f8076;font-size:13px}.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:22px}.stat{background:#fff;border:1px solid #e6ece8;border-radius:14px;padding:16px}.stat span{font-size:11px;color:#718179}.stat strong{display:block;font-size:25px;letter-spacing:-.04em;margin:10px 0 3px}.stat small{font-size:10px;color:#95a199}.panel{background:#fff;border:1px solid #e4ebe6;border-radius:15px;padding:20px;margin-bottom:18px;box-shadow:0 4px 20px #1c50330a}.panel-head{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;margin-bottom:17px}.panel-head h2{font-size:16px;margin:0;letter-spacing:-.02em}.panel-head p{font-size:11px;color:#829087;margin:5px 0 0}.badge{font-size:9px;font-weight:800;letter-spacing:.08em;padding:6px 8px;border-radius:99px;background:#edf6f0;color:#307654}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}.span2{grid-column:1/-1}.form-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:8px}.check{display:flex;align-items:flex-start;gap:9px;font-size:12px;color:#3f574a}.check input{accent-color:#167a54;margin-top:2px}.check small{display:block;color:#85948c;font-size:10px;margin-top:3px}.file-preview{display:flex;align-items:center;gap:10px;color:#687a70;font-size:11px;margin:3px 0 10px}.file-preview img{width:54px;height:38px;border-radius:7px;object-fit:cover}.result{display:flex;align-items:center;gap:11px;background:#eff8f2;border:1px solid #d9eddf;border-radius:11px;padding:12px;margin-top:15px;flex-wrap:wrap}.result a{color:#176d4b;font-weight:700;font-size:12px;overflow-wrap:anywhere}.result .grow{flex:1}.table-tools{display:flex;gap:8px;align-items:center}.search{border:1px solid #e0e8e3;border-radius:9px;padding:8px 10px;font-size:12px;min-width:160px}.table-wrap{overflow-x:auto}table{width:100%;border-collapse:collapse;min-width:660px}th{text-align:left;color:#94a098;font-size:9px;letter-spacing:.09em;padding:10px 9px;border-bottom:1px solid #edf1ee}td{padding:12px 9px;border-bottom:1px solid #f0f3f1;font-size:12px;vertical-align:middle}tr:last-child td{border-bottom:0}.short-link{font-weight:750;color:#176d4b;text-decoration:none}.short-link:hover{text-decoration:underline}.subtext{display:block;font-size:10px;color:#87958d;margin-top:4px;max-width:190px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dest{color:#677a70;max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block;text-decoration:none}.status{border:0;border-radius:99px;padding:5px 8px;font-size:10px;font-weight:750}.status.on{background:#e8f5ec;color:#28774f}.status.off{background:#f3f4f3;color:#7a837e}.row-actions{display:flex;gap:5px;justify-content:flex-end}.empty{padding:36px 12px;text-align:center;color:#829087;font-size:12px}.empty b{display:block;color:#3d5348;margin-bottom:5px}.bar-list{display:grid;gap:10px}.bar-row{display:grid;grid-template-columns:100px 1fr 55px;gap:9px;align-items:center;font-size:11px;color:#65786e}.bar{height:7px;border-radius:99px;background:#edf3ef;overflow:hidden}.bar i{display:block;height:100%;border-radius:99px;background:#21825b}.analytics-grid{display:grid;grid-template-columns:1.3fr 1fr;gap:14px}.legal{max-width:800px;margin:auto}.legal h1{letter-spacing:-.04em}.legal p{color:#66786f;line-height:1.7;font-size:14px}.toast{position:fixed;right:20px;bottom:20px;background:#172c22;color:white;padding:11px 15px;border-radius:10px;font-size:12px;box-shadow:0 9px 30px #0003;z-index:9;max-width:330px}.mobile-menu{display:none}.footer{font-size:10px;color:#93a098;display:flex;justify-content:space-between;gap:12px;margin-top:28px}.toggle{display:flex;align-items:center;gap:10px}.admin-form textarea{min-height:180px;font-family:ui-monospace,SFMono-Regular,monospace;font-size:12px}.modal{position:fixed;inset:0;background:#0b1b1288;display:grid;place-items:center;z-index:5;padding:20px}.modal-card{width:min(560px,100%);background:white;border-radius:16px;padding:22px;max-height:90vh;overflow:auto}.modal-head{display:flex;justify-content:space-between;align-items:center}.modal-head button{border:0;background:transparent;font-size:22px;color:#75837b}.modal-actions{display:flex;justify-content:flex-end;gap:9px;margin-top:16px}
@media(max-width:920px){.app{grid-template-columns:210px 1fr}.stats{grid-template-columns:repeat(2,1fr)}}@media(max-width:700px){.auth-wrap{grid-template-columns:1fr}.auth-story{min-height:240px;padding:25px 24px 20px}.story-copy{margin:42px 0 22px}.story-copy h1{font-size:40px}.story-copy p{font-size:14px}.story-note{display:none}.app{display:block}.sidebar{min-height:auto;position:sticky;top:0;z-index:3;padding:10px 14px;border-right:0;border-bottom:1px solid #e6ece8;display:block}.sidebar .brand{padding:0}.workspace,.nav-label,.side-bottom{display:none}.nav{display:flex;overflow-x:auto;margin-top:10px}.nav button{white-space:nowrap;padding:8px 10px}.topbar{display:none}.content{padding:24px 14px 35px}.heading-row{align-items:flex-start;flex-direction:column}.form-grid{grid-template-columns:1fr}.span2{grid-column:auto}.panel{padding:15px}.stats{gap:8px}.stat{padding:12px}.stat strong{font-size:20px}.analytics-grid{grid-template-columns:1fr}.footer{flex-direction:column}.search{min-width:120px}.panel-head{align-items:center}}
</style></head><body><div id="root"></div><div id="toast" class="toast hidden"></div><script>
(function(){
var root=document.getElementById('root'),toastNode=document.getElementById('toast'),ownerEmail='';
function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function notify(s){toastNode.textContent=s;toastNode.classList.remove('hidden');setTimeout(function(){toastNode.classList.add('hidden')},3200)}
async function api(path,opts){opts=opts||{};opts.credentials='same-origin';opts.headers=Object.assign({'Content-Type':'application/json'},opts.headers||{});var r=await fetch(path,opts);var data={};try{data=await r.json()}catch(e){}if(!r.ok)throw new Error(data.error||('Request failed ('+r.status+')'));return data}
function showAuth(mode,msg){var signup=mode==='signup';root.innerHTML='<div class="auth-wrap"><section class="auth-story"><a class="brand" href="/"><span class="brand-mark">\u2197</span>linkmint</a><div class="story-copy"><div class="eyebrow">SMART LINKS, CLEAR RESULTS</div><h1>Links that do more.</h1><p>Shorten, share, and understand every destination from one calm workspace. Preview exactly what people and social platforms will see.</p></div><div class="story-note">Transparent redirects \xB7 Useful analytics \xB7 Your links stay yours</div></section><section class="auth-panel"><div class="auth-box"><div class="eyebrow">YOUR WORKSPACE</div><h2>'+(signup?'Set up the site owner':'Good to see you')+'</h2><p>'+(signup?'Owner-only setup. Clients cannot self-register; the site owner creates their accounts.':'Sign in to manage your short links and see recorded visits.')+'</p><div class="switcher"><button id="tabLogin" class="'+(!signup?'active':'')+'">Sign in</button><button id="tabSignup" class="'+(signup?'active':'')+'">Create account</button></div><div id="authMsg" class="message error '+(msg?'':'hidden')+'">'+esc(msg||'')+'</div><form id="authForm"><label class="field">Username or owner email<input name="email" type="text" required autocomplete="username" maxlength="320" placeholder="client-name or owner@example.com"></label><label class="field">Password<input name="password" type="password" required minlength="12" autocomplete="'+(signup?'new-password':'current-password')+'" placeholder="At least 12 characters"></label>'+(signup?'<label class="field">Owner setup code <small>site owner only</small><input name="adminCode" type="password" autocomplete="off" placeholder="Leave blank for a standard account"></label>':'')+'<button class="btn full" id="submitAuth" type="submit">'+(signup?'Create account':'Sign in')+'</button></form><div class="auth-footer">Use a unique password. LinkMint stores a salted password hash; the public signup flow does not verify email ownership. Continue only if you trust this deployment.</div></div></section></div>';
document.getElementById('tabLogin').onclick=function(){showAuth('login')};document.getElementById('tabSignup').onclick=function(){showAuth('signup')};document.getElementById('authForm').onsubmit=async function(e){e.preventDefault();var fd=new FormData(e.currentTarget),btn=document.getElementById('submitAuth');btn.disabled=true;try{var payload={email:fd.get('email'),password:fd.get('password')};if(signup)payload.adminCode=fd.get('adminCode');await api(signup?'/api/signup':'/api/login',{method:'POST',body:JSON.stringify(payload)});await load()}catch(err){document.getElementById('authMsg').textContent=err.message;document.getElementById('authMsg').classList.remove('hidden')}finally{btn.disabled=false}};
}
var state={me:null,links:[],page:'Overview',search:'',settings:null,analytics:null};
function short(code){return location.origin+'/'+encodeURIComponent(code)}
async function load(){try{var r=await api('/api/me');state.me=r.user;await loadLinks();render()}catch(e){state.me=null;showAuth('login')}}
async function loadLinks(){state.links=(await api('/api/links')).links}
function render(){if(!state.me){showAuth('login');return}var total=state.links.reduce(function(n,l){return n+l.clicks},0);var active=state.links.filter(function(l){return l.enabled&&(!l.expiresAt||l.expiresAt>Date.now())&&(l.clickLimit==null||l.clicks<l.clickLimit)}).length;var nav=['Overview','My links','Analytics'];if(state.me.role==='admin')nav.push('Admin settings');var current=state.page;
root.innerHTML='<div class="app"><aside class="sidebar"><a class="brand" href="/"><span class="brand-mark">\u2197</span>linkmint</a><div class="workspace"><span class="avatar">'+esc((state.me.email||'U').slice(0,1).toUpperCase())+'</span><span class="workspace-name">'+esc(state.me.email)+'<small>'+(state.me.role==='admin'?'Site administrator':'Personal workspace')+'</small></span></div><div class="nav-label">WORKSPACE</div><nav class="nav">'+nav.map(function(n){var icon=n==='Overview'?'\u25EB':n==='My links'?'\u2197':n==='Analytics'?'\u25A5':'\u2699';return '<button data-page="'+esc(n)+'" class="'+(current===n?'active':'')+'"><span class="nav-icon">'+icon+'</span>'+esc(n)+'</button>'}).join('')+'</nav><div class="side-bottom"><div class="side-card"><b>LinkMint insights</b><p>See real continuations, compare link performance, and keep your destinations up to date.</p></div><div class="user-row"><span class="avatar">'+esc((state.me.email||'U').slice(0,1).toUpperCase())+'</span><span class="email">'+esc(state.me.email)+'</span><button id="logout" title="Sign out">\u21AA</button></div></div></aside><main class="main"><header class="topbar"><div class="crumb">Workspace&nbsp; / &nbsp;<b>'+esc(current)+'</b></div><div class="topright"><span class="secure">\u25CF Secure workspace</span><span>'+esc(state.me.email)+'</span></div></header><div class="content"><div class="heading-row"><div><div class="eyebrow">LINKMINT WORKSPACE</div><h1>'+esc(current==='Overview'?'Your links, at a glance.':current==='My links'?'Manage your links':current==='Analytics'?'Traffic that tells a story.':'Site monetization settings')+'</h1><p>'+esc(current==='Overview'?'Create, share, and keep tabs on the links that matter.':current==='My links'?'Update destinations, aliases, and link status.':current==='Analytics'?'A privacy-conscious view of human link continuations.':'Manage the global advertising placement and disclosure.')+'</p></div><button class="btn secondary" id="refresh">\u21BB Refresh</button></div>'+ (current==='Admin settings'?adminView():current==='Analytics'?analyticsView():current==='My links'?linksView():overviewView(total,active))+'<footer class="footer"><span>LinkMint \xB7 Transparent links, useful insight.</span><span><a href="/privacy">Privacy</a> \xB7 <a href="/terms">Terms</a> \xB7 Earnings are unavailable without a real reporting feed.</span></footer></div></main></div>';
root.querySelectorAll('[data-page]').forEach(function(b){b.onclick=function(){state.page=b.dataset.page;render();if(state.page==='Analytics')loadAnalytics()}});
document.getElementById('logout').onclick=async function(){try{await api('/api/logout',{method:'POST',body:'{}'})}catch(e){}state.me=null;showAuth('login')};document.getElementById('refresh').onclick=async function(){await loadLinks();render();notify('Workspace refreshed')};wireActions();
}
function overviewView(total,active){return '<section class="stats"><div class="stat"><span>Recorded visits</span><strong>'+total.toLocaleString()+'</strong><small>Human continuations; recognized preview crawlers excluded</small></div><div class="stat"><span>Active links</span><strong>'+active.toLocaleString()+'</strong><small>Enabled and within expiry/click limits</small></div><div class="stat"><span>Links created</span><strong>'+state.links.length.toLocaleString()+'</strong><small>Across your workspace</small></div><div class="stat"><span>Ad earnings</span><strong style="font-size:18px">Not connected</strong><small>No reporting integration is configured</small></div></section>'+createView()+'<section class="panel"><div class="panel-head"><div><h2>Recent links</h2><p>Continue actions are recorded; crawler requests are not.</p></div><button class="btn secondary small" data-page="My links">All links</button></div>'+linksTable(state.links.slice(0,8))+'</section>'}
function createView(){return '<section class="panel"><div class="panel-head"><div><h2>Make a new short link</h2><p>Set a safe destination and customize its social preview.</p></div><span class="badge">QUICK CREATE</span></div><form id="createForm" class="form-grid"><label class="field span2">Destination URL <small>Required \xB7 HTTP or HTTPS</small><input type="url" name="destination" required maxlength="2048" placeholder="https://example.com/your-long-link"></label><label class="field">Custom alias <small>Optional</small><input name="code" maxlength="32" pattern="[A-Za-z0-9_-]{3,32}" placeholder="your-alias"></label><label class="field">Social title <small>Optional</small><input name="title" maxlength="200" placeholder="A clear, accurate title"></label><label class="field span2">Description <small>Optional \xB7 500 characters</small><textarea name="description" maxlength="500" placeholder="Tell people what they will find at the destination."></textarea></label><label class="field span2">Social preview image <small>JPEG, PNG, or WEBP \xB7 max 5 MB</small><input id="imageFile" name="image" type="file" accept="image/jpeg,image/png,image/webp"></label><div id="imagePreview" class="file-preview hidden"></div><label class="field">Expires at <small>Optional</small><input type="datetime-local" name="expiresAt"></label><label class="field">Maximum continuations <small>Optional</small><input type="number" name="clickLimit" min="1" step="1" placeholder="No limit"></label><div class="form-row span2"><label class="check"><input type="checkbox" name="monetize" checked><span><b>Transparent interstitial</b><small>Keep a disclosure and explicit Continue step. Ads only appear if the site admin configured a placement.</small></span></label><button class="btn" type="submit" id="createBtn">\uFF0B Create short link</button></div></form><div id="createResult"></div></section>'}
function linksTable(rows){if(!rows.length)return '<div class="empty"><b>No links yet</b>Create a destination above to make your first short link.</div>';return '<div class="table-wrap"><table><thead><tr><th>SHORT LINK</th><th>DESTINATION</th><th>VISITS</th><th>STATUS</th><th></th></tr></thead><tbody>'+rows.map(function(l){var status=l.enabled&&(!l.expiresAt||l.expiresAt>Date.now())&&(l.clickLimit==null||l.clicks<l.clickLimit);return '<tr><td><a class="short-link" href="/'+encodeURIComponent(l.code)+'" target="_blank" rel="noopener">www.ogmail.tech/'+esc(l.code)+'</a><span class="subtext">'+esc(l.title)+'</span></td><td><span class="dest" title="'+esc(l.destination)+'">'+esc(l.destination)+'</span><span class="subtext">'+(l.monetize?'Monetization enabled':'No ads')+(l.expiresAt?' \xB7 expires '+new Date(l.expiresAt).toLocaleDateString():'')+'</span></td><td><b>'+Number(l.clicks).toLocaleString()+'</b></td><td><button class="status '+(status?'on':'off')+'" data-toggle="'+esc(l.id)+'">'+(status?'Active':'Paused')+'</button></td><td><div class="row-actions"><button class="btn secondary small" data-copy="'+esc(l.code)+'" title="Copy link">Copy</button><a class="btn secondary small" href="/api/qr?code='+encodeURIComponent(l.code)+'" target="_blank" rel="noopener" title="Open QR code">QR</a><button class="btn secondary small" data-edit="'+esc(l.id)+'" title="Edit">Edit</button><button class="btn danger small" data-delete="'+esc(l.id)+'" title="Delete">\xD7</button></div></td></tr>'}).join('')+'</tbody></table></div>'}
function linksView(){return '<section class="panel"><div class="panel-head"><div><h2>All your short links</h2><p>Search, copy, edit, pause, and remove destinations.</p></div><div class="table-tools"><input class="search" id="search" type="search" placeholder="Search links" value="'+esc(state.search)+'"><button class="btn secondary small" data-page="Overview">\uFF0B New link</button></div></div><div id="linkRows">'+linksTable(filterLinks())+'</div></section>'}
function filterLinks(){var q=state.search.toLowerCase();return state.links.filter(function(l){return (l.code+' '+l.title+' '+l.destination).toLowerCase().indexOf(q)>=0})}
function analyticsView(){var a=state.analytics;if(!a)return '<section class="panel"><div class="empty">Loading analytics\u2026</div></section>';return '<section class="stats"><div class="stat"><span>All-time continuations</span><strong>'+Number(a.total||0).toLocaleString()+'</strong><small>Recorded after a human Continue action</small></div><div class="stat"><span>Recent 30 days</span><strong>'+Number(a.recent||0).toLocaleString()+'</strong><small>Recorded continuation events</small></div><div class="stat"><span>Top browser</span><strong style="font-size:20px">'+esc((a.browsers||[])[0]?.browser||'\u2014')+'</strong><small>Based on captured user-agent family</small></div><div class="stat"><span>Countries</span><strong style="font-size:18px">Not collected</strong><small>Country-level analytics are disabled</small></div></section><div class="analytics-grid"><section class="panel"><div class="panel-head"><div><h2>Daily visits</h2><p>Last 14 days</p></div></div><div class="bar-list">'+(a.days||[]).map(function(d){var max=Math.max.apply(null,(a.days||[]).map(function(x){return x.count}).concat([1]));return '<div class="bar-row"><span>'+esc(d.day)+'</span><span class="bar"><i style="width:'+Math.round(100*d.count/max)+'%"></i></span><b>'+d.count+'</b></div>'}).join('')+'</div></section><section class="panel"><div class="panel-head"><div><h2>Top links</h2><p>Recorded visits by destination</p></div></div>'+linksTable((a.topLinks||[]).map(function(l){return state.links.find(function(x){return x.id===l.id})||l}))+'</section></div><section class="panel"><div class="panel-head"><div><h2>Device and browser mix</h2><p>Coarse user-agent categories; raw IP addresses are not stored.</p></div></div><div class="analytics-grid"><div>'+breakdown('Devices',a.devices,'device')+'</div><div>'+breakdown('Browsers',a.browsers,'browser')+'</div></div></section>'}
function breakdown(title,rows,key){if(!rows||!rows.length)return '<p class="muted">No visit data yet.</p>';return '<h3 style="font-size:13px">'+title+'</h3><div class="bar-list">'+rows.map(function(r){return '<div class="bar-row"><span>'+esc(r[key])+'</span><span class="bar"><i style="width:'+Math.min(100,r.percent||0)+'%"></i></span><b>'+r.count+'</b></div>'}).join('')+'</div>'}
function adminView(){return '<section class="panel"><div class="panel-head"><div><h2>Create client account</h2><p>Only the site owner can create accounts. Share the username and password directly with each client.</p></div><span class="badge">OWNER ONLY</span></div><form id="clientForm" class="form-grid"><label class="field">Username<input name="username" required minlength="3" maxlength="64" pattern="[A-Za-z0-9._-]{3,64}" placeholder="client-name"></label><label class="field">Password<input name="password" type="password" required minlength="12" maxlength="128" placeholder="At least 12 characters"></label><div class="form-row span2"><span class="muted">Give clients their credentials privately.</span><button class="btn" type="submit">Create client account</button></div></form><div id="clientResult"></div></section><section class="panel"><div class="panel-head"><div><h2>Ad placement and redirect settings</h2><p>Ad code is isolated in a sandboxed frame. No ad clicks are required to continue.</p></div><span class="badge">ADMIN ONLY</span></div><form id="adminForm" class="admin-form"><label class="check"><input type="checkbox" name="enabled" id="adsEnabled"><span><b>Enable the configured placement</b><small>Only links with monetization enabled can show this placement.</small></span></label><label class="field">Countdown seconds <small>0\u201360</small><input name="countdown" type="number" min="0" max="60" value="0"></label><label class="field">Ad placement HTML <small>Only site administrators can edit this</small><textarea name="html" maxlength="20000" placeholder="Paste a network-approved placement snippet"></textarea></label><button class="btn" id="saveAdmin">Save settings</button></form><div class="auth-footer">LinkMint does not verify ad-network approval, impressions, clicks, or earnings. Earnings remain unavailable until a genuine reporting integration is configured.</div></section>'}
async function wireActions(){var cf=document.getElementById('createForm');if(cf){var fi=document.getElementById('imageFile');fi.onchange=function(){var f=fi.files&&fi.files[0],box=document.getElementById('imagePreview');if(!f){box.classList.add('hidden');return}if(f.size>5*1024*1024||['image/jpeg','image/png','image/webp'].indexOf(f.type)<0){notify('Choose a JPEG, PNG, or WEBP image no larger than 5 MB.');fi.value='';box.classList.add('hidden');return}box.innerHTML='<img alt="preview" src="'+URL.createObjectURL(f)+'"><span>'+esc(f.name)+'</span>';box.classList.remove('hidden')};cf.onsubmit=async function(e){e.preventDefault();var b=document.getElementById('createBtn'),fd=new FormData(cf),imageKey=null;b.disabled=true;try{if(fi.files&&fi.files[0]){var form=new FormData();form.append('image',fi.files[0]);var up=await fetch('/api/image',{method:'POST',credentials:'same-origin',body:form});var ud=await up.json();if(!up.ok)throw new Error(ud.error||'Image upload failed');imageKey=ud.imageKey}var payload={destination:fd.get('destination'),code:fd.get('code'),title:fd.get('title'),description:fd.get('description'),monetize:fd.get('monetize')==='on',expiresAt:fd.get('expiresAt')||null,clickLimit:fd.get('clickLimit')||null,imageKey:imageKey};var out=await api('/api/links',{method:'POST',body:JSON.stringify(payload)});document.getElementById('createResult').innerHTML='<div class="result"><span>\u2713</span><div class="grow"><b>Your link is ready</b><br><a href="/'+encodeURIComponent(out.link.code)+'" target="_blank" rel="noopener">'+esc(location.origin+'/'+out.link.code)+'</a></div><button class="btn secondary small" data-copy="'+esc(out.link.code)+'">Copy</button></div>';cf.reset();await loadLinks();state.page='Overview';render();notify('Short link created')}catch(err){notify(err.message)}finally{b.disabled=false}}}
var search=document.getElementById('search');if(search)search.oninput=function(){state.search=search.value;document.getElementById('linkRows').innerHTML=linksTable(filterLinks());wireActions()};
root.querySelectorAll('[data-copy]').forEach(function(b){b.onclick=async function(){try{await navigator.clipboard.writeText(short(b.dataset.copy));notify('Short link copied')}catch(e){notify(short(b.dataset.copy))}}});
root.querySelectorAll('[data-toggle]').forEach(function(b){b.onclick=async function(){var l=state.links.find(function(x){return x.id===b.dataset.toggle});try{await api('/api/links/'+encodeURIComponent(l.id),{method:'PATCH',body:JSON.stringify({enabled:!l.enabled})});await loadLinks();render()}catch(e){notify(e.message)}}});
root.querySelectorAll('[data-delete]').forEach(function(b){b.onclick=async function(){if(!confirm('Delete this short link and its analytics? This cannot be undone.'))return;try{await api('/api/links/'+encodeURIComponent(b.dataset.delete),{method:'DELETE',body:'{}'});await loadLinks();render();notify('Link deleted')}catch(e){notify(e.message)}}});
root.querySelectorAll('[data-edit]').forEach(function(b){b.onclick=function(){var l=state.links.find(function(x){return x.id===b.dataset.edit});editModal(l)}});
var cf=document.getElementById('clientForm');if(cf){cf.onsubmit=async function(e){e.preventDefault();var f=new FormData(cf);try{var r=await api('/api/admin/clients',{method:'POST',body:JSON.stringify({username:f.get('username'),password:f.get('password')})});document.getElementById('clientResult').innerHTML='<div class="result"><b>Account created</b><span class="grow">Username: '+esc(r.username)+'</span></div>';cf.reset();notify('Client account created. Share credentials privately.')}catch(er){notify(er.message)}}}var af=document.getElementById('adminForm');if(af){try{var s=(await api('/api/admin/settings')).settings;af.elements.enabled.checked=!!s.enabled;af.elements.countdown.value=s.countdownSeconds;af.elements.html.value=s.placementHtml||''}catch(e){notify(e.message)}af.onsubmit=async function(e){e.preventDefault();var b=document.getElementById('saveAdmin');b.disabled=true;try{await api('/api/admin/settings',{method:'POST',body:JSON.stringify({enabled:af.elements.enabled.checked,countdownSeconds:Number(af.elements.countdown.value),placementHtml:af.elements.html.value})});notify('Admin settings saved')}catch(er){notify(er.message)}finally{b.disabled=false}}}
}
function editModal(l){var box=document.createElement('div');box.className='modal';box.innerHTML='<section class="modal-card"><div class="modal-head"><h2 style="margin:0">Edit short link</h2><button type="button" id="closeEdit">\xD7</button></div><form id="editForm"><label class="field">Destination URL<input name="destination" type="url" maxlength="2048" required value="'+esc(l.destination)+'"></label><label class="field">Custom alias<input name="code" maxlength="32" pattern="[A-Za-z0-9_-]{3,32}" required value="'+esc(l.code)+'"></label><label class="field">Social title<input name="title" maxlength="200" value="'+esc(l.title)+'"></label><label class="field">Description<textarea name="description" maxlength="500">'+esc(l.description)+'</textarea></label><label class="field">Expiry date<input name="expiresAt" type="datetime-local" value="'+(l.expiresAt?new Date(l.expiresAt).toISOString().slice(0,16):'')+'"></label><label class="field">Click limit<input name="clickLimit" type="number" min="1" value="'+(l.clickLimit||'')+'"></label><label class="check"><input name="monetize" type="checkbox" '+(l.monetize?'checked':'')+'><span><b>Transparent interstitial</b><small>Show the site ad placement when configured.</small></span></label><div class="modal-actions"><button class="btn secondary" type="button" id="cancelEdit">Cancel</button><button class="btn" type="submit">Save changes</button></div></form></section>';document.body.appendChild(box);function close(){box.remove()}box.querySelector('#closeEdit').onclick=close;box.querySelector('#cancelEdit').onclick=close;box.onclick=function(e){if(e.target===box)close()};box.querySelector('#editForm').onsubmit=async function(e){e.preventDefault();var f=new FormData(e.currentTarget);try{await api('/api/links/'+encodeURIComponent(l.id),{method:'PATCH',body:JSON.stringify({destination:f.get('destination'),code:f.get('code'),title:f.get('title'),description:f.get('description'),expiresAt:f.get('expiresAt')||null,clickLimit:f.get('clickLimit')||null,monetize:f.get('monetize')==='on'})});close();await loadLinks();render();notify('Link updated')}catch(er){notify(er.message)}}}
async function loadAnalytics(){try{state.analytics=await api('/api/analytics');render()}catch(e){notify(e.message)}}
if(location.pathname==='/privacy'||location.pathname==='/terms'){root.innerHTML='<div class="content legal"><a class="brand" href="/"><span class="brand-mark">\u2197</span>linkmint</a><h1>'+(location.pathname==='/privacy'?'Privacy policy':'Terms of use')+'</h1><p>LinkMint stores account email addresses, salted password hashes, link destinations, optional social-preview details and uploaded preview images so the service can operate. Short links and metadata are public to anyone who has the URL. LinkMint records continuation events, timestamp, coarse device/browser family and referrer host. Raw IP addresses are not stored; a daily rotating keyed pseudonym is used for deduplication. Recognized preview crawlers do not count as visits.</p><p>Use only destinations and advertising placements you are authorized to share. LinkMint does not endorse destinations, verify ad-network policy compliance, or report earnings unless a genuine reporting integration is configured. Account emails are not verified by the current signup flow. Do not submit sensitive data in URLs or descriptions.</p><p>For account or data deletion, contact the site owner. These starter terms/privacy notes should be reviewed and adapted by the service owner before commercial use.</p><a class="btn secondary" href="/">Return to LinkMint</a></div>';return}
load();
})();
<\/script></body></html>`;
function b64url(bytes) {
  let s = "";
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function fromB64url(str) {
  const raw = atob(str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}
function hex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}
function unhex(str) {
  return Uint8Array.from(str.match(/.{2}/g) || [], (x) => parseInt(x, 16));
}
function equalText(a, b) {
  const aa = encoder.encode(String(a || ""));
  const bb = encoder.encode(String(b || ""));
  let diff = aa.length ^ bb.length;
  const n = Math.max(aa.length, bb.length);
  for (let i = 0; i < n; i++) diff |= (aa[i] || 0) ^ (bb[i] || 0);
  return diff === 0;
}
async function hmac(keyText, value) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(keyText), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(value)));
}
async function passHash(password, saltHex) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: unhex(saltHex), iterations: 15e4, hash: "SHA-256" }, key, 256);
  return hex(new Uint8Array(bits));
}
async function createSession(user, env) {
  const payload = b64url(encoder.encode(JSON.stringify({ id: user.id, email: user.email, role: user.role, exp: Math.floor(Date.now() / 1e3) + 604800 })));
  const signature = b64url(await hmac(env.SESSION_SECRET, payload));
  return payload + "." + signature;
}
async function session(request, env) {
  const cookies = request.headers.get("Cookie") || "";
  const token = cookies.split(";").map((x) => x.trim()).find((x) => x.startsWith("lm_session="))?.slice(11);
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  try {
    const expected = b64url(await hmac(env.SESSION_SECRET, parts[0]));
    if (!equalText(expected, parts[1])) return null;
    const data = JSON.parse(new TextDecoder().decode(fromB64url(parts[0])));
    if (!data.id || !data.exp || data.exp < Math.floor(Date.now() / 1e3)) return null;
    return { id: data.id, email: data.email, role: data.role };
  } catch (_) {
    return null;
  }
}
function cookieHeader(token, clear = false) {
  return "lm_session=" + (clear ? "" : token) + "; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=" + (clear ? "0" : "604800");
}
function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...headers } });
}
function page(html, status = 200, headers = {}) {
  return new Response(html, { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin", "Content-Security-Policy": "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self'; frame-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'", ...headers } });
}
function err(message, status = 400) {
  return json({ error: message }, status);
}
async function readJson(request, max = 1e5) {
  if (Number(request.headers.get("Content-Length") || 0) > max) throw new Error("Request is too large.");
  try {
    return await request.json();
  } catch (_) {
    throw new Error("Invalid JSON request.");
  }
}
function sameOrigin(request) {
  const origin = request.headers.get("Origin");
  return !origin || origin === new URL(request.url).origin;
}
function validDestination(value) {
  if (typeof value !== "string" || value.length > 2048) return null;
  try {
    const u = new URL(value);
    if (!["http:", "https:"].includes(u.protocol) || u.username || u.password) return null;
    return u.toString();
  } catch (_) {
    return null;
  }
}
function usable(link) {
  return !!link && Number(link.enabled) === 1 && (!link.expires_at || Number(link.expires_at) > Date.now()) && (link.click_limit == null || Number(link.clicks) < Number(link.click_limit));
}
function codeOk(code) {
  return typeof code === "string" && /^[A-Za-z0-9_-]{3,32}$/.test(code);
}
function deviceOf(ua) {
  return /mobile|android|iphone|ipad/i.test(ua) ? "mobile" : "desktop";
}
function browserOf(ua) {
  if (/edg\//i.test(ua)) return "Edge";
  if (/firefox\//i.test(ua)) return "Firefox";
  if (/chrome\//i.test(ua)) return "Chrome";
  if (/safari\//i.test(ua)) return "Safari";
  return "Other";
}
function escapeHtml(value) {
  return String(value || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
function noLink() {
  return page("<!doctype html><html><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'><title>Link unavailable \u2014 LinkMint</title><style>body{font:16px system-ui;background:#f5f7f6;color:#183126;display:grid;place-items:center;min-height:100vh;margin:0}.card{background:white;border:1px solid #e3ebe6;border-radius:18px;padding:32px;max-width:540px;margin:20px}a{color:#167a54}</style></head><body><main class=card><h1>This link is unavailable</h1><p>It may have expired, reached its limit, or been disabled.</p><a href='/'>Go to LinkMint</a></main></body></html>", 404, { "X-Robots-Tag": "noindex" });
}
function validImage(bytes, type) {
  if (type === "image/jpeg") return bytes.length > 3 && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
  if (type === "image/png") return bytes.length > 8 && bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71 && bytes[4] === 13 && bytes[5] === 10 && bytes[6] === 26 && bytes[7] === 10;
  if (type === "image/webp") return bytes.length > 12 && String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP";
  return false;
}
async function requireUser(request, env) {
  const user = await session(request, env);
  return user;
}
async function getLink(env, code) {
  return env.DB.prepare("SELECT l.*,u.email AS owner_email FROM short_links l JOIN users u ON u.id=l.owner_id WHERE l.code=? COLLATE NOCASE LIMIT 1").bind(code).first();
}
async function updateOwnerImage(env, userId, key) {
  if (key == null || key === "") return null;
  if (typeof key !== "string" || !/^[a-f0-9-]{36}$/.test(key)) return false;
  const r = await env.MEDIA.getWithMetadata("img/" + key, "arrayBuffer");
  if (!r || !r.metadata || String(r.metadata.ownerId) !== String(userId)) return false;
  return key;
}
async function apiRoutes(request, env, ctx, url) {
  const path = url.pathname;
  const method = request.method.toUpperCase();
  if (method === "GET" && path === "/api/health") return json({ ok: true, service: "linkmint", database: "cloudflare-d1", storage: "cloudflare-kv" });
  if (method !== "GET" && !sameOrigin(request)) return err("Cross-origin request rejected.", 403);
  if (method === "POST" && path === "/api/signup") {
    let body;
    try {
      body = await readJson(request, 2e4);
    } catch (e) {
      return err(e.message);
    }
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    if (email.length > 320 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return err("Enter a valid email address.");
    if (password.length < 12 || password.length > 128) return err("Use a password between 12 and 128 characters.");
    if (!env.OWNER_EMAIL || email !== env.OWNER_EMAIL.toLowerCase()) return err("Client signup is closed. Only the site owner can create client accounts.", 403);
    const admin = await env.DB.prepare("SELECT id FROM users WHERE role='admin' LIMIT 1").first();
    if (admin) return err("Owner setup is already complete. Ask the site owner to create your client account.", 403);
    if (!env.ADMIN_SETUP_CODE || !equalText(String(body.adminCode || ""), env.ADMIN_SETUP_CODE)) return err("The one-time owner setup code is required.", 403);
    const role = "admin";
    const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
    const hash = await passHash(password, salt);
    const now = Date.now();
    try {
      const ins = await env.DB.prepare("INSERT INTO users(email,salt,password_hash,role,created_at) VALUES(?,?,?,?,?)").bind(email, salt, hash, role, now).run();
      const user2 = { id: ins.meta.last_row_id, email, role };
      return json({ user: user2 }, 201, { "Set-Cookie": cookieHeader(await createSession(user2, env)) });
    } catch (_) {
      return err("An account with this email already exists.", 409);
    }
  }
  if (method === "POST" && path === "/api/login") {
    let body;
    try {
      body = await readJson(request, 2e4);
    } catch (e) {
      return err(e.message);
    }
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    if (email.length > 320 || password.length > 128) return err("Email or password is not valid.", 400);
    const user2 = await env.DB.prepare("SELECT id,email,role,salt,password_hash FROM users WHERE email=? COLLATE NOCASE LIMIT 1").bind(email).first();
    if (!user2 || !equalText(await passHash(password, user2.salt), user2.password_hash)) return err("Email or password is incorrect.", 401);
    const safe = { id: user2.id, email: user2.email, role: user2.role };
    return json({ user: safe }, 200, { "Set-Cookie": cookieHeader(await createSession(safe, env)) });
  }
  if (method === "POST" && path === "/api/logout") return json({ ok: true }, 200, { "Set-Cookie": cookieHeader("", true) });
  if (method === "GET" && path === "/api/qr") {
    const code = url.searchParams.get("code") || "";
    if (!codeOk(code)) return err("Invalid short code.");
    const link = await getLink(env, code);
    if (!usable(link)) return err("Link is unavailable.", 404);
    const svg = await import_qrcode.default.toString((env.APP_ORIGIN || APP_ORIGIN) + "/" + encodeURIComponent(link.code), { type: "svg", margin: 1, width: 240 });
    return new Response(svg, { headers: { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "public, max-age=3600", "X-Content-Type-Options": "nosniff" } });
  }
  const adMatch = path.match(/^\/api\/ad\/([A-Za-z0-9_-]{3,32})$/);
  if (method === "GET" && adMatch) {
    const link = await getLink(env, adMatch[1]);
    if (!usable(link) || !link.monetize) return new Response(null, { status: 404 });
    const settings = await env.DB.prepare("SELECT enabled,placement_html FROM ad_settings WHERE id=1").first();
    if (!settings?.enabled || !String(settings.placement_html || "").trim()) return new Response(null, { status: 404 });
    const adDocument = "<!doctype html><html><head><meta charset=utf-8><meta name=referrer content=no-referrer><meta name=viewport content=width=device-width,initial-scale=1></head><body style='margin:0;min-height:100vh;display:grid;place-items:center;background:#fff'>" + settings.placement_html + "</body></html>";
    return new Response(adDocument, { headers: { "Content-Type": "text/html; charset=utf-8", "Content-Security-Policy": "sandbox allow-scripts allow-popups; default-src https: data:; script-src 'unsafe-inline' 'unsafe-eval' https:; style-src 'unsafe-inline' https:; img-src https: data:; frame-src https:; connect-src https:", "X-Content-Type-Options": "nosniff", "Cache-Control": "no-store" } });
  }
  const user = await requireUser(request, env);
  if (method === "GET" && path === "/api/me") return user ? json({ user }) : err("Please sign in.", 401);
  if (!user) return err("Please sign in.", 401);
  if (method === "POST" && path === "/api/admin/clients") {
    if (user.role !== "admin") return err("Administrator access is required.", 403);
    let b;
    try {
      b = await readJson(request, 2e4);
    } catch (e) {
      return err(e.message);
    }
    const username = String(b.username || "").trim().toLowerCase();
    const password = String(b.password || "");
    if (!/^[a-z0-9._-]{3,64}$/.test(username)) return err("Username must be 3\u201364 letters, numbers, dots, hyphens, or underscores.");
    if (password.length < 12 || password.length > 128) return err("Use a password between 12 and 128 characters.");
    const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
    const hash = await passHash(password, salt);
    try {
      await env.DB.prepare("INSERT INTO users(email,salt,password_hash,role,created_at) VALUES(?,?,?,'user',?)").bind(username, salt, hash, Date.now()).run();
    } catch (_) {
      return err("That username is already in use.", 409);
    }
    return json({ ok: true, username });
  }
  if (method === "GET" && path === "/api/links") {
    const r = await env.DB.prepare("SELECT id,code,destination,title,description,image_key,enabled,monetize,expires_at AS expiresAt,click_limit AS clickLimit,clicks,created_at AS createdAt FROM short_links WHERE owner_id=? ORDER BY created_at DESC LIMIT 500").bind(user.id).all();
    return json({ links: (r.results || []).map((l) => ({ ...l, enabled: !!l.enabled, monetize: !!l.monetize, imageUrl: l.image_key ? "/media/" + l.image_key : null })) });
  }
  if (method === "POST" && path === "/api/image") {
    let form;
    try {
      form = await request.formData();
    } catch (_) {
      return err("Choose an image file.");
    }
    const file = form.get("image");
    if (!file || typeof file.arrayBuffer !== "function") return err("Choose an image file.");
    if (file.size > 5 * 1024 * 1024) return err("Image must be no larger than 5 MB.");
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) return err("Only JPEG, PNG, and WEBP images are accepted.");
    const bytes = new Uint8Array(await file.arrayBuffer());
    if (!validImage(bytes, file.type)) return err("Image contents do not match the declared file type.");
    const key = crypto.randomUUID();
    await env.MEDIA.put("img/" + key, bytes, { metadata: { ownerId: String(user.id) }, httpMetadata: { contentType: file.type, cacheControl: "public, max-age=31536000, immutable" } });
    return json({ imageKey: key, imageUrl: "/media/" + key }, 201);
  }
  if (method === "POST" && path === "/api/links") {
    let b;
    try {
      b = await readJson(request, 3e4);
    } catch (e) {
      return err(e.message);
    }
    const destination = validDestination(b.destination);
    if (!destination) return err("Use a valid HTTP or HTTPS destination URL without embedded credentials.");
    let code = String(b.code || "").trim();
    if (!code) code = Array.from(crypto.getRandomValues(new Uint8Array(7)), (x) => "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"[x % 62]).join("");
    if (!codeOk(code)) return err("Alias must use 3\u201332 letters, numbers, hyphens, or underscores.");
    const title = String(b.title || new URL(destination).hostname).trim().slice(0, 200) || new URL(destination).hostname;
    const description = String(b.description || "").trim().slice(0, 500);
    const expiresAt = b.expiresAt ? new Date(b.expiresAt).getTime() : null;
    if (b.expiresAt && (!Number.isFinite(expiresAt) || expiresAt <= Date.now())) return err("Expiry must be a future date and time.");
    const clickLimit = b.clickLimit == null || b.clickLimit === "" ? null : Number(b.clickLimit);
    if (clickLimit != null && (!Number.isInteger(clickLimit) || clickLimit < 1 || clickLimit > 1e9)) return err("Click limit must be a positive whole number.");
    const imageKey = await updateOwnerImage(env, user.id, b.imageKey);
    if (imageKey === false) return err("Preview image does not belong to this account.", 403);
    const id = crypto.randomUUID(), now = Date.now();
    try {
      await env.DB.prepare("INSERT INTO short_links(id,owner_id,code,destination,title,description,image_key,enabled,monetize,expires_at,click_limit,clicks,created_at,updated_at) VALUES(?,?,?,?,?,?,?,1,?,?,?,?,?,?)").bind(id, user.id, code, destination, title, description, imageKey, b.monetize === false ? 0 : 1, expiresAt, clickLimit, 0, now, now).run();
    } catch (_) {
      return err("That short alias is already in use. Choose another one.", 409);
    }
    const link = await env.DB.prepare("SELECT id,code,destination,title,description,image_key,enabled,monetize,expires_at AS expiresAt,click_limit AS clickLimit,clicks,created_at AS createdAt FROM short_links WHERE id=?").bind(id).first();
    return json({ link: { ...link, enabled: !!link.enabled, monetize: !!link.monetize, imageUrl: link.image_key ? "/media/" + link.image_key : null } }, 201);
  }
  const linkMatch = path.match(/^\/api\/links\/([a-f0-9-]{36})$/i);
  if (linkMatch && method === "PATCH") {
    let b;
    try {
      b = await readJson(request, 3e4);
    } catch (e) {
      return err(e.message);
    }
    const link = await env.DB.prepare("SELECT * FROM short_links WHERE id=? AND owner_id=?").bind(linkMatch[1], user.id).first();
    if (!link) return err("Link not found.", 404);
    const fields = [];
    const values = [];
    if (b.destination !== void 0) {
      const d = validDestination(b.destination);
      if (!d) return err("Use a valid HTTP or HTTPS destination URL without embedded credentials.");
      fields.push("destination=?");
      values.push(d);
    }
    if (b.code !== void 0) {
      const c = String(b.code).trim();
      if (!codeOk(c)) return err("Alias must use 3\u201332 letters, numbers, hyphens, or underscores.");
      fields.push("code=?");
      values.push(c);
    }
    if (b.title !== void 0) fields.push("title=?"), values.push(String(b.title).trim().slice(0, 200) || "Link");
    if (b.description !== void 0) fields.push("description=?"), values.push(String(b.description).trim().slice(0, 500));
    if (b.enabled !== void 0) fields.push("enabled=?"), values.push(b.enabled ? 1 : 0);
    if (b.monetize !== void 0) fields.push("monetize=?"), values.push(b.monetize ? 1 : 0);
    if (b.expiresAt !== void 0) {
      const x = b.expiresAt ? new Date(b.expiresAt).getTime() : null;
      if (b.expiresAt && (!Number.isFinite(x) || x <= Date.now())) return err("Expiry must be a future date and time.");
      fields.push("expires_at=?");
      values.push(x);
    }
    if (b.clickLimit !== void 0) {
      const n = b.clickLimit == null || b.clickLimit === "" ? null : Number(b.clickLimit);
      if (n != null && (!Number.isInteger(n) || n < 1 || n > 1e9)) return err("Click limit must be a positive whole number.");
      fields.push("click_limit=?");
      values.push(n);
    }
    if (b.imageKey !== void 0) {
      const imageKey = await updateOwnerImage(env, user.id, b.imageKey);
      if (imageKey === false) return err("Preview image does not belong to this account.", 403);
      fields.push("image_key=?");
      values.push(imageKey);
    }
    if (!fields.length) return err("No changes supplied.");
    fields.push("updated_at=?");
    values.push(Date.now());
    values.push(link.id, user.id);
    try {
      await env.DB.prepare("UPDATE short_links SET " + fields.join(",") + " WHERE id=? AND owner_id=?").bind(...values).run();
    } catch (_) {
      return err("That alias is already in use.", 409);
    }
    return json({ ok: true });
  }
  if (linkMatch && method === "DELETE") {
    const existing = await env.DB.prepare("SELECT image_key FROM short_links WHERE id=? AND owner_id=?").bind(linkMatch[1], user.id).first();
    if (!existing) return err("Link not found.", 404);
    await env.DB.prepare("DELETE FROM short_links WHERE id=? AND owner_id=?").bind(linkMatch[1], user.id).run();
    if (existing.image_key) ctx.waitUntil(env.MEDIA.delete("img/" + existing.image_key));
    return json({ ok: true });
  }
  if (method === "GET" && path === "/api/analytics") {
    const [total, recent, days, devices, browsers, top] = await Promise.all([
      env.DB.prepare("SELECT COUNT(*) AS n FROM click_events e JOIN short_links l ON l.id=e.link_id WHERE l.owner_id=?").bind(user.id).first(),
      env.DB.prepare("SELECT COUNT(*) AS n FROM click_events e JOIN short_links l ON l.id=e.link_id WHERE l.owner_id=? AND e.created_at>=?").bind(user.id, Date.now() - 30 * 864e5).first(),
      env.DB.prepare("SELECT strftime('%Y-%m-%d',e.created_at/1000,'unixepoch') AS day,COUNT(*) AS count FROM click_events e JOIN short_links l ON l.id=e.link_id WHERE l.owner_id=? AND e.created_at>=? GROUP BY day ORDER BY day").bind(user.id, Date.now() - 14 * 864e5).all(),
      env.DB.prepare("SELECT e.device,COUNT(*) AS count FROM click_events e JOIN short_links l ON l.id=e.link_id WHERE l.owner_id=? GROUP BY e.device ORDER BY count DESC").bind(user.id).all(),
      env.DB.prepare("SELECT e.browser,COUNT(*) AS count FROM click_events e JOIN short_links l ON l.id=e.link_id WHERE l.owner_id=? GROUP BY e.browser ORDER BY count DESC").bind(user.id).all(),
      env.DB.prepare("SELECT l.id,l.code,l.title,l.destination,l.clicks,l.enabled,l.monetize,l.expires_at AS expiresAt,l.click_limit AS clickLimit,COUNT(e.id) AS visits FROM short_links l LEFT JOIN click_events e ON e.link_id=l.id WHERE l.owner_id=? GROUP BY l.id ORDER BY visits DESC LIMIT 10").bind(user.id).all()
    ]);
    const pct = (rows) => {
      const max = Math.max(1, ...(rows.results || []).map((r) => Number(r.count)));
      return (rows.results || []).map((r) => ({ ...r, percent: Math.round(Number(r.count) * 100 / max) }));
    };
    const dayMap = new Map((days.results || []).map((x) => [x.day, Number(x.count)]));
    const daily = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date(Date.now() - i * 864e5);
      const key = d.toISOString().slice(0, 10);
      daily.push({ day: key.slice(5), count: dayMap.get(key) || 0 });
    }
    return json({ total: Number(total?.n || 0), recent: Number(recent?.n || 0), days: daily, devices: pct(devices), browsers: pct(browsers), topLinks: top.results || [] });
  }
  if (path === "/api/admin/settings" && (method === "GET" || method === "POST")) {
    if (user.role !== "admin") return err("Administrator access is required.", 403);
    if (method === "GET") {
      const s = await env.DB.prepare("SELECT enabled,countdown_seconds AS countdownSeconds,placement_html AS placementHtml FROM ad_settings WHERE id=1").first();
      return json({ settings: { ...s, enabled: !!s.enabled } });
    }
    let b;
    try {
      b = await readJson(request, 3e4);
    } catch (e) {
      return err(e.message);
    }
    const sec = Number(b.countdownSeconds);
    const html = String(b.placementHtml || "");
    if (!Number.isInteger(sec) || sec < 0 || sec > 60) return err("Countdown must be between 0 and 60 seconds.");
    if (html.length > 2e4) return err("Placement HTML must be 20,000 characters or fewer.");
    await env.DB.prepare("UPDATE ad_settings SET enabled=?,countdown_seconds=?,placement_html=?,updated_at=? WHERE id=1").bind(b.enabled ? 1 : 0, sec, html, Date.now()).run();
    return json({ ok: true });
  }
  return err("API route not found.", 404);
}
async function shortLinkPage(request, env, link) {
  const ua = request.headers.get("User-Agent") || "";
  const url = new URL(request.url);
  const origin = env.APP_ORIGIN || APP_ORIGIN;
  if (!usable(link)) return noLink();
  const title = escapeHtml(link.title);
  const targetHost = escapeHtml(new URL(link.destination).hostname);
  const description = escapeHtml(link.description || "This short link redirects to " + targetHost + ".");
  const canonical = origin + "/" + encodeURIComponent(link.code);
  const image = link.image_key ? origin + "/media/" + encodeURIComponent(link.image_key) : "";
  const ogImage = image ? '<meta property="og:image" content="' + escapeHtml(image) + '"><meta name="twitter:image" content="' + escapeHtml(image) + '">' : "";
  const meta = '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + title + '</title><meta name="description" content="' + description + '"><link rel="canonical" href="' + canonical + '"><meta property="og:title" content="' + title + '"><meta property="og:description" content="' + description + '"><meta property="og:url" content="' + canonical + '"><meta property="og:type" content="website">' + ogImage + '<meta name="twitter:card" content="' + (image ? "summary_large_image" : "summary") + '"><meta name="twitter:title" content="' + title + '"><meta name="twitter:description" content="' + description + '"><meta name="robots" content="noindex,nofollow">';
  if (BOT_RE.test(ua)) return page('<!doctype html><html lang="en"><head>' + meta + "</head><body><main><h1>" + title + "</h1><p>" + description + '</p><p>Redirect link. Destination: <a href="' + escapeHtml(link.destination) + '">' + targetHost + "</a></p></main></body></html>", 200, { "Cache-Control": "public, max-age=60, stale-while-revalidate=300", "X-Robots-Tag": "noindex" });
  let settings = null;
  if (link.monetize) settings = await env.DB.prepare("SELECT enabled,countdown_seconds AS countdownSeconds,placement_html AS placementHtml FROM ad_settings WHERE id=1").first();
  const hasAd = !!settings?.enabled && !!String(settings?.placementHtml || "").trim();
  const seconds = hasAd ? Number(settings.countdownSeconds) : 0;
  const ad = hasAd ? '<iframe title="Advertisement" src="/api/ad/' + encodeURIComponent(link.code) + '" sandbox="allow-scripts allow-popups" referrerpolicy="no-referrer" style="display:block;width:100%;min-height:150px;border:1px solid #e6ebe8;border-radius:10px;background:#fff;margin:14px 0"></iframe>' : "";
  const disclosure = hasAd ? "This link is supported by advertising. You do not need to click any advertisement to continue." : link.monetize ? "No ad placement is configured, so no ad is shown. Continue when ready." : "This link redirects to the destination shown below.";
  const html = '<!doctype html><html lang="en"><head>' + meta + '<style>body{margin:0;background:#f5f7f6;color:#17231f;font:16px system-ui,-apple-system,sans-serif}.wrap{max-width:680px;margin:8vh auto;padding:24px}.card{background:white;border:1px solid #e0e9e4;border-radius:22px;padding:32px;box-shadow:0 16px 48px #183a2910}.brand{color:#13865d;font-weight:800;font-size:18px}h1{font-size:32px;letter-spacing:-1px;margin:28px 0 8px}.disclosure{background:#eff8f3;padding:16px;border-radius:12px;margin:22px 0}.dest{overflow-wrap:anywhere;color:#49665a}.button{display:inline-block;background:#13865d;color:white;border:0;border-radius:12px;padding:14px 22px;font-weight:700;cursor:pointer}.fine{color:#697b73;font-size:13px}@media(max-width:600px){.wrap{margin:3vh auto;padding:14px}.card{padding:23px}}</style></head><body><main class="wrap"><section class="card"><div class="brand">\u2197 LinkMint</div><h1>One quick step to your link</h1><p>' + description + '</p><div class="disclosure"><strong>' + (hasAd ? "Advertisement-supported redirect" : "Redirect information") + '</strong><p class="dest">Destination: ' + targetHost + "</p><p>" + disclosure + "</p></div>" + ad + (seconds ? '<p id="timer">Continue available in ' + seconds + " seconds.</p>" : "") + '<form method="post" action="/go/' + encodeURIComponent(link.code) + '"><button class="button" id="continue" ' + (seconds ? "disabled" : "") + '>Continue to destination</button></form><p class="fine">You will be sent to the destination shown above. LinkMint does not ask you to click ads.</p></section></main><script>(()=>{let n=' + seconds + ';const b=document.getElementById("continue"),t=document.getElementById("timer");if(n&&b&&t){const id=setInterval(()=>{n--;t.textContent=n>0?"Continue available in "+n+" seconds.":"You can continue now.";if(n<=0){b.disabled=false;clearInterval(id)}},1000)}})()<\/script></body></html>';
  return page(html, 200, { "Cache-Control": "no-store", "X-Robots-Tag": "noindex", "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; frame-src 'self'; form-action 'self'; base-uri 'none'; object-src 'none'" });
}
async function continueLink(request, env, ctx, code) {
  const link = await getLink(env, code);
  if (!usable(link)) return new Response("This link is unavailable or expired.", { status: 410, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
  const ua = request.headers.get("User-Agent") || "";
  if (BOT_RE.test(ua)) return new Response("Redirect is available to people using this link.", { status: 403, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const minute = Math.floor(Date.now() / 6e4);
  const rateKey = "rate/" + hex(await hmac(env.SESSION_SECRET, ip + "|" + minute));
  const old = Number(await env.MEDIA.get(rateKey) || 0);
  if (old >= 30) return new Response("Too many continue requests. Try again shortly.", { status: 429, headers: { "Content-Type": "text/plain; charset=utf-8", "Retry-After": "60" } });
  ctx.waitUntil(env.MEDIA.put(rateKey, String(old + 1), { expirationTtl: 120 }));
  const day = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const visitHash = hex(await hmac(env.SESSION_SECRET, day + "|" + ip + "|" + ua.slice(0, 240)));
  const bucket = Math.floor(Date.now() / 9e5);
  const prior = await env.DB.prepare("SELECT id FROM click_events WHERE link_id=? AND visitor_hash=? AND window_bucket=? LIMIT 1").bind(link.id, visitHash, bucket).first();
  if (!prior) {
    const up = await env.DB.prepare("UPDATE short_links SET clicks=clicks+1,updated_at=? WHERE id=? AND enabled=1 AND (expires_at IS NULL OR expires_at>?) AND (click_limit IS NULL OR clicks<click_limit)").bind(Date.now(), link.id, Date.now()).run();
    if (!up.meta || Number(up.meta.changes) < 1) return new Response("This link has reached its limit or is no longer available.", { status: 410, headers: { "Content-Type": "text/plain; charset=utf-8" } });
    let referrer = null;
    try {
      const r = request.headers.get("Referer");
      referrer = r ? new URL(r).hostname.slice(0, 200) : null;
    } catch (_) {
    }
    await env.DB.prepare("INSERT OR IGNORE INTO click_events(link_id,visitor_hash,window_bucket,device,browser,referrer,country,created_at) VALUES(?,?,?,?,?,?,?,?)").bind(link.id, visitHash, bucket, deviceOf(ua), browserOf(ua), referrer, request.cf?.country || null, Date.now()).run();
  }
  return Response.redirect(link.destination, 303);
}
async function getImage(request, env, key) {
  if (!/^[a-f0-9-]{36}$/.test(key)) return new Response("Not found", { status: 404 });
  const obj = await env.MEDIA.get("img/" + key);
  if (!obj) return new Response("Not found", { status: 404 });
  const headers = new Headers({ "X-Content-Type-Options": "nosniff", "Cache-Control": "public, max-age=31536000, immutable", "Cross-Origin-Resource-Policy": "same-origin" });
  obj.writeHttpMetadata(headers);
  return new Response(obj.body, { headers });
}
var worker_default = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;
    try {
      if (path === "/api/health") return json({ ok: true, service: "linkmint", database: "cloudflare-d1", storage: "cloudflare-kv" });
      if (path.startsWith("/api/")) return await apiRoutes(request, env, ctx, url);
      const media = path.match(/^\/media\/([a-f0-9-]{36})$/i);
      if (media && request.method === "GET") return await getImage(request, env, media[1]);
      const go = path.match(/^\/go\/([A-Za-z0-9_-]{3,32})$/);
      if (go && request.method === "POST") return await continueLink(request, env, ctx, go[1]);
      if (path === "/" && request.method === "GET") return page(APP_HTML);
      if (path === "/privacy" && request.method === "GET") return page(APP_HTML);
      if (path === "/terms" && request.method === "GET") return page(APP_HTML);
      if (path === "/robots.txt") return new Response("User-agent: *\nDisallow: /\n", { headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" } });
      if (path === "/favicon.ico") return new Response(null, { status: 204 });
      if (request.method === "GET") {
        const code = decodeURIComponent(path.slice(1));
        if (!codeOk(code) || RESERVED.has(code.toLowerCase())) return noLink();
        const link = await getLink(env, code);
        if (!usable(link)) return noLink();
        return await shortLinkPage(request, env, link);
      }
      return new Response("Method not allowed", { status: 405, headers: { Allow: "GET,POST,PATCH,DELETE,OPTIONS" } });
    } catch (error) {
      console.error("LinkMint request failed", error);
      if (path.startsWith("/api/")) return err("The service is temporarily unavailable.", 503);
      return new Response("The service is temporarily unavailable.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
    }
  }
};
export {
  worker_default as default
};
