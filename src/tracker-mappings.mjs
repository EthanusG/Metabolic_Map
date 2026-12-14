// Generated from curated MetAMDB and Recon 3D records and verified reaction edits by tools/build-tracker-mappings.py.
// See https://doi.org/10.3390/metabo12020122
export const trackerMappings = {
  gk: {source: 1872,
    before: {
      "glc": {"atoms": [7, 1, 2, 12, 6, 11, 5, 10, 4, 9, 3, 8], "changes": {}, "bonds": [[1, 7], [1, 2], [2, 12], [6, 12], [6, 11], [5, 6], [5, 10], [4, 5], [4, 9], [3, 4], [3, 8], [2, 3]]},
    },
    after: {
      "g6p": {"atoms": [null, null, null, null, 7, 1, 2, 12, 6, 11, 5, 10, 4, 9, 3, 8], "changes": {"3": "formed"}, "bonds": [[1, 7], [1, 2], [2, 12], [6, 12], [6, 11], [5, 6], [5, 10], [4, 5], [4, 9], [3, 4], [3, 8], [2, 3]]},
    },
  },
  pgi: {source: 396,
    before: {
      "g6p": {"atoms": [null, 16, null, null, 14, 1, 2, 15, 6, 10, 5, 9, 4, 8, 3, 7], "changes": {"7": "broken"}, "bonds": [[14, 16], [1, 14], [1, 2], [2, 15], [6, 10], [5, 6], [5, 9], [4, 5], [4, 8], [3, 4], [3, 7], [2, 3]]},
    },
    after: {
      "f6p": {"atoms": [null, 16, null, null, 14, 1, 2, 15, 5, 9, 6, 10, 4, 8, 3, 7], "changes": {"7": "formed"}, "bonds": [[14, 16], [1, 14], [1, 2], [2, 15], [5, 9], [5, 6], [6, 10], [4, 5], [4, 8], [3, 4], [3, 7], [2, 3]]},
    },
  },
  pfk: {source: 1849,
    before: {
      "f6p": {"atoms": [null, 47, null, null, 45, 32, 34, 46, 37, 41, 33, 38, 36, 40, 35, 39], "changes": {}, "bonds": [[45, 47], [32, 45], [32, 34], [34, 46], [37, 46], [37, 41], [33, 37], [33, 38], [36, 37], [36, 40], [35, 36], [35, 39], [34, 35]]},
    },
    after: {
      "fbp": {"atoms": [null, 47, null, null, 45, 32, 34, 46, 37, 41, 33, 38, null, null, null, null, 36, 40, 35, 39], "changes": {"11": "formed"}, "bonds": [[45, 47], [32, 45], [32, 34], [34, 46], [37, 46], [37, 41], [33, 37], [33, 38], [36, 37], [36, 40], [35, 36], [35, 39], [34, 35]]},
    },
  },
  ald: {source: 918,
    before: {
      "fbp": {"atoms": [null, 19, null, null, 16, 1, 3, 18, 6, null, 2, 17, 20, null, null, null, 5, 8, 4, 7], "changes": {"7": "broken", "17": "broken", "18": "order"}, "bonds": [[16, 19], [1, 16], [1, 3], [3, 18], [2, 6], [2, 17], [17, 20], [5, 6], [5, 8], [3, 4]]},
    },
    after: {
      "gap": {"atoms": [4, 7, 3, 18, 1, 16, 19, null, null, null], "changes": {"0": "order"}, "bonds": [[3, 4], [3, 18], [1, 3], [1, 16], [16, 19]]},
      "dhap": {"atoms": [null, 6, 5, 8, 2, 17, 20, null, null, null], "changes": {}, "bonds": [[5, 6], [5, 8], [2, 6], [2, 17], [17, 20]]},
    },
  },
  tpi: {source: 274,
    before: {
      "dhap": {"atoms": [5, 3, 1, 4, 2, 9, 10, null, null, null], "changes": {"0": "order", "2": "order"}, "bonds": [[1, 3], [2, 3], [2, 9], [9, 10]]},
    },
    after: {
      "gap": {"atoms": [1, 4, 3, 5, 2, 9, 10, null, null, null], "changes": {"0": "order", "2": "order"}, "bonds": [[1, 3], [2, 3], [2, 9], [9, 10]]},
    },
  },
  gapdh: {source: 46,
    before: {
      "gap": {"atoms": [1, 4, 3, 5, 2, 9, 10, null, null, null], "changes": {}, "bonds": [[1, 4], [1, 3], [3, 5], [2, 3], [2, 9], [9, 10]]},
    },
    after: {
      "bpg": {"atoms": [4, 1, null, null, null, null, null, 3, 5, 2, 9, 10, null, null, null], "changes": {"1": "formed"}, "bonds": [[1, 4], [1, 3], [3, 5], [2, 3], [2, 9], [9, 10]]},
    },
  },
  pgk: {source: 1925,
    before: {
      "bpg": {"atoms": [null, 34, null, null, null, null, null, 33, 35, 32, 41, 42, null, null, null], "changes": {"2": "broken"}, "bonds": [[33, 34], [33, 35], [32, 33], [32, 41], [41, 42]]},
    },
    after: {
      "pg3": {"atoms": [null, 34, null, 33, 35, 32, 41, 42, null, null, null], "changes": {}, "bonds": [[33, 34], [33, 35], [32, 33], [32, 41], [41, 42]]},
    },
  },
  pgm: {source: 189,
    before: {
      "pg3": {"atoms": [null, 3, null, 2, 10, 1, 4, null, null, null, null], "changes": {"6": "broken"}, "bonds": [[2, 3], [2, 10], [1, 2], [1, 4]]},
    },
    after: {
      "pg2": {"atoms": [null, 3, null, 2, 1, 4, 10, null, null, null, null], "changes": {"6": "formed"}, "bonds": [[2, 3], [1, 2], [1, 4], [2, 10]]},
    },
  },
  eno: {source: 883,
    before: {
      "pg2": {"atoms": [null, 3, null, 2, 1, null, 10, 11, null, null, null], "changes": {"3": "order", "4": "broken"}, "bonds": [[2, 3], [2, 10], [10, 11]]},
    },
    after: {
      "pep": {"atoms": [1, 2, 10, 11, null, null, null, 3, null, null], "changes": {"0": "order"}, "bonds": [[2, 10], [10, 11], [2, 3]]},
    },
  },
  pk: {source: 1890,
    before: {
      "pep": {"atoms": [32, 33, 35, null, null, null, null, 34, null, null], "changes": {"0": "order", "1": "order", "2": "broken"}, "bonds": [[33, 34]]},
    },
    after: {
      "pyr": {"atoms": [32, 33, 35, 34, null, null], "changes": {"0": "order", "1": "order"}, "bonds": [[33, 34]]},
    },
  },
  ldh: {source: 625,
    terms: {"h": -1, "lac": 1, "nad": 1, "nadh": -1, "pyr": -1},
    before: {
      "pyr": {"atoms": [1, 2, 4, 3, null, null], "changes": {"1": "order"}, "bonds": [[1, 2], [2, 3]]},
    },
    after: {
      "lac": {"atoms": [1, 2, 4, 3, null, null], "changes": {"1": "order"}, "bonds": [[1, 2], [2, 3]]},
    },
  },
  aco: {source: 1365,
    terms: {"aconitate": 1, "cit": -1, "h2o": 1},
    before: {
      "cit": {"atoms": [null, null, null, null, 6, null, null, null, null, null, 5, null, null], "changes": {"4": "broken"}, "bonds": [[5, 6]]},
    },
    after: {
      "aconitate": {"atoms": [null, null, null, null, 6, null, null, null, null, 5, null, null], "changes": {"3": "order"}, "bonds": [[5, 6]]},
    },
  },
  acoHydrate: {source: 4935,
    terms: {"aconitate": -1, "h2o": -1, "icit": 1},
    before: {
      "aconitate": {"atoms": [null, 6, null, 4, 2, 1, 3, null, null, 5, null, null], "changes": {"3": "order"}, "bonds": [[4, 6], [1, 2], [1, 3], [2, 5]]},
    },
    after: {
      "icit": {"atoms": [null, 3, null, 1, 2, 5, null, null, 4, null, 6, null, null], "changes": {"7": "order"}, "bonds": [[1, 3], [1, 2], [2, 5], [4, 6]]},
    },
  },
  idh: {source: 635,
    terms: {"akg": 1, "co2": 1, "icit": -1, "nad": -1, "nadh": 1},
    before: {
      "icit": {"atoms": [null, 3, null, 1, 2, 5, null, null, 4, 9, 6, null, null], "changes": {"4": "broken", "8": "order"}, "bonds": [[1, 3], [1, 2], [2, 4], [4, 6]]},
    },
    after: {
      "akg": {"atoms": [null, 3, null, 1, 2, 4, 9, 6, null, null], "changes": {"5": "order"}, "bonds": [[1, 3], [1, 2], [2, 4], [4, 6]]},
      "co2": {"atoms": [null, 5, null], "changes": {}, "bonds": []},
    },
  },
  mdh: {source: 632,
    terms: {"h": 1, "mal": -1, "nad": -1, "nadh": 1, "oaa": 1},
    before: {
      "mal": {"atoms": [null, 3, null, 1, 2, 5, 4, null, null], "changes": {"4": "order"}, "bonds": [[1, 3], [1, 2], [2, 4]]},
    },
    after: {
      "oaa": {"atoms": [null, 3, null, 1, 2, 5, 4, null, null], "changes": {"4": "order"}, "bonds": [[1, 3], [1, 2], [2, 4]]},
    },
  },
  pc: {source: 129,
    terms: {"adp": 1, "atp": -1, "h": 1, "hco3": -1, "oaa": 1, "pi": 1, "pyr": -1},
    before: {
      "pyr": {"atoms": [32, 33, 35, 34, null, null], "changes": {}, "bonds": [[32, 33], [33, 35], [33, 34]]},
      "hco3": {"atoms": [null, 38, null, null], "changes": {}, "bonds": []},
    },
    after: {
      "oaa": {"atoms": [null, 38, null, 32, 33, 35, 34, null, null], "changes": {"2": "formed"}, "bonds": [[32, 33], [33, 35], [33, 34]]},
    },
  },
  pgd: {source: 639,
    terms: {"co2": 1, "nadp": -1, "nadph": 1, "pgn": -1, "ru5p": 1},
    before: {
      "pgn": {"atoms": [null, 6, null, 5, 10, 4, 9, 3, 8, 2, 7, 1, 16, 17, null, null, null], "changes": {"2": "broken", "5": "order"}, "bonds": [[5, 10], [4, 5], [3, 4], [3, 8], [2, 3], [2, 7], [1, 2], [1, 16], [16, 17]]},
    },
    after: {
      "ru5p": {"atoms": [9, 4, 5, 10, 3, 8, 2, 7, 1, 16, 17, null, null, null], "changes": {"0": "order"}, "bonds": [[4, 5], [5, 10], [3, 4], [3, 8], [2, 3], [2, 7], [1, 2], [1, 16], [16, 17]]},
      "co2": {"atoms": [null, 6, null], "changes": {}, "bonds": []},
    },
  },
  rpi: {source: 395,
    terms: {"r5p": 1, "ru5p": -1},
    before: {
      "ru5p": {"atoms": [7, 4, 5, 8, 3, 6, 2, 13, 1, 12, 14, null, null, null], "changes": {"0": "order"}, "bonds": [[4, 5], [5, 8], [3, 4], [3, 6], [2, 3], [2, 13], [1, 2], [1, 12], [12, 14]]},
    },
    after: {
      "r5p": {"atoms": [null, 14, null, null, 12, 1, 2, 13, 5, 8, 4, 7, 3, 6], "changes": {"7": "formed", "10": "order"}, "bonds": [[12, 14], [1, 12], [1, 2], [2, 13], [5, 8], [4, 5], [3, 4], [3, 6], [2, 3]]},
    },
  },
  ass1: {source: 112,
    terms: {"amp": 1, "argininosuc": 1, "asp": -1, "atp": -1, "citrulline": -1, "h": 1, "ppi": 1},
    before: {
      "citrulline": {"atoms": [48, 46, null, 49, 43, 41, 42, 44, 47, 45, null, null], "changes": {"0": "order", "1": "broken"}, "bonds": [[46, 49], [43, 49], [41, 43], [41, 42], [42, 44], [44, 47], [44, 45]]},
      "asp": {"atoms": [5, 2, 1, 3, null, null, 4, null, null], "changes": {}, "bonds": [[2, 5], [1, 2], [1, 3], [2, 4]]},
    },
    after: {
      "argininosuc": {"atoms": [48, 46, 49, 43, 41, 42, 44, 47, 45, null, null, 5, 2, 1, 3, null, null, 4, null, null], "changes": {"0": "order", "10": "formed"}, "bonds": [[46, 49], [43, 49], [41, 43], [41, 42], [42, 44], [44, 47], [44, 45], [2, 5], [1, 2], [1, 3], [2, 4]]},
    },
  },
  asl: {source: 911,
    terms: {"arg": 1, "argininosuc": -1, "fum": 1},
    before: {
      "argininosuc": {"atoms": [12, 10, 13, 3, 1, 2, 5, 11, 8, null, null, 14, null, null, null, null, null, null, null, null], "changes": {"11": "broken", "12": "order"}, "bonds": [[10, 12], [10, 13], [3, 13], [1, 3], [1, 2], [2, 5], [5, 11], [5, 8], [10, 14]]},
    },
    after: {
      "arg": {"atoms": [14, 10, 12, 13, 3, 1, 2, 5, 11, 8, null, null], "changes": {}, "bonds": [[10, 14], [10, 12], [10, 13], [3, 13], [1, 3], [1, 2], [2, 5], [5, 11], [5, 8]]},
      "fum": {"atoms": [null, null, null, null, null, null, null, null], "changes": {}, "bonds": []},
    },
  },
  phgdh: {source: 665,
    terms: {"h": 1, "nad": -1, "nadh": 1, "pg3": -1, "phosphohydroxypyruvate": 1},
    before: {
      "pg3": {"atoms": [null, 3, null, 2, 4, 1, 10, 11, null, null, null], "changes": {"3": "order"}, "bonds": [[2, 3], [1, 2], [1, 10], [10, 11]]},
    },
    after: {
      "phosphohydroxypyruvate": {"atoms": [null, 3, null, 2, 4, 1, 10, 11, null, null, null], "changes": {"3": "order"}, "bonds": [[2, 3], [1, 2], [1, 10], [10, 11]]},
    },
  },
  pgmut: {source: 198,
    terms: {"g1p": 1, "g6p": -1},
    before: {
      "g6p": {"atoms": [null, null, null, null, 15, 6, 5, 10, 1, 7, 2, 14, 3, 8, 4, 9], "changes": {"7": "broken"}, "bonds": [[6, 15], [5, 6], [5, 10], [1, 7], [1, 2], [2, 14], [2, 3], [3, 8], [3, 4], [4, 9], [4, 5]]},
    },
    after: {
      "g1p": {"atoms": [null, null, null, null, 15, 6, 14, 2, 1, 7, 3, 8, 4, 9, 5, 10], "changes": {"5": "formed"}, "bonds": [[6, 15], [2, 14], [1, 2], [1, 7], [2, 3], [3, 8], [3, 4], [4, 9], [4, 5], [5, 10], [5, 6]]},
    },
  },
  cs: {source: 1547,
    terms: {"accoa": -1, "cit": 1, "coa": 1, "h": 1, "h2o": -1, "oaa": -1},
    before: {
      "oaa": {"atoms": [null, null, null, null, 2, 5, 4, null, null], "changes": {"4": "order"}, "bonds": [[2, 4]]},
      "accoa": {"atoms": [null, null, null, 60, 16, 15, 34, 23, 41, 13, 14, 35, 30, 44, 27, 43, 32, null, null, 18, 53, 59, null, null, 56, 58, null, null, 52, 17, 22, 54, 31, 39, 20, 38, 24, 28, 33, 36, 19, 37, 29, 25, 42, 26, 55, 57, null, null, null], "changes": {"2": "broken"}, "bonds": [[16, 60], [15, 16], [15, 34], [23, 34], [23, 41], [13, 23], [13, 14], [14, 35], [30, 35], [30, 44], [27, 30], [27, 43], [27, 32], [18, 32], [18, 53], [53, 59], [56, 59], [56, 58], [52, 58], [17, 52], [17, 22], [22, 54], [31, 54], [31, 39], [20, 39], [20, 38], [24, 38], [24, 28], [28, 33], [28, 36], [19, 36], [19, 37], [29, 37], [25, 31], [25, 42], [25, 26], [26, 55], [55, 57], [22, 26], [29, 39], [24, 29]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
    after: {
      "cit": {"atoms": [null, null, null, null, 2, 5, null, null, null, null, 4, null, null], "changes": {"4": "order"}, "bonds": [[2, 4]]},
      "coa": {"atoms": [null, 32, null, 18, 53, 59, null, null, 56, 58, null, null, 52, 17, 22, 54, 31, 39, 20, 38, 24, 28, 33, 36, 19, 37, 29, 25, 42, 26, 55, 57, null, null, null, 27, 43, 30, 44, 35, 14, 13, 23, 41, 34, 15, 16, 60], "changes": {}, "bonds": [[18, 32], [18, 53], [53, 59], [56, 59], [56, 58], [52, 58], [17, 52], [17, 22], [22, 54], [31, 54], [31, 39], [20, 39], [20, 38], [24, 38], [24, 28], [28, 33], [28, 36], [19, 36], [19, 37], [29, 37], [25, 31], [25, 42], [25, 26], [26, 55], [55, 57], [27, 32], [27, 43], [27, 30], [30, 44], [30, 35], [14, 35], [13, 14], [13, 23], [23, 41], [23, 34], [15, 34], [15, 16], [16, 60], [22, 26], [29, 39], [24, 29]]},
    },
  },
  fum: {source: 887,
    terms: {"fum": -1, "h2o": -1, "mal": 1},
    before: {
      "fum": {"atoms": [null, null, null, null, null, null, null, null], "changes": {}, "bonds": []},
      "h2o": {"atoms": [5], "changes": {}, "bonds": []},
    },
    after: {
      "mal": {"atoms": [null, null, null, null, null, 5, null, null, null], "changes": {"3": "order", "4": "formed"}, "bonds": []},
    },
  },
  pgls: {source: 15,
    terms: {"h": 1, "h2o": -1, "pgl": -1, "pgn": 1},
    before: {
      "pgl": {"atoms": [null, 6, null, 2, 1, 14, 16, null, null, null, 3, 7, 4, 8, 5, 9], "changes": {"2": "broken"}, "bonds": [[1, 2], [1, 14], [14, 16], [2, 3], [3, 7], [3, 4], [4, 8], [4, 5], [5, 9], [5, 6]]},
      "h2o": {"atoms": [17], "changes": {}, "bonds": []},
    },
    after: {
      "pgn": {"atoms": [null, 6, null, 5, 9, 4, 8, 3, 7, 2, 17, 1, 14, 16, null, null, null], "changes": {"9": "formed"}, "bonds": [[5, 6], [5, 9], [4, 5], [4, 8], [3, 4], [3, 7], [2, 3], [1, 2], [1, 14], [14, 16]]},
    },
  },
  rpe: {source: 203,
    terms: {"ru5p": -1, "x5p": 1},
    before: {
      "ru5p": {"atoms": [7, 3, 1, 6, 5, 9, 4, 8, 2, 13, 14, null, null, null], "changes": {}, "bonds": [[3, 7], [1, 3], [1, 6], [3, 5], [5, 9], [4, 5], [4, 8], [2, 4], [2, 13], [13, 14]]},
    },
    after: {
      "x5p": {"atoms": [7, 3, 1, 6, 5, 9, 4, 8, 2, 13, 14, null, null, null], "changes": {}, "bonds": [[3, 7], [1, 3], [1, 6], [3, 5], [5, 9], [4, 5], [4, 8], [2, 4], [2, 13], [13, 14]]},
    },
  },
  taldo: {source: 1437,
    terms: {"e4p": 1, "f6p": 1, "gap": -1, "s7p": -1},
    before: {
      "s7p": {"atoms": [20, 14, 12, 19, 16, 22, 18, 24, 17, 23, 15, 21, 13, 28, 29, null, null, null], "changes": {"0": "order", "5": "broken", "6": "order"}, "bonds": [[12, 14], [12, 19], [14, 16], [16, 22], [17, 18], [17, 23], [15, 17], [15, 21], [13, 15], [13, 28], [28, 29]]},
      "gap": {"atoms": [1, 4, 3, 5, 2, 9, 10, null, null, null], "changes": {"0": "order"}, "bonds": [[1, 3], [3, 5], [2, 3], [2, 9], [9, 10]]},
    },
    after: {
      "e4p": {"atoms": [18, 24, 17, 23, 15, 21, 13, 28, 29, null, null, null], "changes": {"0": "order"}, "bonds": [[17, 18], [17, 23], [15, 17], [15, 21], [13, 15], [13, 28], [28, 29]]},
      "f6p": {"atoms": [null, 10, null, null, 9, 2, 3, 5, 14, 20, 12, 19, 16, 22, 1, 4], "changes": {"7": "formed", "8": "order", "13": "formed", "14": "order"}, "bonds": [[9, 10], [2, 9], [2, 3], [3, 5], [12, 14], [12, 19], [14, 16], [16, 22], [1, 3]]},
    },
  },
  tkt2: {source: 5232,
    terms: {"e4p": -1, "f6p": 1, "gap": 1, "x5p": -1},
    before: {
      "e4p": {"atoms": [1, 5, 3, 6, 4, 7, 2, 11, 12, null, null, null], "changes": {"0": "order"}, "bonds": [[1, 3], [3, 6], [3, 4], [4, 7], [2, 4], [2, 11], [11, 12]]},
      "x5p": {"atoms": [20, 16, 14, 19, 18, 22, 17, 21, 15, 26, 27, null, null, null], "changes": {"0": "order", "3": "broken", "4": "order"}, "bonds": [[14, 16], [14, 19], [17, 18], [17, 21], [15, 17], [15, 26], [26, 27]]},
    },
    after: {
      "gap": {"atoms": [18, 22, 17, 21, 15, 26, 27, null, null, null], "changes": {"0": "order"}, "bonds": [[17, 18], [17, 21], [15, 17], [15, 26], [26, 27]]},
      "f6p": {"atoms": [null, 12, null, null, 11, 2, 4, 7, 16, 20, 14, 19, 1, 5, 3, 6], "changes": {"7": "formed", "8": "order", "11": "formed", "12": "order"}, "bonds": [[11, 12], [2, 11], [2, 4], [4, 7], [14, 16], [14, 19], [1, 3], [3, 6], [3, 4]]},
    },
  },
  ppat: {source: 1622,
    terms: {"gln": -1, "glu": 1, "h": 1, "h2o": -1, "ppi": 1, "pram": 1, "prpp": -1},
    before: {
      "prpp": {"atoms": [null, 24, null, null, 22, 11, 12, 23, 15, null, null, null, null, 31, null, null, null, null, 14, 18, 13, 17], "changes": {"8": "broken"}, "bonds": [[22, 24], [11, 22], [11, 12], [12, 23], [15, 23], [14, 15], [14, 18], [13, 14], [13, 17], [12, 13]]},
      "gln": {"atoms": [16, 4, null, 2, 1, 3, 6, 5, null, null], "changes": {"0": "broken"}, "bonds": [[2, 4], [1, 2], [1, 3], [3, 6], [3, 5]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
    after: {
      "pram": {"atoms": [16, 15, 23, 12, 11, 22, 24, null, null, null, 13, 17, 14, 18], "changes": {"0": "formed"}, "bonds": [[15, 23], [12, 23], [11, 12], [11, 22], [22, 24], [12, 13], [13, 17], [13, 14], [14, 18], [14, 15]]},
      "glu": {"atoms": [6, 3, 1, 2, 4, null, null, 5, null, null], "changes": {}, "bonds": [[3, 6], [1, 3], [1, 2], [2, 4], [3, 5]]},
      "ppi": {"atoms": [null, null, null, null, 31, null, null, null, null], "changes": {}, "bonds": []},
    },
  },
  gars: {source: 108,
    terms: {"adp": 1, "atp": -1, "gar": 1, "gly": -1, "h": 1, "pi": 1, "pram": -1},
    before: {
      "pram": {"atoms": [37, 36, 44, 33, 32, 43, 45, null, null, null, 34, 38, 35, 39], "changes": {}, "bonds": [[36, 37], [36, 44], [33, 44], [32, 33], [32, 43], [43, 45], [33, 34], [34, 38], [34, 35], [35, 39], [35, 36]]},
      "gly": {"atoms": [48, 46, 47, null, null], "changes": {}, "bonds": [[46, 48], [46, 47]]},
      "atp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 29, null, null, null, 6, 16, 7, 17], "changes": {"22": "broken"}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
    },
    after: {
      "gar": {"atoms": [48, 46, 47, null, 37, 36, 44, 33, 32, 43, 45, null, null, null, 34, 38, 35, 39], "changes": {"3": "formed"}, "bonds": [[46, 48], [46, 47], [36, 37], [36, 44], [33, 44], [32, 33], [32, 43], [43, 45], [33, 34], [34, 38], [34, 35], [35, 39], [35, 36]]},
      "adp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 6, 16, 7, 17], "changes": {}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
      "pi": {"atoms": [null, 29, null, null, null], "changes": {}, "bonds": []},
    },
  },
  airc: {source: 488,
    terms: {"air": -1, "cair": 1, "co2": -1, "h": 1},
    before: {
      "air": {"atoms": [10, 7, 4, 11, 2, 12, 8, 21, 3, 1, 20, 22, null, null, null, 5, 13, 6, 14], "changes": {}, "bonds": [[7, 10], [4, 7], [4, 11], [2, 11], [2, 12], [8, 12], [8, 21], [3, 21], [1, 3], [1, 20], [20, 22], [3, 5], [5, 13], [5, 6], [6, 14], [7, 12], [6, 8]]},
      "co2": {"atoms": [null, 9, null], "changes": {}, "bonds": []},
    },
    after: {
      "cair": {"atoms": [10, 7, 4, 9, null, null, 11, 2, 12, 8, 21, 3, 1, 20, 22, null, null, null, 5, 13, 6, 14], "changes": {"2": "formed"}, "bonds": [[7, 10], [4, 7], [4, 11], [2, 11], [2, 12], [8, 12], [8, 21], [3, 21], [1, 3], [1, 20], [20, 22], [3, 5], [5, 13], [5, 6], [6, 14], [7, 12], [6, 8]]},
    },
  },
  amp5nt: {source: 5867,
    terms: {"adenosine": 1, "amp": -1, "h2o": -1, "pi": 1},
    before: {
      "amp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 22, 4, 1, 21, 23, null, null, null, 6, 16, 7, 17], "changes": {"14": "broken"}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 22], [4, 22], [1, 4], [1, 21], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
    after: {
      "adenosine": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 22, 4, 1, 21, 6, 16, 7, 17], "changes": {}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 22], [4, 22], [1, 4], [1, 21], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
      "pi": {"atoms": [null, 23, null, null, null], "changes": {}, "bonds": []},
    },
  },
  cad3: {source: 444,
    terms: {"casp": -1, "dhor": 1, "h": -1, "h2o": 1},
    before: {
      "casp": {"atoms": [7, 5, 11, 6, 2, 1, 3, null, null, 4, null, null], "changes": {}, "bonds": [[5, 7], [5, 11], [5, 6], [2, 6], [1, 2], [1, 3], [2, 4]]},
    },
    after: {
      "dhor": {"atoms": [null, 3, 1, 2, 4, null, null, 6, 5, 11, 7], "changes": {"10": "formed"}, "bonds": [[1, 3], [1, 2], [2, 4], [2, 6], [5, 6], [5, 11], [5, 7]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
  },
  ndkCTP: {source: 5414,
    terms: {"adp": 1, "atp": -1, "cdp": -1, "ctp": 1},
    before: {
      "cdp": {"atoms": [41, 36, 32, 33, 43, 39, 53, 35, 34, 52, 56, null, null, 54, 55, null, null, null, 37, 44, 38, 45, 40, 46, 42], "changes": {}, "bonds": [[36, 41], [32, 36], [32, 33], [33, 43], [39, 43], [39, 53], [35, 53], [34, 35], [34, 52], [52, 56], [54, 56], [54, 55], [35, 37], [37, 44], [37, 38], [38, 45], [40, 43], [40, 46], [40, 42], [36, 42], [38, 39]]},
      "atp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 29, null, null, null, 6, 16, 7, 17], "changes": {"22": "broken"}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
    },
    after: {
      "ctp": {"atoms": [41, 36, 32, 33, 43, 39, 53, 35, 34, 52, 56, null, null, 54, 55, null, null, null, 29, null, null, null, 37, 44, 38, 45, 40, 46, 42], "changes": {"17": "formed"}, "bonds": [[36, 41], [32, 36], [32, 33], [33, 43], [39, 43], [39, 53], [35, 53], [34, 35], [34, 52], [52, 56], [54, 56], [54, 55], [35, 37], [37, 44], [37, 38], [38, 45], [40, 43], [40, 46], [40, 42], [36, 42], [38, 39]]},
      "adp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 6, 16, 7, 17], "changes": {}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
    },
  },
  cmpk: {source: 5447,
    terms: {"adp": 1, "atp": -1, "cdp": 1, "cmp": -1},
    before: {
      "cmp": {"atoms": [41, 36, 32, 33, 43, 39, 51, 35, 34, 50, 52, null, null, null, 37, 44, 38, 45, 40, 46, 42], "changes": {}, "bonds": [[36, 41], [32, 36], [32, 33], [33, 43], [39, 43], [39, 51], [35, 51], [34, 35], [34, 50], [50, 52], [35, 37], [37, 44], [37, 38], [38, 45], [40, 43], [40, 46], [40, 42], [36, 42], [38, 39]]},
      "atp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 29, null, null, null, 6, 16, 7, 17], "changes": {"22": "broken"}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
    },
    after: {
      "cdp": {"atoms": [41, 36, 32, 33, 43, 39, 51, 35, 34, 50, 52, null, null, null, 29, null, null, null, 37, 44, 38, 45, 40, 46, 42], "changes": {"13": "formed"}, "bonds": [[36, 41], [32, 36], [32, 33], [33, 43], [39, 43], [39, 51], [35, 51], [34, 35], [34, 50], [50, 52], [35, 37], [37, 44], [37, 38], [38, 45], [40, 43], [40, 46], [40, 42], [36, 42], [38, 39]]},
      "adp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 6, 16, 7, 17], "changes": {}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
    },
  },
  uckC: {source: 7486,
    terms: {"adp": 1, "atp": -1, "cmp": 1, "cytidine": -1, "h": 1},
    before: {
      "cytidine": {"atoms": [41, 36, 32, 33, 43, 39, 48, 35, 34, 44, 37, 45, 38, 46, 40, 47, 42], "changes": {}, "bonds": [[36, 41], [32, 36], [32, 33], [33, 43], [39, 43], [39, 48], [35, 48], [34, 35], [34, 44], [35, 37], [37, 45], [37, 38], [38, 46], [40, 43], [40, 47], [40, 42], [36, 42], [38, 39]]},
      "atp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 29, null, null, null, 6, 16, 7, 17], "changes": {"22": "broken"}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
    },
    after: {
      "cmp": {"atoms": [41, 36, 32, 33, 43, 39, 48, 35, 34, 44, 29, null, null, null, 37, 45, 38, 46, 40, 47, 42], "changes": {"9": "formed"}, "bonds": [[36, 41], [32, 36], [32, 33], [33, 43], [39, 43], [39, 48], [35, 48], [34, 35], [34, 44], [35, 37], [37, 45], [37, 38], [38, 46], [40, 43], [40, 47], [40, 42], [36, 42], [38, 39]]},
      "adp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 6, 16, 7, 17], "changes": {}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
    },
  },
  dpys: {source: 327,
    terms: {"dhuracil": -1, "h": 1, "h2o": -1, "ncbala": 1},
    before: {
      "dhuracil": {"atoms": [null, 3, 1, 2, 5, 4, 8, 6], "changes": {"7": "broken"}, "bonds": [[1, 3], [1, 2], [2, 5], [4, 5], [4, 8], [4, 6]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
    after: {
      "ncbala": {"atoms": [6, 4, 8, 5, 2, 1, 3, null, null], "changes": {}, "bonds": [[4, 6], [4, 8], [4, 5], [2, 5], [1, 2], [1, 3]]},
    },
  },
  upb: {source: 238,
    terms: {"ammonium": 1, "bala": 1, "co2": 1, "h": -2, "h2o": -1, "ncbala": -1},
    before: {
      "ncbala": {"atoms": [5, 4, null, 6, 2, 1, 3, null, null], "changes": {"0": "broken", "2": "broken"}, "bonds": [[2, 6], [1, 2], [1, 3]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
    after: {
      "bala": {"atoms": [6, 2, 1, 3, null, null], "changes": {}, "bonds": [[2, 6], [1, 2], [1, 3]]},
      "co2": {"atoms": [null, 4, null], "changes": {}, "bonds": []},
      "ammonium": {"atoms": [5], "changes": {}, "bonds": []},
    },
  },
  deoxyAldolase: {source: 1165,
    terms: {"acetaldehyde": 1, "deoxyribose5p": -1, "gap": 1},
    before: {
      "deoxyribose5p": {"atoms": [null, 13, null, null, 11, 2, 4, 12, 5, 7, 1, 3, 6], "changes": {"7": "broken", "8": "order", "10": "broken", "11": "order"}, "bonds": [[11, 13], [2, 11], [2, 4], [4, 12], [1, 5], [3, 4]]},
    },
    after: {
      "gap": {"atoms": [3, 6, 4, 12, 2, 11, 13, null, null, null], "changes": {"0": "order"}, "bonds": [[3, 4], [4, 12], [2, 4], [2, 11], [11, 13]]},
      "acetaldehyde": {"atoms": [5, 1, 7], "changes": {"1": "order"}, "bonds": [[1, 5]]},
    },
  },
  dpysT: {source: 4826,
    terms: {"dhthymine": -1, "h": 1, "h2o": -1, "ncbai": 1},
    before: {
      "dhthymine": {"atoms": [1, 3, 2, 7, 5, 10, 6, 4, null], "changes": {"6": "broken"}, "bonds": [[1, 3], [2, 3], [2, 7], [5, 7], [5, 10], [5, 6], [3, 4]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
    after: {
      "ncbai": {"atoms": [1, 3, 2, 7, 5, 6, 10, 4, null, null], "changes": {}, "bonds": [[1, 3], [2, 3], [2, 7], [5, 7], [5, 6], [5, 10], [3, 4]]},
    },
  },
  upbT: {source: 5583,
    terms: {"ammonium": 1, "baib": 1, "co2": 1, "h": -2, "h2o": -1, "ncbai": -1},
    before: {
      "ncbai": {"atoms": [1, 3, 2, 7, 5, 6, null, 4, null, null], "changes": {"3": "broken", "4": "broken"}, "bonds": [[1, 3], [2, 3], [2, 7], [3, 4]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
    after: {
      "baib": {"atoms": [1, 3, 2, 7, 4, null, null], "changes": {}, "bonds": [[1, 3], [2, 3], [2, 7], [3, 4]]},
      "co2": {"atoms": [null, 5, null], "changes": {}, "bonds": []},
      "ammonium": {"atoms": [6], "changes": {}, "bonds": []},
    },
  },
  kinase_dadp: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/4/6.html",
    terms: {"adp": 1, "atp": -1, "dadp": -1, "datp": 1},
    before: {
      "dadp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, null, 19, 20, null, null, null, 21], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [13, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [15, 21], [2, 7], [11, 21], [6, 10]]},
    },
    after: {
      "datp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, null, 19, 20, null, null, null, null, null, null, null, 21], "changes": {"24": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [13, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [15, 21], [2, 7], [11, 21], [6, 10]]},
    },
  },
  kinase_dcdp: {source: 5415,
    terms: {"adp": 1, "atp": -1, "dcdp": -1, "dctp": 1},
    before: {
      "dcdp": {"atoms": [6, 4, 20, 24, null, null, 22, 23, null, null, null, 21, 8, 12, 2, 1, 7, 10, 11, 9, 14, 3, 5, 13], "changes": {}, "bonds": [[4, 6], [4, 20], [20, 24], [22, 24], [22, 23], [6, 21], [8, 21], [8, 12], [2, 12], [1, 2], [1, 7], [7, 10], [7, 11], [9, 11], [9, 14], [3, 8], [3, 5], [5, 13], [5, 6], [9, 12]]},
      "atp": {"atoms": [35, 32, 36, 26, 37, 33, 29, 38, 27, 39, 34, 50, 28, 25, 49, 54, null, null, 52, 55, null, null, null, 53, null, null, null, 30, 40, 31, 41], "changes": {"22": "broken"}, "bonds": [[32, 35], [32, 36], [26, 36], [26, 37], [33, 37], [29, 33], [29, 38], [27, 38], [27, 39], [34, 39], [34, 50], [28, 50], [25, 28], [25, 49], [49, 54], [52, 54], [52, 55], [28, 30], [30, 40], [30, 31], [31, 41], [29, 32], [31, 34], [33, 39]]},
    },
    after: {
      "dctp": {"atoms": [10, 7, 1, 2, 12, 8, 3, 5, 13, 6, 4, 20, 24, null, null, 22, 23, null, null, null, 53, null, null, null, 21, 9, 14, 11], "changes": {"19": "formed"}, "bonds": [[7, 10], [1, 7], [1, 2], [2, 12], [8, 12], [3, 8], [3, 5], [5, 13], [5, 6], [4, 6], [4, 20], [20, 24], [22, 24], [22, 23], [6, 21], [9, 12], [9, 14], [9, 11], [7, 11], [8, 21]]},
      "adp": {"atoms": [35, 32, 36, 26, 37, 33, 29, 38, 27, 39, 34, 50, 28, 25, 49, 54, null, null, 52, 55, null, null, null, 30, 40, 31, 41], "changes": {}, "bonds": [[32, 35], [32, 36], [26, 36], [26, 37], [33, 37], [29, 33], [29, 38], [27, 38], [27, 39], [34, 39], [34, 50], [28, 50], [25, 28], [25, 49], [49, 54], [52, 54], [52, 55], [28, 30], [30, 40], [30, 31], [31, 41], [29, 32], [31, 34], [33, 39]]},
    },
  },
  psph: {source: 5533,
    terms: {"h2o": -1, "phosphoserine": -1, "pi": 1, "ser": 1},
    before: {
      "phosphoserine": {"atoms": [4, 2, 1, 10, 11, null, null, null, 3, null, null], "changes": {"3": "broken"}, "bonds": [[2, 4], [1, 2], [1, 10], [2, 3]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
    after: {
      "ser": {"atoms": [4, 2, 1, 10, 3, null, null], "changes": {}, "bonds": [[2, 4], [1, 2], [1, 10], [2, 3]]},
      "pi": {"atoms": [null, 11, null, null, null], "changes": {}, "bonds": []},
    },
  },
  arg1: {source: 247,
    terms: {"arg": -1, "h2o": -1, "orn": 1, "urea": 1},
    before: {
      "arg": {"atoms": [null, 6, null, 10, 3, 1, 2, 4, 7, 5, null, null], "changes": {"1": "order", "2": "broken"}, "bonds": [[3, 10], [1, 3], [1, 2], [2, 4], [4, 7], [4, 5]]},
      "h2o": {"atoms": [13], "changes": {}, "bonds": []},
    },
    after: {
      "orn": {"atoms": [10, 3, 1, 2, 4, 7, 5, null, null], "changes": {}, "bonds": [[3, 10], [1, 3], [1, 2], [2, 4], [4, 7], [4, 5]]},
      "urea": {"atoms": [null, 6, null, 13], "changes": {"2": "formed"}, "bonds": []},
    },
  },
  otc: {source: 1431,
    terms: {"citrulline": 1, "cp": -1, "h": 1, "orn": -1, "pi": 1},
    before: {
      "orn": {"atoms": [6, 3, 1, 2, 4, 7, 5, null, null], "changes": {}, "bonds": [[3, 6], [1, 3], [1, 2], [2, 4], [4, 7], [4, 5]]},
      "cp": {"atoms": [11, 10, 12, null, 17, null, null, null], "changes": {"2": "broken"}, "bonds": [[10, 11], [10, 12]]},
    },
    after: {
      "citrulline": {"atoms": [11, 10, 12, 6, 3, 1, 2, 4, 7, 5, null, null], "changes": {"2": "formed"}, "bonds": [[10, 11], [10, 12], [3, 6], [1, 3], [1, 2], [2, 4], [4, 7], [4, 5]]},
      "pi": {"atoms": [null, 17, null, null, null], "changes": {}, "bonds": []},
    },
  },
  nags: {source: 1440,
    terms: {"accoa": -1, "coa": 1, "glu": -1, "h": 1, "nag": 1},
    before: {
      "glu": {"atoms": [6, 3, 1, 2, 4, null, null, 5, null, null], "changes": {}, "bonds": [[3, 6], [1, 3], [1, 2], [2, 4], [3, 5]]},
      "accoa": {"atoms": [11, 22, 41, 61, 17, 16, 35, 24, 42, 14, 15, 36, 31, 45, 28, 44, 33, null, null, 19, 54, 60, null, null, 57, 59, null, null, 53, 18, 23, 55, 32, 40, 21, 39, 25, 29, 34, 37, 20, 38, 30, 26, 43, 27, 56, 58, null, null, null], "changes": {"2": "broken"}, "bonds": [[11, 22], [22, 41], [17, 61], [16, 17], [16, 35], [24, 35], [24, 42], [14, 24], [14, 15], [15, 36], [31, 36], [31, 45], [28, 31], [28, 44], [28, 33], [19, 33], [19, 54], [54, 60], [57, 60], [57, 59], [53, 59], [18, 53], [18, 23], [23, 55], [32, 55], [32, 40], [21, 40], [21, 39], [25, 39], [25, 29], [29, 34], [29, 37], [20, 37], [20, 38], [30, 38], [26, 32], [26, 43], [26, 27], [27, 56], [56, 58], [23, 27], [30, 40], [25, 30]]},
    },
    after: {
      "nag": {"atoms": [11, 22, 41, 6, 3, 1, 2, 4, null, null, 5, null, null], "changes": {"2": "formed"}, "bonds": [[11, 22], [22, 41], [3, 6], [1, 3], [1, 2], [2, 4], [3, 5]]},
      "coa": {"atoms": [null, 33, null, 19, 54, 60, null, null, 57, 59, null, null, 53, 18, 23, 55, 32, 40, 21, 39, 25, 29, 34, 37, 20, 38, 30, 26, 43, 27, 56, 58, null, null, null, 28, 44, 31, 45, 36, 15, 14, 24, 42, 35, 16, 17, 61], "changes": {}, "bonds": [[19, 33], [19, 54], [54, 60], [57, 60], [57, 59], [53, 59], [18, 53], [18, 23], [23, 55], [32, 55], [32, 40], [21, 40], [21, 39], [25, 39], [25, 29], [29, 34], [29, 37], [20, 37], [20, 38], [30, 38], [26, 32], [26, 43], [26, 27], [27, 56], [56, 58], [28, 33], [28, 44], [28, 31], [31, 45], [31, 36], [15, 36], [14, 15], [14, 24], [24, 42], [24, 35], [16, 35], [16, 17], [17, 61], [23, 27], [30, 40], [25, 30]]},
    },
  },
  fumc: {source: 887,
    terms: {"fum": -1, "h2o": -1, "mal": 1},
    before: {
      "fum": {"atoms": [null, null, null, null, null, null, null, null], "changes": {}, "bonds": []},
      "h2o": {"atoms": [5], "changes": {}, "bonds": []},
    },
    after: {
      "mal": {"atoms": [null, null, null, null, null, 5, null, null, null], "changes": {"3": "order", "4": "formed"}, "bonds": []},
    },
  },
  gs: {source: 4722,
    terms: {"adp": 1, "ammonium": -1, "atp": -1, "gln": 1, "glu": -1, "h": 1, "pi": 1},
    before: {
      "glu": {"atoms": [6, 3, 1, 2, 4, null, null, 5, null, null], "changes": {}, "bonds": [[3, 6], [1, 3], [1, 2], [2, 4], [3, 5]]},
      "ammonium": {"atoms": [42], "changes": {}, "bonds": []},
      "atp": {"atoms": [21, 18, 22, 12, 23, 19, 15, 24, 13, 25, 20, 36, 14, 11, 35, 40, null, null, 38, 41, null, null, null, 39, null, null, null, 16, 26, 17, 27], "changes": {"22": "broken"}, "bonds": [[18, 21], [18, 22], [12, 22], [12, 23], [19, 23], [15, 19], [15, 24], [13, 24], [13, 25], [20, 25], [20, 36], [14, 36], [11, 14], [11, 35], [35, 40], [38, 40], [38, 41], [14, 16], [16, 26], [16, 17], [17, 27], [15, 18], [17, 20], [19, 25]]},
    },
    after: {
      "gln": {"atoms": [42, 4, null, 2, 1, 3, 6, 5, null, null], "changes": {"0": "formed"}, "bonds": [[2, 4], [1, 2], [1, 3], [3, 6], [3, 5]]},
      "adp": {"atoms": [21, 18, 22, 12, 23, 19, 15, 24, 13, 25, 20, 36, 14, 11, 35, 40, null, null, 38, 41, null, null, null, 16, 26, 17, 27], "changes": {}, "bonds": [[18, 21], [18, 22], [12, 22], [12, 23], [19, 23], [15, 19], [15, 24], [13, 24], [13, 25], [20, 25], [20, 36], [14, 36], [11, 14], [11, 35], [35, 40], [38, 40], [38, 41], [14, 16], [16, 26], [16, 17], [17, 27], [15, 18], [17, 20], [19, 25]]},
      "pi": {"atoms": [null, 39, null, null, null], "changes": {}, "bonds": []},
    },
  },
  ahcy: {source: 171,
    terms: {"adenosine": 1, "h2o": -1, "homocys": 1, "sah": -1},
    before: {
      "sah": {"atoms": [16, 11, 17, 4, 18, 12, 8, 19, 5, 20, 13, 25, 7, 3, 26, 2, 1, 6, 15, 14, null, null, 9, 21, 10, 22], "changes": {"13": "broken"}, "bonds": [[11, 16], [11, 17], [4, 17], [4, 18], [12, 18], [8, 12], [8, 19], [5, 19], [5, 20], [13, 20], [13, 25], [7, 25], [3, 7], [2, 26], [1, 2], [1, 6], [6, 15], [6, 14], [7, 9], [9, 21], [9, 10], [10, 22], [8, 11], [10, 13], [12, 20]]},
      "h2o": {"atoms": [27], "changes": {}, "bonds": []},
    },
    after: {
      "homocys": {"atoms": [15, 6, 1, 2, 26, 14, null, null], "changes": {}, "bonds": [[6, 15], [1, 6], [1, 2], [2, 26], [6, 14]]},
      "adenosine": {"atoms": [16, 11, 17, 4, 18, 12, 8, 19, 5, 20, 13, 25, 7, 3, 27, 9, 21, 10, 22], "changes": {"13": "formed"}, "bonds": [[11, 16], [11, 17], [4, 17], [4, 18], [12, 18], [8, 12], [8, 19], [5, 19], [5, 20], [13, 20], [13, 25], [7, 25], [3, 7], [7, 9], [9, 21], [9, 10], [10, 22], [8, 11], [10, 13], [12, 20]]},
    },
  },
  threonineDehydratase: {source: 388,
    terms: {"ammonium": 1, "kb": 1, "thr": -1},
    before: {
      "thr": {"atoms": [1, 2, 6, 3, 5, 4, null, null], "changes": {"1": "broken", "3": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4]]},
    },
    after: {
      "kb": {"atoms": [1, 2, 3, 6, 4, null, null], "changes": {"2": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4]]},
      "ammonium": {"atoms": [5], "changes": {}, "bonds": []},
    },
  },
  serineDehydratase: {source: 387,
    terms: {"ammonium": 1, "pyr": 1, "ser": -1},
    before: {
      "ser": {"atoms": [4, 2, 1, 5, 3, null, null], "changes": {"0": "broken", "2": "broken"}, "bonds": [[1, 2], [2, 3]]},
    },
    after: {
      "pyr": {"atoms": [1, 2, 5, 3, null, null], "changes": {"1": "formed"}, "bonds": [[1, 2], [2, 3]]},
      "ammonium": {"atoms": [4], "changes": {}, "bonds": []},
    },
  },
  tat: {source: 1828,
    terms: {"akg": -1, "glu": 1, "hpp": 1, "tyr": -1},
    before: {
      "tyr": {"atoms": [10, 8, 5, 6, null, null, 7, 11, null, null, 9, null, null], "changes": {"0": "broken"}, "bonds": [[5, 8], [5, 6], [7, 11], [8, 9]]},
      "akg": {"atoms": [null, 18, null, 16, 15, 17, 20, 19, null, null], "changes": {"5": "broken"}, "bonds": [[16, 18], [15, 16], [15, 17], [17, 19]]},
    },
    after: {
      "hpp": {"atoms": [null, 9, null, 8, 20, 5, 6, null, null, 7, 11, null, null], "changes": {"3": "formed"}, "bonds": [[8, 9], [5, 8], [5, 6], [7, 11]]},
      "glu": {"atoms": [10, 17, 15, 16, 18, null, null, 19, null, null], "changes": {"0": "formed"}, "bonds": [[15, 17], [15, 16], [16, 18], [17, 19]]},
    },
  },
  hgd: {source: 1281,
    terms: {"hga": -1, "maa": 1, "o2": -1},
    before: {
      "hga": {"atoms": [null, 10, null, 6, 7, 5, 8, 11, 3, 4, 9, null], "changes": {"4": "order", "5": "order", "6": "order", "7": "order", "8": "order", "9": "order", "11": "broken"}, "bonds": [[6, 10], [6, 7]]},
      "o2": {"atoms": [null, null], "changes": {}, "bonds": []},
    },
    after: {
      "maa": {"atoms": [3, 4, 5, 6, 8, 7, 9, 10, 11, null, null, null, null, null], "changes": {"0": "order", "1": "order", "2": "order", "3": "order", "4": "order", "7": "order", "8": "formed"}, "bonds": [[6, 7], [6, 10]]},
    },
  },
  mai: {source: 268,
    terms: {"faa": 1, "maa": -1},
    before: {
      "maa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, null, null, null, null], "changes": {}, "bonds": [[1, 2], [1, 5], [2, 7], [3, 5], [3, 6], [4, 6], [4, 8], [5, 9], [6, 10]]},
    },
    after: {
      "faa": {"atoms": [null, 7, null, 2, 1, 5, 9, 3, 6, 10, 4, 8, null, null], "changes": {}, "bonds": [[2, 7], [1, 2], [1, 5], [5, 9], [3, 5], [3, 6], [6, 10], [4, 6], [4, 8]]},
    },
  },
  fah: {source: 782,
    terms: {"acac": 1, "faa": -1, "fum": 1, "h": 2, "h2o": -1},
    before: {
      "faa": {"atoms": [null, null, null, null, null, null, null, 3, 6, 10, 4, 8, null, null], "changes": {"6": "broken"}, "bonds": [[3, 6], [6, 10], [4, 6], [4, 8]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
    after: {
      "fum": {"atoms": [null, null, null, null, null, null, null, null], "changes": {}, "bonds": []},
      "acac": {"atoms": [3, 6, 10, 4, 8, null, null], "changes": {}, "bonds": [[3, 6], [6, 10], [4, 6], [4, 8]]},
    },
  },
  kynu: {source: 5024,
    terms: {"ala": 1, "anthran3": 1, "h": 1, "h2o": -1, "kyn3": -1},
    before: {
      "kyn3": {"atoms": [12, 9, 7, 13, 3, 1, 2, 5, 8, null, 4, 6, 11, 10, null, null], "changes": {"9": "broken"}, "bonds": [[9, 12], [7, 9], [7, 13], [3, 7], [1, 3], [1, 2], [2, 5], [5, 8], [4, 6], [6, 11], [6, 10], [5, 9]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
    after: {
      "anthran3": {"atoms": [12, 9, 7, 13, 3, 1, 2, 5, 8, null, null], "changes": {}, "bonds": [[9, 12], [7, 9], [7, 13], [3, 7], [1, 3], [1, 2], [2, 5], [5, 8], [5, 9]]},
      "ala": {"atoms": [4, 6, 11, 10, null, null], "changes": {}, "bonds": [[4, 6], [6, 11], [6, 10]]},
    },
  },
  hmgcl: {source: 1192,
    terms: {"acac": 1, "accoa": 1, "hmgcoa": -1},
    before: {
      "hmgcoa": {"atoms": [null, 26, null, 11, 51, 57, null, null, 54, 56, null, null, 50, 10, 14, 52, 25, 34, 13, 33, 18, 22, 28, 31, 12, 32, 23, 19, 39, 20, 53, 55, null, null, null, 21, 40, 24, 41, 30, 5, 4, 15, 35, 29, 6, 7, 58, 17, 38, 9, 27, 3, 42, 8, 16, null, null], "changes": {"50": "broken", "52": "order"}, "bonds": [[11, 26], [11, 51], [51, 57], [54, 57], [54, 56], [50, 56], [10, 50], [10, 14], [14, 52], [25, 52], [25, 34], [13, 34], [13, 33], [18, 33], [18, 22], [22, 28], [22, 31], [12, 31], [12, 32], [23, 32], [19, 25], [19, 39], [19, 20], [20, 53], [53, 55], [21, 26], [21, 40], [21, 24], [24, 41], [24, 30], [5, 30], [4, 5], [4, 15], [15, 35], [15, 29], [6, 29], [6, 7], [7, 58], [17, 58], [17, 38], [9, 17], [3, 27], [8, 27], [8, 16], [14, 20], [23, 34], [18, 23]]},
    },
    after: {
      "acac": {"atoms": [3, 27, 42, 8, 16, null, null], "changes": {"1": "order"}, "bonds": [[3, 27], [8, 27], [8, 16]]},
      "accoa": {"atoms": [9, 17, 38, 58, 7, 6, 29, 15, 35, 4, 5, 30, 24, 41, 21, 40, 26, null, null, 11, 51, 57, null, null, 54, 56, null, null, 50, 10, 14, 52, 25, 34, 13, 33, 18, 22, 28, 31, 12, 32, 23, 19, 39, 20, 53, 55, null, null, null], "changes": {}, "bonds": [[9, 17], [17, 38], [17, 58], [7, 58], [6, 7], [6, 29], [15, 29], [15, 35], [4, 15], [4, 5], [5, 30], [24, 30], [24, 41], [21, 24], [21, 40], [21, 26], [11, 26], [11, 51], [51, 57], [54, 57], [54, 56], [50, 56], [10, 50], [10, 14], [14, 52], [25, 52], [25, 34], [13, 34], [13, 33], [18, 33], [18, 22], [22, 28], [22, 31], [12, 31], [12, 32], [23, 32], [19, 25], [19, 39], [19, 20], [20, 53], [53, 55], [14, 20], [23, 34], [18, 23]]},
    },
  },
  p5cCyclization: {source: 9133,
    terms: {"gsa": -1, "h": 1, "h2o": 1, "p5c": 1},
    before: {
      "gsa": {"atoms": [3, 7, 1, 2, 4, 6, 5, null, null], "changes": {"0": "broken"}, "bonds": [[1, 3], [1, 2], [2, 4], [4, 6], [4, 5]]},
    },
    after: {
      "p5c": {"atoms": [4, 5, null, null, 2, 1, 3, 6], "changes": {"6": "formed"}, "bonds": [[4, 5], [2, 4], [1, 2], [1, 3], [4, 6]]},
      "h2o": {"atoms": [7], "changes": {}, "bonds": []},
    },
  },
  acs: {source: 4740,
    terms: {"amp": 1, "atp": -1, "coa": -1, "fatty": -1, "palmcoa": 1, "ppi": 1},
    before: {
      "fatty": {"atoms": [32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, null, null], "changes": {}, "bonds": [[32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45], [45, 46], [46, 47]]},
      "coa": {"atoms": [null, 70, null, 57, 90, 96, null, null, 93, 95, null, null, 89, 56, 60, 91, 69, 77, 59, 76, 62, 66, 71, 74, 58, 75, 67, 63, 79, 64, 92, 94, null, null, null, 65, 80, 68, 81, 73, 53, 52, 61, 78, 72, 54, 55, 97], "changes": {}, "bonds": [[57, 70], [57, 90], [90, 96], [93, 96], [93, 95], [89, 95], [56, 89], [56, 60], [60, 91], [69, 91], [69, 77], [59, 77], [59, 76], [62, 76], [62, 66], [66, 71], [66, 74], [58, 74], [58, 75], [67, 75], [63, 69], [63, 79], [63, 64], [64, 92], [92, 94], [65, 70], [65, 80], [65, 68], [68, 81], [68, 73], [53, 73], [52, 53], [52, 61], [61, 78], [61, 72], [54, 72], [54, 55], [55, 97], [60, 64], [67, 77], [62, 67]]},
      "atp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, null, null, null, null, 27, null, null, null, null, 6, 16, 7, 17], "changes": {"18": "broken"}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
    },
    after: {
      "palmcoa": {"atoms": [32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, null, 97, 55, 54, 72, 61, 78, 52, 53, 73, 68, 81, 65, 80, 70, null, null, 57, 90, 96, null, null, 93, 95, null, null, 89, 56, 60, 91, 69, 77, 59, 76, 62, 66, 71, 74, 58, 75, 67, 63, 79, 64, 92, 94, null, null, null], "changes": {"16": "formed"}, "bonds": [[32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45], [45, 46], [46, 47], [55, 97], [54, 55], [54, 72], [61, 72], [61, 78], [52, 61], [52, 53], [53, 73], [68, 73], [68, 81], [65, 68], [65, 80], [65, 70], [57, 70], [57, 90], [90, 96], [93, 96], [93, 95], [89, 95], [56, 89], [56, 60], [60, 91], [69, 91], [69, 77], [59, 77], [59, 76], [62, 76], [62, 66], [66, 71], [66, 74], [58, 74], [58, 75], [67, 75], [63, 69], [63, 79], [63, 64], [64, 92], [92, 94], [60, 64], [67, 77], [62, 67]]},
      "amp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, null, 6, 16, 7, 17], "changes": {}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
      "ppi": {"atoms": [null, null, null, null, 27, null, null, null, null], "changes": {}, "bonds": []},
    },
  },
  acl: {source: 1556,
    terms: {"accoa": 1, "adp": 1, "atp": -1, "cit": -1, "coa": -1, "oaa": 1, "pi": 1},
    before: {
      "cit": {"atoms": [null, null, null, null, 7, 10, null, null, null, null, 9, null, null], "changes": {"4": "order"}, "bonds": [[7, 9]]},
      "coa": {"atoms": [null, 68, null, 54, 89, 95, null, null, 92, 94, null, null, 88, 53, 58, 90, 67, 75, 56, 74, 60, 64, 69, 72, 55, 73, 65, 61, 78, 62, 91, 93, null, null, null, 63, 79, 66, 80, 71, 50, 49, 59, 77, 70, 51, 52, 96], "changes": {}, "bonds": [[54, 68], [54, 89], [89, 95], [92, 95], [92, 94], [88, 94], [53, 88], [53, 58], [58, 90], [67, 90], [67, 75], [56, 75], [56, 74], [60, 74], [60, 64], [64, 69], [64, 72], [55, 72], [55, 73], [65, 73], [61, 67], [61, 78], [61, 62], [62, 91], [91, 93], [63, 68], [63, 79], [63, 66], [66, 80], [66, 71], [50, 71], [49, 50], [49, 59], [59, 77], [59, 70], [51, 70], [51, 52], [52, 96], [58, 62], [65, 75], [60, 65]]},
      "atp": {"atoms": [25, 22, 26, 16, 27, 23, 19, 28, 17, 29, 24, 38, 18, 15, 37, 41, null, null, 39, 40, null, null, null, 5, null, null, null, 20, 30, 21, 31], "changes": {"22": "broken"}, "bonds": [[22, 25], [22, 26], [16, 26], [16, 27], [23, 27], [19, 23], [19, 28], [17, 28], [17, 29], [24, 29], [24, 38], [18, 38], [15, 18], [15, 37], [37, 41], [39, 41], [39, 40], [18, 20], [20, 30], [20, 21], [21, 31], [19, 22], [21, 24], [23, 29]]},
    },
    after: {
      "accoa": {"atoms": [null, null, null, 96, 52, 51, 70, 59, 77, 49, 50, 71, 66, 80, 63, 79, 68, null, null, 54, 89, 95, null, null, 92, 94, null, null, 88, 53, 58, 90, 67, 75, 56, 74, 60, 64, 69, 72, 55, 73, 65, 61, 78, 62, 91, 93, null, null, null], "changes": {"2": "formed"}, "bonds": [[52, 96], [51, 52], [51, 70], [59, 70], [59, 77], [49, 59], [49, 50], [50, 71], [66, 71], [66, 80], [63, 66], [63, 79], [63, 68], [54, 68], [54, 89], [89, 95], [92, 95], [92, 94], [88, 94], [53, 88], [53, 58], [58, 90], [67, 90], [67, 75], [56, 75], [56, 74], [60, 74], [60, 64], [64, 69], [64, 72], [55, 72], [55, 73], [65, 73], [61, 67], [61, 78], [61, 62], [62, 91], [91, 93], [58, 62], [65, 75], [60, 65]]},
      "oaa": {"atoms": [null, null, null, null, 7, 10, 9, null, null], "changes": {"4": "order"}, "bonds": [[7, 9]]},
      "adp": {"atoms": [25, 22, 26, 16, 27, 23, 19, 28, 17, 29, 24, 38, 18, 15, 37, 41, null, null, 39, 40, null, null, null, 20, 30, 21, 31], "changes": {}, "bonds": [[22, 25], [22, 26], [16, 26], [16, 27], [23, 27], [19, 23], [19, 28], [17, 28], [17, 29], [24, 29], [24, 38], [18, 38], [15, 18], [15, 37], [37, 41], [39, 41], [39, 40], [18, 20], [20, 30], [20, 21], [21, 31], [19, 22], [21, 24], [23, 29]]},
      "pi": {"atoms": [null, 5, null, null, null], "changes": {}, "bonds": []},
    },
  },
  acc: {source: 4723,
    terms: {"accoa": -1, "adp": 1, "atp": -1, "h": 1, "hco3": -1, "malcoa": 1, "pi": 1},
    before: {
      "accoa": {"atoms": [32, 43, 62, 82, 38, 37, 56, 45, 63, 35, 36, 57, 52, 66, 49, 65, 54, null, null, 40, 75, 81, null, null, 78, 80, null, null, 74, 39, 44, 76, 53, 61, 42, 60, 46, 50, 55, 58, 41, 59, 51, 47, 64, 48, 77, 79, null, null, null], "changes": {}, "bonds": [[32, 43], [43, 62], [43, 82], [38, 82], [37, 38], [37, 56], [45, 56], [45, 63], [35, 45], [35, 36], [36, 57], [52, 57], [52, 66], [49, 52], [49, 65], [49, 54], [40, 54], [40, 75], [75, 81], [78, 81], [78, 80], [74, 80], [39, 74], [39, 44], [44, 76], [53, 76], [53, 61], [42, 61], [42, 60], [46, 60], [46, 50], [50, 55], [50, 58], [41, 58], [41, 59], [51, 59], [47, 53], [47, 64], [47, 48], [48, 77], [77, 79], [44, 48], [51, 61], [46, 51]]},
      "hco3": {"atoms": [null, 83, null, null], "changes": {}, "bonds": []},
      "atp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 29, null, null, null, 6, 16, 7, 17], "changes": {"22": "broken"}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
    },
    after: {
      "malcoa": {"atoms": [null, 54, null, 40, 75, 81, null, null, 78, 80, null, null, 74, 39, 44, 76, 53, 61, 42, 60, 46, 50, 55, 58, 41, 59, 51, 47, 64, 48, 77, 79, null, null, null, 49, 65, 52, 66, 57, 36, 35, 45, 63, 56, 37, 38, 82, 43, 62, 32, 83, null, null], "changes": {"50": "formed"}, "bonds": [[40, 54], [40, 75], [75, 81], [78, 81], [78, 80], [74, 80], [39, 74], [39, 44], [44, 76], [53, 76], [53, 61], [42, 61], [42, 60], [46, 60], [46, 50], [50, 55], [50, 58], [41, 58], [41, 59], [51, 59], [47, 53], [47, 64], [47, 48], [48, 77], [77, 79], [49, 54], [49, 65], [49, 52], [52, 66], [52, 57], [36, 57], [35, 36], [35, 45], [45, 63], [45, 56], [37, 56], [37, 38], [38, 82], [43, 82], [43, 62], [32, 43], [44, 48], [51, 61], [46, 51]]},
      "adp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 6, 16, 7, 17], "changes": {}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
      "pi": {"atoms": [null, 29, null, null, null], "changes": {}, "bonds": []},
    },
  },
  mcee: {source: 263,
    terms: {"dmmcoa": -1, "lmmcoa": 1},
    before: {
      "dmmcoa": {"atoms": [1, 12, 23, null, null, 24, 39, 55, 7, 6, 27, 14, 33, 4, 5, 28, 21, 36, 18, 35, 25, null, null, 9, 48, 54, null, null, 51, 53, null, null, 47, 8, 13, 49, 22, 32, 11, 31, 15, 19, 26, 29, 10, 30, 20, 16, 34, 17, 50, 52, null, null, null], "changes": {}, "bonds": [[1, 12], [12, 23], [12, 24], [24, 39], [24, 55], [7, 55], [6, 7], [6, 27], [14, 27], [14, 33], [4, 14], [4, 5], [5, 28], [21, 28], [21, 36], [18, 21], [18, 35], [18, 25], [9, 25], [9, 48], [48, 54], [51, 54], [51, 53], [47, 53], [8, 47], [8, 13], [13, 49], [22, 49], [22, 32], [11, 32], [11, 31], [15, 31], [15, 19], [19, 26], [19, 29], [10, 29], [10, 30], [20, 30], [16, 22], [16, 34], [16, 17], [17, 50], [50, 52], [13, 17], [20, 32], [15, 20]]},
    },
    after: {
      "lmmcoa": {"atoms": [1, 12, 23, null, null, 24, 39, 55, 7, 6, 27, 14, 33, 4, 5, 28, 21, 36, 18, 35, 25, null, null, 9, 48, 54, null, null, 51, 53, null, null, 47, 8, 13, 49, 22, 32, 11, 31, 15, 19, 26, 29, 10, 30, 20, 16, 34, 17, 50, 52, null, null, null], "changes": {}, "bonds": [[1, 12], [12, 23], [12, 24], [24, 39], [24, 55], [7, 55], [6, 7], [6, 27], [14, 27], [14, 33], [4, 14], [4, 5], [5, 28], [21, 28], [21, 36], [18, 21], [18, 35], [18, 25], [9, 25], [9, 48], [48, 54], [51, 54], [51, 53], [47, 53], [8, 47], [8, 13], [13, 49], [22, 49], [22, 32], [11, 32], [11, 31], [15, 31], [15, 19], [19, 26], [19, 29], [10, 29], [10, 30], [20, 30], [16, 22], [16, 34], [16, 17], [17, 50], [50, 52], [13, 17], [20, 32], [15, 20]]},
    },
  },
  mcm: {source: 406,
    terms: {"lmmcoa": -1, "succoa": 1},
    before: {
      "lmmcoa": {"atoms": [1, 12, 23, null, null, 24, 39, 55, 7, 6, 27, 14, 33, 4, 5, 28, 21, 36, 18, 35, 25, null, null, 9, 48, 54, null, null, 51, 53, null, null, 47, 8, 13, 49, 22, 32, 11, 31, 15, 19, 26, 29, 10, 30, 20, 16, 34, 17, 50, 52, null, null, null], "changes": {"4": "broken"}, "bonds": [[1, 12], [12, 23], [24, 39], [24, 55], [7, 55], [6, 7], [6, 27], [14, 27], [14, 33], [4, 14], [4, 5], [5, 28], [21, 28], [21, 36], [18, 21], [18, 35], [18, 25], [9, 25], [9, 48], [48, 54], [51, 54], [51, 53], [47, 53], [8, 47], [8, 13], [13, 49], [22, 49], [22, 32], [11, 32], [11, 31], [15, 31], [15, 19], [19, 26], [19, 29], [10, 29], [10, 30], [20, 30], [16, 22], [16, 34], [16, 17], [17, 50], [50, 52], [13, 17], [20, 32], [15, 20]]},
    },
    after: {
      "succoa": {"atoms": [null, 25, null, 9, 48, 54, null, null, 51, 53, null, null, 47, 8, 13, 49, 22, 32, 11, 31, 15, 19, 26, 29, 10, 30, 20, 16, 34, 17, 50, 52, null, null, null, 18, 35, 21, 36, 28, 5, 4, 14, 33, 27, 6, 7, 55, 24, 39, 1, 12, 23, null, null], "changes": {"49": "formed"}, "bonds": [[9, 25], [9, 48], [48, 54], [51, 54], [51, 53], [47, 53], [8, 47], [8, 13], [13, 49], [22, 49], [22, 32], [11, 32], [11, 31], [15, 31], [15, 19], [19, 26], [19, 29], [10, 29], [10, 30], [20, 30], [16, 22], [16, 34], [16, 17], [17, 50], [50, 52], [18, 25], [18, 35], [18, 21], [21, 36], [21, 28], [5, 28], [4, 5], [4, 14], [14, 33], [14, 27], [6, 27], [6, 7], [7, 55], [24, 55], [24, 39], [1, 12], [12, 23], [13, 17], [20, 32], [15, 20]]},
    },
  },
  acetateActivation: {source: 4709,
    terms: {"accoa": 1, "acetate": -1, "amp": 1, "atp": -1, "coa": -1, "ppi": 1},
    before: {
      "acetate": {"atoms": [32, 33, null, null], "changes": {}, "bonds": [[32, 33]]},
      "coa": {"atoms": [null, 56, null, 43, 76, 82, null, null, 79, 81, null, null, 75, 42, 46, 77, 55, 63, 45, 62, 48, 52, 57, 60, 44, 61, 53, 49, 65, 50, 78, 80, null, null, null, 51, 66, 54, 67, 59, 39, 38, 47, 64, 58, 40, 41, 83], "changes": {}, "bonds": [[43, 56], [43, 76], [76, 82], [79, 82], [79, 81], [75, 81], [42, 75], [42, 46], [46, 77], [55, 77], [55, 63], [45, 63], [45, 62], [48, 62], [48, 52], [52, 57], [52, 60], [44, 60], [44, 61], [53, 61], [49, 55], [49, 65], [49, 50], [50, 78], [78, 80], [51, 56], [51, 66], [51, 54], [54, 67], [54, 59], [39, 59], [38, 39], [38, 47], [47, 64], [47, 58], [40, 58], [40, 41], [41, 83], [46, 50], [53, 63], [48, 53]]},
      "atp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, null, null, null, null, 27, null, null, null, null, 6, 16, 7, 17], "changes": {"18": "broken"}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
    },
    after: {
      "accoa": {"atoms": [32, 33, null, 83, 41, 40, 58, 47, 64, 38, 39, 59, 54, 67, 51, 66, 56, null, null, 43, 76, 82, null, null, 79, 81, null, null, 75, 42, 46, 77, 55, 63, 45, 62, 48, 52, 57, 60, 44, 61, 53, 49, 65, 50, 78, 80, null, null, null], "changes": {"2": "formed"}, "bonds": [[32, 33], [41, 83], [40, 41], [40, 58], [47, 58], [47, 64], [38, 47], [38, 39], [39, 59], [54, 59], [54, 67], [51, 54], [51, 66], [51, 56], [43, 56], [43, 76], [76, 82], [79, 82], [79, 81], [75, 81], [42, 75], [42, 46], [46, 77], [55, 77], [55, 63], [45, 63], [45, 62], [48, 62], [48, 52], [52, 57], [52, 60], [44, 60], [44, 61], [53, 61], [49, 55], [49, 65], [49, 50], [50, 78], [78, 80], [46, 50], [53, 63], [48, 53]]},
      "amp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, null, 6, 16, 7, 17], "changes": {}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
      "ppi": {"atoms": [null, null, null, null, 27, null, null, null, null], "changes": {}, "bonds": []},
    },
  },
  satC6Hydratase: {source: 5030,
    terms: {"h2o": -1, "satC6Enoyl": -1, "satC6Hydroxyacyl": 1},
    before: {
      "satC6Enoyl": {"atoms": [1, 4, 5, 6, 7, 18, 36, 55, 11, 10, 29, 17, 35, 8, 9, 30, 25, 39, 22, 38, 27, null, null, 13, 48, 54, null, null, 51, 53, null, null, 47, 12, 16, 49, 26, 34, 15, 33, 19, 23, 28, 31, 14, 32, 24, 20, 37, 21, 50, 52, null, null, null], "changes": {"3": "order"}, "bonds": [[1, 4], [4, 5], [5, 6], [7, 18], [18, 36], [18, 55], [11, 55], [10, 11], [10, 29], [17, 29], [17, 35], [8, 17], [8, 9], [9, 30], [25, 30], [25, 39], [22, 25], [22, 38], [22, 27], [13, 27], [13, 48], [48, 54], [51, 54], [51, 53], [47, 53], [12, 47], [12, 16], [16, 49], [26, 49], [26, 34], [15, 34], [15, 33], [19, 33], [19, 23], [23, 28], [23, 31], [14, 31], [14, 32], [24, 32], [20, 26], [20, 37], [20, 21], [21, 50], [50, 52], [16, 21], [24, 34], [19, 24]]},
      "h2o": {"atoms": [56], "changes": {}, "bonds": []},
    },
    after: {
      "satC6Hydroxyacyl": {"atoms": [1, 4, 5, 6, 56, 7, 18, 36, 55, 11, 10, 29, 17, 35, 8, 9, 30, 25, 39, 22, 38, 27, null, null, 13, 48, 54, null, null, 51, 53, null, null, 47, 12, 16, 49, 26, 34, 15, 33, 19, 23, 28, 31, 14, 32, 24, 20, 37, 21, 50, 52, null, null, null], "changes": {"3": "formed", "4": "order"}, "bonds": [[1, 4], [4, 5], [5, 6], [7, 18], [18, 36], [18, 55], [11, 55], [10, 11], [10, 29], [17, 29], [17, 35], [8, 17], [8, 9], [9, 30], [25, 30], [25, 39], [22, 25], [22, 38], [22, 27], [13, 27], [13, 48], [48, 54], [51, 54], [51, 53], [47, 53], [12, 47], [12, 16], [16, 49], [26, 49], [26, 34], [15, 34], [15, 33], [19, 33], [19, 23], [23, 28], [23, 31], [14, 31], [14, 32], [24, 32], [20, 26], [20, 37], [20, 21], [21, 50], [50, 52], [16, 21], [24, 34], [19, 24]]},
    },
  },
  satC6Thiolase: {source: 5007,
    terms: {"accoa": 1, "c4sCoa": 1, "coa": -1, "satC6Ketoacyl": -1},
    before: {
      "satC6Ketoacyl": {"atoms": [1, 4, 5, 15, 35, 10, 18, 37, 56, 9, 8, 29, 17, 36, 6, 7, 30, 25, 40, 22, 39, 27, null, null, 12, 49, 55, null, null, 52, 54, null, null, 48, 11, 16, 50, 26, 34, 14, 33, 19, 23, 28, 31, 13, 32, 24, 20, 38, 21, 51, 53, null, null, null], "changes": {"4": "broken"}, "bonds": [[1, 4], [4, 5], [5, 15], [15, 35], [10, 18], [18, 37], [18, 56], [9, 56], [8, 9], [8, 29], [17, 29], [17, 36], [6, 17], [6, 7], [7, 30], [25, 30], [25, 40], [22, 25], [22, 39], [22, 27], [12, 27], [12, 49], [49, 55], [52, 55], [52, 54], [48, 54], [11, 48], [11, 16], [16, 50], [26, 50], [26, 34], [14, 34], [14, 33], [19, 33], [19, 23], [23, 28], [23, 31], [13, 31], [13, 32], [24, 32], [20, 26], [20, 38], [20, 21], [21, 51], [51, 53], [16, 21], [24, 34], [19, 24]]},
      "coa": {"atoms": [null, 77, null, 64, 97, 103, null, null, 100, 102, null, null, 96, 63, 67, 98, 76, 84, 66, 83, 69, 73, 78, 81, 65, 82, 74, 70, 86, 71, 99, 101, null, null, null, 72, 87, 75, 88, 80, 60, 59, 68, 85, 79, 61, 62, 104], "changes": {}, "bonds": [[64, 77], [64, 97], [97, 103], [100, 103], [100, 102], [96, 102], [63, 96], [63, 67], [67, 98], [76, 98], [76, 84], [66, 84], [66, 83], [69, 83], [69, 73], [73, 78], [73, 81], [65, 81], [65, 82], [74, 82], [70, 76], [70, 86], [70, 71], [71, 99], [99, 101], [72, 77], [72, 87], [72, 75], [75, 88], [75, 80], [60, 80], [59, 60], [59, 68], [68, 85], [68, 79], [61, 79], [61, 62], [62, 104], [67, 71], [74, 84], [69, 74]]},
    },
    after: {
      "c4sCoa": {"atoms": [1, 4, 5, 15, 35, 104, 62, 61, 79, 68, 85, 59, 60, 80, 75, 88, 72, 87, 77, null, null, 64, 97, 103, null, null, 100, 102, null, null, 96, 63, 67, 98, 76, 84, 66, 83, 69, 73, 78, 81, 65, 82, 74, 70, 86, 71, 99, 101, null, null, null], "changes": {"4": "formed"}, "bonds": [[1, 4], [4, 5], [5, 15], [15, 35], [62, 104], [61, 62], [61, 79], [68, 79], [68, 85], [59, 68], [59, 60], [60, 80], [75, 80], [75, 88], [72, 75], [72, 87], [72, 77], [64, 77], [64, 97], [97, 103], [100, 103], [100, 102], [96, 102], [63, 96], [63, 67], [67, 98], [76, 98], [76, 84], [66, 84], [66, 83], [69, 83], [69, 73], [73, 78], [73, 81], [65, 81], [65, 82], [74, 82], [70, 76], [70, 86], [70, 71], [71, 99], [99, 101], [67, 71], [74, 84], [69, 74]]},
      "accoa": {"atoms": [10, 18, 37, 56, 9, 8, 29, 17, 36, 6, 7, 30, 25, 40, 22, 39, 27, null, null, 12, 49, 55, null, null, 52, 54, null, null, 48, 11, 16, 50, 26, 34, 14, 33, 19, 23, 28, 31, 13, 32, 24, 20, 38, 21, 51, 53, null, null, null], "changes": {}, "bonds": [[10, 18], [18, 37], [18, 56], [9, 56], [8, 9], [8, 29], [17, 29], [17, 36], [6, 17], [6, 7], [7, 30], [25, 30], [25, 40], [22, 25], [22, 39], [22, 27], [12, 27], [12, 49], [49, 55], [52, 55], [52, 54], [48, 54], [11, 48], [11, 16], [16, 50], [26, 50], [26, 34], [14, 34], [14, 33], [19, 33], [19, 23], [23, 28], [23, 31], [13, 31], [13, 32], [24, 32], [20, 26], [20, 38], [20, 21], [21, 51], [51, 53], [16, 21], [24, 34], [19, 24]]},
    },
  },
  scs: {source: 4744,
    terms: {"adp": -1, "atp": 1, "coa": 1, "pi": -1, "suc": 1, "succoa": -1},
    before: {
      "succoa": {"atoms": [null, 60, null, 47, 80, 86, null, null, 83, 85, null, null, 79, 46, 50, 81, 59, 67, 49, 66, 52, 56, 61, 64, 48, 65, 57, 53, 69, 54, 82, 84, null, null, null, 55, 70, 58, 71, 63, 43, 42, 51, 68, 62, 44, 45, 87, null, null, null, null, null, null, null], "changes": {"47": "broken"}, "bonds": [[47, 60], [47, 80], [80, 86], [83, 86], [83, 85], [79, 85], [46, 79], [46, 50], [50, 81], [59, 81], [59, 67], [49, 67], [49, 66], [52, 66], [52, 56], [56, 61], [56, 64], [48, 64], [48, 65], [57, 65], [53, 59], [53, 69], [53, 54], [54, 82], [82, 84], [55, 60], [55, 70], [55, 58], [58, 71], [58, 63], [43, 63], [42, 43], [42, 51], [51, 68], [51, 62], [44, 62], [44, 45], [45, 87], [50, 54], [57, 67], [52, 57]]},
      "pi": {"atoms": [null, 29, null, null, null], "changes": {}, "bonds": []},
      "adp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 6, 16, 7, 17], "changes": {}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
    },
    after: {
      "suc": {"atoms": [null, null, null, null, null, null, null, null], "changes": {}, "bonds": []},
      "coa": {"atoms": [null, 60, null, 47, 80, 86, null, null, 83, 85, null, null, 79, 46, 50, 81, 59, 67, 49, 66, 52, 56, 61, 64, 48, 65, 57, 53, 69, 54, 82, 84, null, null, null, 55, 70, 58, 71, 63, 43, 42, 51, 68, 62, 44, 45, 87], "changes": {}, "bonds": [[47, 60], [47, 80], [80, 86], [83, 86], [83, 85], [79, 85], [46, 79], [46, 50], [50, 81], [59, 81], [59, 67], [49, 67], [49, 66], [52, 66], [52, 56], [56, 61], [56, 64], [48, 64], [48, 65], [57, 65], [53, 59], [53, 69], [53, 54], [54, 82], [82, 84], [55, 60], [55, 70], [55, 58], [58, 71], [58, 63], [43, 63], [42, 43], [42, 51], [51, 68], [51, 62], [44, 62], [44, 45], [45, 87], [50, 54], [57, 67], [52, 57]]},
      "atp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 29, null, null, null, 6, 16, 7, 17], "changes": {"22": "formed"}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
    },
  },
  ppdk: {source: 2085,
    terms: {"amp": 1, "atp": -1, "h": 1, "pep": 1, "pi": -1, "ppi": 1, "pyr": -1},
    before: {
      "pyr": {"atoms": [37, 38, 40, 39, null, null], "changes": {"0": "order", "1": "order"}, "bonds": [[38, 39]]},
      "atp": {"atoms": [16, 13, 17, 7, 18, 14, 10, 19, 8, 20, 15, 31, 9, 6, 30, 35, null, null, null, 36, null, null, null, null, null, null, null, 11, 21, 12, 22], "changes": {"18": "broken", "22": "broken"}, "bonds": [[13, 16], [13, 17], [7, 17], [7, 18], [14, 18], [10, 14], [10, 19], [8, 19], [8, 20], [15, 20], [15, 31], [9, 31], [6, 9], [6, 30], [30, 35], [9, 11], [11, 21], [11, 12], [12, 22], [10, 13], [12, 15], [14, 20]]},
      "pi": {"atoms": [null, null, null, null, null], "changes": {}, "bonds": []},
    },
    after: {
      "pep": {"atoms": [37, 38, 40, 36, null, null, null, 39, null, null], "changes": {"0": "order", "1": "order", "2": "formed"}, "bonds": [[38, 39]]},
      "amp": {"atoms": [16, 13, 17, 7, 18, 14, 10, 19, 8, 20, 15, 31, 9, 6, 30, 35, null, null, null, 11, 21, 12, 22], "changes": {}, "bonds": [[13, 16], [13, 17], [7, 17], [7, 18], [14, 18], [10, 14], [10, 19], [8, 19], [8, 20], [15, 20], [15, 31], [9, 31], [6, 9], [6, 30], [30, 35], [9, 11], [11, 21], [11, 12], [12, 22], [10, 13], [12, 15], [14, 20]]},
      "ppi": {"atoms": [null, null, null, null, null, null, null, null, null], "changes": {}, "bonds": []},
    },
  },
  pgkPlant: {source: 1925,
    terms: {"adp": 1, "atp": -1, "bpg": 1, "pg3": -1},
    before: {
      "pg3": {"atoms": [null, 34, null, 33, 35, 32, 41, 42, null, null, null], "changes": {}, "bonds": [[33, 34], [33, 35], [32, 33], [32, 41], [41, 42]]},
      "atp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 29, null, null, null, 6, 16, 7, 17], "changes": {"22": "broken"}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
    },
    after: {
      "bpg": {"atoms": [null, 34, null, 29, null, null, null, 33, 35, 32, 41, 42, null, null, null], "changes": {"2": "formed"}, "bonds": [[33, 34], [33, 35], [32, 33], [32, 41], [41, 42]]},
      "adp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 6, 16, 7, 17], "changes": {}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
    },
  },
  tpiPlant: {source: 274,
    terms: {"dhap": 1, "gap": -1},
    before: {
      "gap": {"atoms": [1, 4, 3, 5, 2, 9, 10, null, null, null], "changes": {"0": "order", "2": "order"}, "bonds": [[1, 3], [2, 3], [2, 9], [9, 10]]},
    },
    after: {
      "dhap": {"atoms": [5, 3, 1, 4, 2, 9, 10, null, null, null], "changes": {"0": "order", "2": "order"}, "bonds": [[1, 3], [2, 3], [2, 9], [9, 10]]},
    },
  },
  tkPlant1: {source: 5232,
    terms: {"e4p": 1, "f6p": -1, "gap": -1, "x5p": 1},
    before: {
      "f6p": {"atoms": [null, 12, null, null, 11, 2, 4, 7, 16, 20, 14, 19, 1, 5, 3, 6], "changes": {"7": "broken", "8": "order", "11": "broken", "12": "order"}, "bonds": [[11, 12], [2, 11], [2, 4], [4, 7], [14, 16], [14, 19], [1, 3], [3, 6], [3, 4]]},
      "gap": {"atoms": [18, 22, 17, 21, 15, 26, 27, null, null, null], "changes": {"0": "order"}, "bonds": [[17, 18], [17, 21], [15, 17], [15, 26], [26, 27]]},
    },
    after: {
      "e4p": {"atoms": [1, 5, 3, 6, 4, 7, 2, 11, 12, null, null, null], "changes": {"0": "order"}, "bonds": [[1, 3], [3, 6], [3, 4], [4, 7], [2, 4], [2, 11], [11, 12]]},
      "x5p": {"atoms": [20, 16, 14, 19, 18, 22, 17, 21, 15, 26, 27, null, null, null], "changes": {"0": "order", "3": "formed", "4": "order"}, "bonds": [[14, 16], [14, 19], [17, 18], [17, 21], [15, 17], [15, 26], [26, 27]]},
    },
  },
  rpePlant: {source: 203,
    terms: {"ru5p": 1, "x5p": -1},
    before: {
      "x5p": {"atoms": [7, 3, 1, 6, 5, 9, 4, 8, 2, 13, 14, null, null, null], "changes": {}, "bonds": [[3, 7], [1, 3], [1, 6], [3, 5], [5, 9], [4, 5], [4, 8], [2, 4], [2, 13], [13, 14]]},
    },
    after: {
      "ru5p": {"atoms": [7, 3, 1, 6, 5, 9, 4, 8, 2, 13, 14, null, null, null], "changes": {}, "bonds": [[3, 7], [1, 3], [1, 6], [3, 5], [5, 9], [4, 5], [4, 8], [2, 4], [2, 13], [13, 14]]},
    },
  },
  pgiPlant: {source: 396,
    terms: {"f6p": -1, "g6p": 1},
    before: {
      "f6p": {"atoms": [null, 16, null, null, 14, 1, 2, 15, 5, 9, 6, 10, 4, 8, 3, 7], "changes": {"7": "broken"}, "bonds": [[14, 16], [1, 14], [1, 2], [2, 15], [5, 9], [5, 6], [6, 10], [4, 5], [4, 8], [3, 4], [3, 7], [2, 3]]},
    },
    after: {
      "g6p": {"atoms": [null, 16, null, null, 14, 1, 2, 15, 6, 10, 5, 9, 4, 8, 3, 7], "changes": {"7": "formed"}, "bonds": [[14, 16], [1, 14], [1, 2], [2, 15], [6, 10], [5, 6], [5, 9], [4, 5], [4, 8], [3, 4], [3, 7], [2, 3]]},
    },
  },
  pgmPlant: {source: 198,
    terms: {"g1p": 1, "g6p": -1},
    before: {
      "g6p": {"atoms": [null, null, null, null, 15, 6, 5, 10, 1, 7, 2, 14, 3, 8, 4, 9], "changes": {"7": "broken"}, "bonds": [[6, 15], [5, 6], [5, 10], [1, 7], [1, 2], [2, 14], [2, 3], [3, 8], [3, 4], [4, 9], [4, 5]]},
    },
    after: {
      "g1p": {"atoms": [null, null, null, null, 15, 6, 14, 2, 1, 7, 3, 8, 4, 9, 5, 10], "changes": {"5": "formed"}, "bonds": [[6, 15], [2, 14], [1, 2], [1, 7], [2, 3], [3, 8], [3, 4], [4, 9], [4, 5], [5, 10], [5, 6]]},
    },
  },
  tpiC: {source: 274,
    terms: {"dhap": 1, "gap": -1},
    before: {
      "gap": {"atoms": [1, 4, 3, 5, 2, 9, 10, null, null, null], "changes": {"0": "order", "2": "order"}, "bonds": [[1, 3], [2, 3], [2, 9], [9, 10]]},
    },
    after: {
      "dhap": {"atoms": [5, 3, 1, 4, 2, 9, 10, null, null, null], "changes": {"0": "order", "2": "order"}, "bonds": [[1, 3], [2, 3], [2, 9], [9, 10]]},
    },
  },
  pgiC: {source: 396,
    terms: {"f6p": -1, "g6p": 1},
    before: {
      "f6p": {"atoms": [null, 16, null, null, 14, 1, 2, 15, 5, 9, 6, 10, 4, 8, 3, 7], "changes": {"7": "broken"}, "bonds": [[14, 16], [1, 14], [1, 2], [2, 15], [5, 9], [5, 6], [6, 10], [4, 5], [4, 8], [3, 4], [3, 7], [2, 3]]},
    },
    after: {
      "g6p": {"atoms": [null, 16, null, null, 14, 1, 2, 15, 6, 10, 5, 9, 4, 8, 3, 7], "changes": {"7": "formed"}, "bonds": [[14, 16], [1, 14], [1, 2], [2, 15], [6, 10], [5, 6], [5, 9], [4, 5], [4, 8], [3, 4], [3, 7], [2, 3]]},
    },
  },
  pgmC: {source: 198,
    terms: {"g1p": 1, "g6p": -1},
    before: {
      "g6p": {"atoms": [null, null, null, null, 15, 6, 5, 10, 1, 7, 2, 14, 3, 8, 4, 9], "changes": {"7": "broken"}, "bonds": [[6, 15], [5, 6], [5, 10], [1, 7], [1, 2], [2, 14], [2, 3], [3, 8], [3, 4], [4, 9], [4, 5]]},
    },
    after: {
      "g1p": {"atoms": [null, null, null, null, 15, 6, 14, 2, 1, 7, 3, 8, 4, 9, 5, 10], "changes": {"5": "formed"}, "bonds": [[6, 15], [2, 14], [1, 2], [1, 7], [2, 3], [3, 8], [3, 4], [4, 9], [4, 5], [5, 10], [5, 6]]},
    },
  },
  sgt: {source: 1673,
    terms: {"gly": 1, "glyoxylate": -1, "hydroxypyruvate": 1, "ser": -1},
    before: {
      "ser": {"atoms": [10, 8, 7, 11, 9, null, null], "changes": {"1": "broken"}, "bonds": [[8, 10], [7, 11], [8, 9]]},
      "glyoxylate": {"atoms": [1, 3, 2, null, null], "changes": {}, "bonds": [[1, 3], [1, 2]]},
    },
    after: {
      "hydroxypyruvate": {"atoms": [null, 2, null, 1, 3, 7, 11], "changes": {"4": "formed"}, "bonds": [[1, 2], [1, 3], [7, 11]]},
      "gly": {"atoms": [10, 8, 9, null, null], "changes": {}, "bonds": [[8, 10], [8, 9]]},
    },
  },
  plastidPk: {source: 1890,
    terms: {"adp": -1, "atp": 1, "h": -1, "pep": -1, "pyr": 1},
    before: {
      "pep": {"atoms": [32, 33, 35, 29, null, null, null, 34, null, null], "changes": {"0": "order", "1": "order", "2": "broken"}, "bonds": [[33, 34]]},
      "adp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 6, 16, 7, 17], "changes": {}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
    },
    after: {
      "pyr": {"atoms": [32, 33, 35, 34, null, null], "changes": {"0": "order", "1": "order"}, "bonds": [[33, 34]]},
      "atp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 29, null, null, null, 6, 16, 7, 17], "changes": {"22": "formed"}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
    },
  },
  plastidAcc: {source: 4723,
    terms: {"accoa": -1, "adp": 1, "atp": -1, "h": 1, "hco3": -1, "malcoa": 1, "pi": 1},
    before: {
      "accoa": {"atoms": [32, 43, 62, 82, 38, 37, 56, 45, 63, 35, 36, 57, 52, 66, 49, 65, 54, null, null, 40, 75, 81, null, null, 78, 80, null, null, 74, 39, 44, 76, 53, 61, 42, 60, 46, 50, 55, 58, 41, 59, 51, 47, 64, 48, 77, 79, null, null, null], "changes": {}, "bonds": [[32, 43], [43, 62], [43, 82], [38, 82], [37, 38], [37, 56], [45, 56], [45, 63], [35, 45], [35, 36], [36, 57], [52, 57], [52, 66], [49, 52], [49, 65], [49, 54], [40, 54], [40, 75], [75, 81], [78, 81], [78, 80], [74, 80], [39, 74], [39, 44], [44, 76], [53, 76], [53, 61], [42, 61], [42, 60], [46, 60], [46, 50], [50, 55], [50, 58], [41, 58], [41, 59], [51, 59], [47, 53], [47, 64], [47, 48], [48, 77], [77, 79], [44, 48], [51, 61], [46, 51]]},
      "hco3": {"atoms": [null, 83, null, null], "changes": {}, "bonds": []},
      "atp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 29, null, null, null, 6, 16, 7, 17], "changes": {"22": "broken"}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
    },
    after: {
      "malcoa": {"atoms": [null, 54, null, 40, 75, 81, null, null, 78, 80, null, null, 74, 39, 44, 76, 53, 61, 42, 60, 46, 50, 55, 58, 41, 59, 51, 47, 64, 48, 77, 79, null, null, null, 49, 65, 52, 66, 57, 36, 35, 45, 63, 56, 37, 38, 82, 43, 62, 32, 83, null, null], "changes": {"50": "formed"}, "bonds": [[40, 54], [40, 75], [75, 81], [78, 81], [78, 80], [74, 80], [39, 74], [39, 44], [44, 76], [53, 76], [53, 61], [42, 61], [42, 60], [46, 60], [46, 50], [50, 55], [50, 58], [41, 58], [41, 59], [51, 59], [47, 53], [47, 64], [47, 48], [48, 77], [77, 79], [49, 54], [49, 65], [49, 52], [52, 66], [52, 57], [36, 57], [35, 36], [35, 45], [45, 63], [45, 56], [37, 56], [37, 38], [38, 82], [43, 82], [43, 62], [32, 43], [44, 48], [51, 61], [46, 51]]},
      "adp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 6, 16, 7, 17], "changes": {}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
      "pi": {"atoms": [null, 29, null, null, null], "changes": {}, "bonds": []},
    },
  },
  seedLACS: {source: 4740,
    terms: {"amp": 1, "atp": -1, "coa": -1, "fatty": -1, "palmcoa": 1, "ppi": 1},
    before: {
      "fatty": {"atoms": [32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, null, null], "changes": {}, "bonds": [[32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45], [45, 46], [46, 47]]},
      "coa": {"atoms": [null, 70, null, 57, 90, 96, null, null, 93, 95, null, null, 89, 56, 60, 91, 69, 77, 59, 76, 62, 66, 71, 74, 58, 75, 67, 63, 79, 64, 92, 94, null, null, null, 65, 80, 68, 81, 73, 53, 52, 61, 78, 72, 54, 55, 97], "changes": {}, "bonds": [[57, 70], [57, 90], [90, 96], [93, 96], [93, 95], [89, 95], [56, 89], [56, 60], [60, 91], [69, 91], [69, 77], [59, 77], [59, 76], [62, 76], [62, 66], [66, 71], [66, 74], [58, 74], [58, 75], [67, 75], [63, 69], [63, 79], [63, 64], [64, 92], [92, 94], [65, 70], [65, 80], [65, 68], [68, 81], [68, 73], [53, 73], [52, 53], [52, 61], [61, 78], [61, 72], [54, 72], [54, 55], [55, 97], [60, 64], [67, 77], [62, 67]]},
      "atp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, null, null, null, null, 27, null, null, null, null, 6, 16, 7, 17], "changes": {"18": "broken"}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
    },
    after: {
      "palmcoa": {"atoms": [32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, null, 97, 55, 54, 72, 61, 78, 52, 53, 73, 68, 81, 65, 80, 70, null, null, 57, 90, 96, null, null, 93, 95, null, null, 89, 56, 60, 91, 69, 77, 59, 76, 62, 66, 71, 74, 58, 75, 67, 63, 79, 64, 92, 94, null, null, null], "changes": {"16": "formed"}, "bonds": [[32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45], [45, 46], [46, 47], [55, 97], [54, 55], [54, 72], [61, 72], [61, 78], [52, 61], [52, 53], [53, 73], [68, 73], [68, 81], [65, 68], [65, 80], [65, 70], [57, 70], [57, 90], [90, 96], [93, 96], [93, 95], [89, 95], [56, 89], [56, 60], [60, 91], [69, 91], [69, 77], [59, 77], [59, 76], [62, 76], [62, 66], [66, 71], [66, 74], [58, 74], [58, 75], [67, 75], [63, 69], [63, 79], [63, 64], [64, 92], [92, 94], [60, 64], [67, 77], [62, 67]]},
      "amp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, null, 6, 16, 7, 17], "changes": {}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
      "ppi": {"atoms": [null, null, null, null, 27, null, null, null, null], "changes": {}, "bonds": []},
    },
  },
  seedCs: {source: 1547,
    terms: {"accoa": -1, "cit": 1, "coa": 1, "h": 1, "h2o": -1, "oaa": -1},
    before: {
      "oaa": {"atoms": [null, null, null, null, 2, 5, 4, null, null], "changes": {"4": "order"}, "bonds": [[2, 4]]},
      "accoa": {"atoms": [null, null, null, 60, 16, 15, 34, 23, 41, 13, 14, 35, 30, 44, 27, 43, 32, null, null, 18, 53, 59, null, null, 56, 58, null, null, 52, 17, 22, 54, 31, 39, 20, 38, 24, 28, 33, 36, 19, 37, 29, 25, 42, 26, 55, 57, null, null, null], "changes": {"2": "broken"}, "bonds": [[16, 60], [15, 16], [15, 34], [23, 34], [23, 41], [13, 23], [13, 14], [14, 35], [30, 35], [30, 44], [27, 30], [27, 43], [27, 32], [18, 32], [18, 53], [53, 59], [56, 59], [56, 58], [52, 58], [17, 52], [17, 22], [22, 54], [31, 54], [31, 39], [20, 39], [20, 38], [24, 38], [24, 28], [28, 33], [28, 36], [19, 36], [19, 37], [29, 37], [25, 31], [25, 42], [25, 26], [26, 55], [55, 57], [22, 26], [29, 39], [24, 29]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
    after: {
      "cit": {"atoms": [null, null, null, null, 2, 5, null, null, null, null, 4, null, null], "changes": {"4": "order"}, "bonds": [[2, 4]]},
      "coa": {"atoms": [null, 32, null, 18, 53, 59, null, null, 56, 58, null, null, 52, 17, 22, 54, 31, 39, 20, 38, 24, 28, 33, 36, 19, 37, 29, 25, 42, 26, 55, 57, null, null, null, 27, 43, 30, 44, 35, 14, 13, 23, 41, 34, 15, 16, 60], "changes": {}, "bonds": [[18, 32], [18, 53], [53, 59], [56, 59], [56, 58], [52, 58], [17, 52], [17, 22], [22, 54], [31, 54], [31, 39], [20, 39], [20, 38], [24, 38], [24, 28], [28, 33], [28, 36], [19, 36], [19, 37], [29, 37], [25, 31], [25, 42], [25, 26], [26, 55], [55, 57], [27, 32], [27, 43], [27, 30], [30, 44], [30, 35], [14, 35], [13, 14], [13, 23], [23, 41], [23, 34], [15, 34], [15, 16], [16, 60], [22, 26], [29, 39], [24, 29]]},
    },
  },
  mls: {source: 1755,
    terms: {"accoa": -1, "coa": 1, "glyoxylate": -1, "h": 1, "h2o": -1, "mal": 1},
    before: {
      "glyoxylate": {"atoms": [52, 54, 53, null, null], "changes": {"0": "order"}, "bonds": [[52, 53]]},
      "accoa": {"atoms": [1, 12, null, 51, 7, 6, 25, 14, 32, 4, 5, 26, 21, 35, 18, 34, 23, null, null, 9, 44, 50, null, null, 47, 49, null, null, 43, 8, 13, 45, 22, 30, 11, 29, 15, 19, 24, 27, 10, 28, 20, 16, 33, 17, 46, 48, null, null, null], "changes": {"2": "broken"}, "bonds": [[1, 12], [7, 51], [6, 7], [6, 25], [14, 25], [14, 32], [4, 14], [4, 5], [5, 26], [21, 26], [21, 35], [18, 21], [18, 34], [18, 23], [9, 23], [9, 44], [44, 50], [47, 50], [47, 49], [43, 49], [8, 43], [8, 13], [13, 45], [22, 45], [22, 30], [11, 30], [11, 29], [15, 29], [15, 19], [19, 24], [19, 27], [10, 27], [10, 28], [20, 28], [16, 22], [16, 33], [16, 17], [17, 46], [46, 48], [13, 17], [20, 30], [15, 20]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
    after: {
      "mal": {"atoms": [null, 12, null, 1, 52, 54, 53, null, null], "changes": {"3": "formed", "4": "order"}, "bonds": [[1, 12], [52, 53]]},
      "coa": {"atoms": [null, 23, null, 9, 44, 50, null, null, 47, 49, null, null, 43, 8, 13, 45, 22, 30, 11, 29, 15, 19, 24, 27, 10, 28, 20, 16, 33, 17, 46, 48, null, null, null, 18, 34, 21, 35, 26, 5, 4, 14, 32, 25, 6, 7, 51], "changes": {}, "bonds": [[9, 23], [9, 44], [44, 50], [47, 50], [47, 49], [43, 49], [8, 43], [8, 13], [13, 45], [22, 45], [22, 30], [11, 30], [11, 29], [15, 29], [15, 19], [19, 24], [19, 27], [10, 27], [10, 28], [20, 28], [16, 22], [16, 33], [16, 17], [17, 46], [46, 48], [18, 23], [18, 34], [18, 21], [21, 35], [21, 26], [5, 26], [4, 5], [4, 14], [14, 32], [14, 25], [6, 25], [6, 7], [7, 51], [13, 17], [20, 30], [15, 20]]},
    },
  },
  seedFum: {source: 887,
    terms: {"fum": -1, "h2o": -1, "mal": 1},
    before: {
      "fum": {"atoms": [null, null, null, null, null, null, null, null], "changes": {}, "bonds": []},
      "h2o": {"atoms": [5], "changes": {}, "bonds": []},
    },
    after: {
      "mal": {"atoms": [null, null, null, null, null, 5, null, null, null], "changes": {"3": "order", "4": "formed"}, "bonds": []},
    },
  },
  seedPepck: {source: 800,
    terms: {"adp": 1, "atp": -1, "co2": 1, "oaa": -1, "pep": 1},
    before: {
      "oaa": {"atoms": [null, 34, null, 32, 33, 36, 35, null, null], "changes": {"2": "broken", "3": "order", "4": "order"}, "bonds": [[33, 35]]},
      "atp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 29, null, null, null, 6, 16, 7, 17], "changes": {"22": "broken"}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
    },
    after: {
      "pep": {"atoms": [32, 33, 36, 29, null, null, null, 35, null, null], "changes": {"0": "order", "1": "order", "2": "formed"}, "bonds": [[33, 35]]},
      "adp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 6, 16, 7, 17], "changes": {}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
      "co2": {"atoms": [null, 34, null], "changes": {}, "bonds": []},
    },
  },
  seedPgmut: {source: 198,
    terms: {"g1p": 1, "g6p": -1},
    before: {
      "g6p": {"atoms": [null, null, null, null, 15, 6, 5, 10, 1, 7, 2, 14, 3, 8, 4, 9], "changes": {"7": "broken"}, "bonds": [[6, 15], [5, 6], [5, 10], [1, 7], [1, 2], [2, 14], [2, 3], [3, 8], [3, 4], [4, 9], [4, 5]]},
    },
    after: {
      "g1p": {"atoms": [null, null, null, null, 15, 6, 14, 2, 1, 7, 3, 8, 4, 9, 5, 10], "changes": {"5": "formed"}, "bonds": [[6, 15], [2, 14], [1, 2], [1, 7], [2, 3], [3, 8], [3, 4], [4, 9], [4, 5], [5, 10], [5, 6]]},
    },
  },
  acetateActivate: {source: 4709,
    terms: {"accoa": 1, "acetate": -1, "amp": 1, "atp": -1, "coa": -1, "ppi": 1},
    before: {
      "acetate": {"atoms": [32, 33, null, null], "changes": {}, "bonds": [[32, 33]]},
      "coa": {"atoms": [null, 56, null, 43, 76, 82, null, null, 79, 81, null, null, 75, 42, 46, 77, 55, 63, 45, 62, 48, 52, 57, 60, 44, 61, 53, 49, 65, 50, 78, 80, null, null, null, 51, 66, 54, 67, 59, 39, 38, 47, 64, 58, 40, 41, 83], "changes": {}, "bonds": [[43, 56], [43, 76], [76, 82], [79, 82], [79, 81], [75, 81], [42, 75], [42, 46], [46, 77], [55, 77], [55, 63], [45, 63], [45, 62], [48, 62], [48, 52], [52, 57], [52, 60], [44, 60], [44, 61], [53, 61], [49, 55], [49, 65], [49, 50], [50, 78], [78, 80], [51, 56], [51, 66], [51, 54], [54, 67], [54, 59], [39, 59], [38, 39], [38, 47], [47, 64], [47, 58], [40, 58], [40, 41], [41, 83], [46, 50], [53, 63], [48, 53]]},
      "atp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, null, null, null, null, 27, null, null, null, null, 6, 16, 7, 17], "changes": {"18": "broken"}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
    },
    after: {
      "accoa": {"atoms": [32, 33, null, 83, 41, 40, 58, 47, 64, 38, 39, 59, 54, 67, 51, 66, 56, null, null, 43, 76, 82, null, null, 79, 81, null, null, 75, 42, 46, 77, 55, 63, 45, 62, 48, 52, 57, 60, 44, 61, 53, 49, 65, 50, 78, 80, null, null, null], "changes": {"2": "formed"}, "bonds": [[32, 33], [41, 83], [40, 41], [40, 58], [47, 58], [47, 64], [38, 47], [38, 39], [39, 59], [54, 59], [54, 67], [51, 54], [51, 66], [51, 56], [43, 56], [43, 76], [76, 82], [79, 82], [79, 81], [75, 81], [42, 75], [42, 46], [46, 77], [55, 77], [55, 63], [45, 63], [45, 62], [48, 62], [48, 52], [52, 57], [52, 60], [44, 60], [44, 61], [53, 61], [49, 55], [49, 65], [49, 50], [50, 78], [78, 80], [46, 50], [53, 63], [48, 53]]},
      "amp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, null, 6, 16, 7, 17], "changes": {}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
      "ppi": {"atoms": [null, null, null, null, 27, null, null, null, null], "changes": {}, "bonds": []},
    },
  },
  bcs: {source: 1547,
    terms: {"accoa": -1, "cit": 1, "coa": 1, "h": 1, "h2o": -1, "oaa": -1},
    before: {
      "oaa": {"atoms": [null, null, null, null, 2, 5, 4, null, null], "changes": {"4": "order"}, "bonds": [[2, 4]]},
      "accoa": {"atoms": [null, null, null, 60, 16, 15, 34, 23, 41, 13, 14, 35, 30, 44, 27, 43, 32, null, null, 18, 53, 59, null, null, 56, 58, null, null, 52, 17, 22, 54, 31, 39, 20, 38, 24, 28, 33, 36, 19, 37, 29, 25, 42, 26, 55, 57, null, null, null], "changes": {"2": "broken"}, "bonds": [[16, 60], [15, 16], [15, 34], [23, 34], [23, 41], [13, 23], [13, 14], [14, 35], [30, 35], [30, 44], [27, 30], [27, 43], [27, 32], [18, 32], [18, 53], [53, 59], [56, 59], [56, 58], [52, 58], [17, 52], [17, 22], [22, 54], [31, 54], [31, 39], [20, 39], [20, 38], [24, 38], [24, 28], [28, 33], [28, 36], [19, 36], [19, 37], [29, 37], [25, 31], [25, 42], [25, 26], [26, 55], [55, 57], [22, 26], [29, 39], [24, 29]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
    after: {
      "cit": {"atoms": [null, null, null, null, 2, 5, null, null, null, null, 4, null, null], "changes": {"4": "order"}, "bonds": [[2, 4]]},
      "coa": {"atoms": [null, 32, null, 18, 53, 59, null, null, 56, 58, null, null, 52, 17, 22, 54, 31, 39, 20, 38, 24, 28, 33, 36, 19, 37, 29, 25, 42, 26, 55, 57, null, null, null, 27, 43, 30, 44, 35, 14, 13, 23, 41, 34, 15, 16, 60], "changes": {}, "bonds": [[18, 32], [18, 53], [53, 59], [56, 59], [56, 58], [52, 58], [17, 52], [17, 22], [22, 54], [31, 54], [31, 39], [20, 39], [20, 38], [24, 38], [24, 28], [28, 33], [28, 36], [19, 36], [19, 37], [29, 37], [25, 31], [25, 42], [25, 26], [26, 55], [55, 57], [27, 32], [27, 43], [27, 30], [30, 44], [30, 35], [14, 35], [13, 14], [13, 23], [23, 41], [23, 34], [15, 34], [15, 16], [16, 60], [22, 26], [29, 39], [24, 29]]},
    },
  },
  bmls: {source: 1755,
    terms: {"accoa": -1, "coa": 1, "glyoxylate": -1, "h": 1, "h2o": -1, "mal": 1},
    before: {
      "glyoxylate": {"atoms": [52, 54, 53, null, null], "changes": {"0": "order"}, "bonds": [[52, 53]]},
      "accoa": {"atoms": [1, 12, null, 51, 7, 6, 25, 14, 32, 4, 5, 26, 21, 35, 18, 34, 23, null, null, 9, 44, 50, null, null, 47, 49, null, null, 43, 8, 13, 45, 22, 30, 11, 29, 15, 19, 24, 27, 10, 28, 20, 16, 33, 17, 46, 48, null, null, null], "changes": {"2": "broken"}, "bonds": [[1, 12], [7, 51], [6, 7], [6, 25], [14, 25], [14, 32], [4, 14], [4, 5], [5, 26], [21, 26], [21, 35], [18, 21], [18, 34], [18, 23], [9, 23], [9, 44], [44, 50], [47, 50], [47, 49], [43, 49], [8, 43], [8, 13], [13, 45], [22, 45], [22, 30], [11, 30], [11, 29], [15, 29], [15, 19], [19, 24], [19, 27], [10, 27], [10, 28], [20, 28], [16, 22], [16, 33], [16, 17], [17, 46], [46, 48], [13, 17], [20, 30], [15, 20]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
    after: {
      "mal": {"atoms": [null, 12, null, 1, 52, 54, 53, null, null], "changes": {"3": "formed", "4": "order"}, "bonds": [[1, 12], [52, 53]]},
      "coa": {"atoms": [null, 23, null, 9, 44, 50, null, null, 47, 49, null, null, 43, 8, 13, 45, 22, 30, 11, 29, 15, 19, 24, 27, 10, 28, 20, 16, 33, 17, 46, 48, null, null, null, 18, 34, 21, 35, 26, 5, 4, 14, 32, 25, 6, 7, 51], "changes": {}, "bonds": [[9, 23], [9, 44], [44, 50], [47, 50], [47, 49], [43, 49], [8, 43], [8, 13], [13, 45], [22, 45], [22, 30], [11, 30], [11, 29], [15, 29], [15, 19], [19, 24], [19, 27], [10, 27], [10, 28], [20, 28], [16, 22], [16, 33], [16, 17], [17, 46], [46, 48], [18, 23], [18, 34], [18, 21], [21, 35], [21, 26], [5, 26], [4, 5], [4, 14], [14, 32], [14, 25], [6, 25], [6, 7], [7, 51], [13, 17], [20, 30], [15, 20]]},
    },
  },
  batp: {source: 370,
    terms: {"adp": -1, "atp": 1, "h": -1, "h2o": 1, "pi": -1},
    before: {
      "adp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 6, 16, 7, 17], "changes": {}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
      "pi": {"atoms": [null, 29, null, null, null], "changes": {}, "bonds": []},
    },
    after: {
      "atp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 29, null, null, null, 6, 16, 7, 17], "changes": {"22": "formed"}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
  },
  activateDietary: {source: 4740,
    terms: {"amp": 1, "atp": -1, "coa": -1, "fatty": -1, "palmcoa": 1, "ppi": 1},
    before: {
      "fatty": {"atoms": [32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, null, null], "changes": {}, "bonds": [[32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45], [45, 46], [46, 47]]},
      "coa": {"atoms": [null, 70, null, 57, 90, 96, null, null, 93, 95, null, null, 89, 56, 60, 91, 69, 77, 59, 76, 62, 66, 71, 74, 58, 75, 67, 63, 79, 64, 92, 94, null, null, null, 65, 80, 68, 81, 73, 53, 52, 61, 78, 72, 54, 55, 97], "changes": {}, "bonds": [[57, 70], [57, 90], [90, 96], [93, 96], [93, 95], [89, 95], [56, 89], [56, 60], [60, 91], [69, 91], [69, 77], [59, 77], [59, 76], [62, 76], [62, 66], [66, 71], [66, 74], [58, 74], [58, 75], [67, 75], [63, 69], [63, 79], [63, 64], [64, 92], [92, 94], [65, 70], [65, 80], [65, 68], [68, 81], [68, 73], [53, 73], [52, 53], [52, 61], [61, 78], [61, 72], [54, 72], [54, 55], [55, 97], [60, 64], [67, 77], [62, 67]]},
      "atp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, null, null, null, null, 27, null, null, null, null, 6, 16, 7, 17], "changes": {"18": "broken"}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
    },
    after: {
      "palmcoa": {"atoms": [32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, null, 97, 55, 54, 72, 61, 78, 52, 53, 73, 68, 81, 65, 80, 70, null, null, 57, 90, 96, null, null, 93, 95, null, null, 89, 56, 60, 91, 69, 77, 59, 76, 62, 66, 71, 74, 58, 75, 67, 63, 79, 64, 92, 94, null, null, null], "changes": {"16": "formed"}, "bonds": [[32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45], [45, 46], [46, 47], [55, 97], [54, 55], [54, 72], [61, 72], [61, 78], [52, 61], [52, 53], [53, 73], [68, 73], [68, 81], [65, 68], [65, 80], [65, 70], [57, 70], [57, 90], [90, 96], [93, 96], [93, 95], [89, 95], [56, 89], [56, 60], [60, 91], [69, 91], [69, 77], [59, 77], [59, 76], [62, 76], [62, 66], [66, 71], [66, 74], [58, 74], [58, 75], [67, 75], [63, 69], [63, 79], [63, 64], [64, 92], [92, 94], [60, 64], [67, 77], [62, 67]]},
      "amp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, null, 6, 16, 7, 17], "changes": {}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
      "ppi": {"atoms": [null, null, null, null, 27, null, null, null, null], "changes": {}, "bonds": []},
    },
  },
  gpd: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "G3PD1",
    terms: {"dhap": -1, "glycerol3p": 1, "h": -1, "nad": 1, "nadh": -1},
    before: {
      "dhap": {"atoms": [4, 3, 2, 1, 5, 6, 7, null, null, null], "changes": {"0": "order"}, "bonds": [[2, 3], [1, 2], [3, 5], [5, 6], [6, 7]]},
      "nadh": {"atoms": [38, 36, 37, 32, 31, 30, 29, 28, 27, 26, 25, 22, null, null, 21, 18, null, null, 17, 16, 15, 14, 13, 45, 46, 47, 48, 49, 54, 50, 51, 52, 53, 12, 11, 43, 44, 41, 42, 39, 40, 35, 34, 33], "changes": {"3": "order", "4": "order", "40": "order", "41": "order", "42": "order", "43": "order"}, "bonds": [[36, 38], [36, 37], [32, 36], [29, 30], [28, 29], [27, 28], [26, 27], [25, 26], [22, 25], [21, 22], [18, 21], [17, 18], [16, 17], [15, 16], [14, 15], [13, 14], [13, 45], [45, 46], [46, 47], [47, 48], [48, 49], [49, 54], [49, 50], [50, 51], [51, 52], [52, 53], [12, 13], [11, 12], [12, 43], [43, 44], [27, 41], [41, 42], [39, 41], [39, 40], [29, 39], [15, 43], [45, 53], [48, 53]]},
    },
    after: {
      "glycerol3p": {"atoms": [null, 7, null, null, 6, 5, 3, 4, 2, 1], "changes": {"6": "order"}, "bonds": [[6, 7], [5, 6], [3, 5], [2, 3], [1, 2]]},
      "nad": {"atoms": [38, 36, 37, 32, 33, 34, 35, 30, 29, 28, 27, 26, 25, 22, null, null, 21, 18, null, null, 17, 16, 15, 14, 13, 45, 46, 47, 48, 49, 54, 50, 51, 52, 53, 12, 11, 43, 44, 41, 42, 39, 40, 31], "changes": {"3": "order", "4": "order", "5": "order", "6": "order", "42": "order", "43": "order"}, "bonds": [[36, 38], [36, 37], [32, 36], [29, 30], [28, 29], [27, 28], [26, 27], [25, 26], [22, 25], [21, 22], [18, 21], [17, 18], [16, 17], [15, 16], [14, 15], [13, 14], [13, 45], [45, 46], [46, 47], [47, 48], [48, 49], [49, 54], [49, 50], [50, 51], [51, 52], [52, 53], [12, 13], [11, 12], [12, 43], [43, 44], [27, 41], [41, 42], [39, 41], [39, 40], [29, 39], [15, 43], [45, 53], [48, 53]]},
    },
  },
  ada: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "ADA",
    terms: {"adenosine": -1, "ammonium": 1, "h": -1, "h2o": -1, "inosine": 1},
    before: {
      "adenosine": {"atoms": [16, 11, 12, 13, 14, 15, 10, 9, 8, 7, 6, 5, 4, 3, 2, 19, 20, 17, 18], "changes": {"0": "broken"}, "bonds": [[11, 12], [12, 13], [13, 14], [14, 15], [10, 15], [9, 10], [8, 9], [7, 8], [6, 7], [5, 6], [4, 5], [3, 4], [2, 3], [4, 19], [19, 20], [17, 19], [17, 18], [10, 11], [6, 17], [7, 15]]},
      "h2o": {"atoms": [1], "changes": {}, "bonds": []},
    },
    after: {
      "inosine": {"atoms": [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 1, 12, 13, 14, 15, 17, 18, 19, 20], "changes": {"9": "formed"}, "bonds": [[2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [6, 17], [17, 18], [17, 19], [19, 20], [4, 19], [7, 15], [10, 15]]},
      "ammonium": {"atoms": [16], "changes": {}, "bonds": []},
    },
  },
  cps1: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "CBPSam",
    terms: {"adp": 2, "ammonium": -1, "atp": -2, "cp": 1, "h": 2, "hco3": -1, "pi": 1},
    before: {
      "ammonium": {"atoms": [1], "changes": {}, "bonds": []},
      "hco3": {"atoms": [null, 3, null, null], "changes": {}, "bonds": []},
    },
    after: {
      "cp": {"atoms": [1, 3, null, null, null, null, null, null], "changes": {"0": "formed"}, "bonds": []},
      "pi": {"atoms": [null, null, null, null, null], "changes": {}, "bonds": []},
    },
  },
  gls: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "GLUNm",
    terms: {"ammonium": 1, "gln": -1, "glu": 1, "h2o": -1},
    before: {
      "gln": {"atoms": [2, 3, null, 5, 6, 7, 11, 8, null, null], "changes": {"0": "broken"}, "bonds": [[3, 5], [5, 6], [6, 7], [7, 11], [7, 8]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
    after: {
      "glu": {"atoms": [11, 7, 6, 5, 3, null, null, 8, null, null], "changes": {}, "bonds": [[7, 11], [6, 7], [5, 6], [3, 5], [7, 8]]},
      "ammonium": {"atoms": [2], "changes": {}, "bonds": []},
    },
  },
  mat: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "METAT",
    terms: {"atp": -1, "h2o": -1, "methionine": -1, "pi": 1, "ppi": 1, "sam": 1},
    before: {
      "methionine": {"atoms": [2, 3, 4, 5, 6, 10, 7, null, null], "changes": {}, "bonds": [[2, 3], [3, 4], [4, 5], [5, 6], [6, 10], [6, 7]]},
      "atp": {"atoms": [41, 36, 37, 38, 39, 40, 35, 34, 33, 32, 13, 14, 15, 16, null, null, null, null, 21, null, null, null, null, 26, null, null, null, 30, 31, 12, 11], "changes": {}, "bonds": [[36, 41], [36, 37], [37, 38], [38, 39], [39, 40], [35, 40], [34, 35], [33, 34], [32, 33], [13, 32], [13, 14], [14, 15], [15, 16], [15, 30], [30, 31], [12, 30], [11, 12], [35, 36], [12, 13], [32, 40]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
    after: {
      "sam": {"atoms": [2, 3, 4, 5, 6, 10, 7, null, null, 16, 15, 14, 13, 32, 33, 34, 35, 36, 41, 37, 38, 39, 40, 12, 11, 30, 31], "changes": {"8": "formed"}, "bonds": [[2, 3], [3, 4], [4, 5], [5, 6], [6, 10], [6, 7], [15, 16], [14, 15], [13, 14], [13, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 41], [36, 37], [37, 38], [38, 39], [39, 40], [12, 13], [11, 12], [12, 30], [30, 31], [15, 30], [32, 40], [35, 40]]},
      "pi": {"atoms": [null, 26, null, null, null], "changes": {}, "bonds": []},
      "ppi": {"atoms": [null, null, null, null, 21, null, null, null, null], "changes": {}, "bonds": []},
    },
  },
  cbs: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "CYSTS",
    terms: {"cystath": 1, "h2o": 1, "homocys": -1, "ser": -1},
    before: {
      "homocys": {"atoms": [15, 11, 10, 9, 8, 12, null, null], "changes": {}, "bonds": [[11, 15], [10, 11], [9, 10], [8, 9], [11, 12]]},
      "ser": {"atoms": [7, 3, 2, 1, 4, null, null], "changes": {"2": "broken"}, "bonds": [[3, 7], [2, 3], [3, 4]]},
    },
    after: {
      "cystath": {"atoms": [15, 11, 10, 9, 8, 2, 3, 7, 4, null, null, 12, null, null], "changes": {"4": "formed"}, "bonds": [[11, 15], [10, 11], [9, 10], [8, 9], [2, 3], [3, 7], [3, 4], [11, 12]]},
      "h2o": {"atoms": [1], "changes": {}, "bonds": []},
    },
  },
  cth: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "CYSTGL",
    terms: {"ammonium": 1, "cys": 1, "cystath": -1, "h2o": -1, "kb": 1},
    before: {
      "cystath": {"atoms": [15, 11, 10, 9, 8, 7, 3, 2, 4, null, null, 12, null, null], "changes": {"0": "broken", "3": "broken"}, "bonds": [[10, 11], [9, 10], [7, 8], [3, 7], [2, 3], [3, 4], [11, 12]]},
      "h2o": {"atoms": [1], "changes": {}, "bonds": []},
    },
    after: {
      "cys": {"atoms": [2, 3, 7, 8, 4, null, null], "changes": {}, "bonds": [[2, 3], [3, 7], [7, 8], [3, 4]]},
      "kb": {"atoms": [9, 10, 11, 1, 12, null, null], "changes": {"2": "formed"}, "bonds": [[9, 10], [10, 11], [11, 12]]},
      "ammonium": {"atoms": [15], "changes": {}, "bonds": []},
    },
  },
  cdo: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "CYSO",
    terms: {"cys": -1, "cysteineSulfin": 1, "h": 1, "o2": -1},
    before: {
      "cys": {"atoms": [9, 5, 4, 3, 6, null, null], "changes": {}, "bonds": [[5, 9], [4, 5], [3, 4], [5, 6]]},
      "o2": {"atoms": [null, null], "changes": {}, "bonds": []},
    },
    after: {
      "cysteineSulfin": {"atoms": [9, 5, 4, 3, null, null, 6, null, null], "changes": {}, "bonds": [[5, 9], [4, 5], [3, 4], [5, 6]]},
    },
  },
  kmo: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "KYN3OX",
    terms: {"h": -1, "h2o": 1, "kyn": -1, "kyn3": 1, "nadp": 1, "nadph": -1, "o2": -1},
    before: {
      "kyn": {"atoms": [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 14, null, null], "changes": {}, "bonds": [[3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [10, 12], [12, 13], [13, 17], [13, 14], [4, 9]]},
      "o2": {"atoms": [null, null], "changes": {}, "bonds": []},
      "nadph": {"atoms": [65, 63, 64, 61, 62, 57, 20, 21, 22, 23, 24, 25, null, null, 28, 29, null, null, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 46, 42, 43, 44, 45, 47, 48, 49, null, null, null, 53, 54, 55, 56, 19, 18, 58, 59, 60], "changes": {"3": "order", "4": "order", "44": "order", "45": "order", "46": "order", "47": "order"}, "bonds": [[63, 65], [63, 64], [61, 63], [20, 57], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 28], [28, 29], [29, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 46], [41, 42], [42, 43], [43, 44], [44, 45], [36, 47], [47, 48], [48, 49], [47, 53], [53, 54], [22, 55], [55, 56], [19, 55], [18, 19], [19, 20], [34, 53], [37, 45], [40, 45]]},
    },
    after: {
      "kyn3": {"atoms": [3, 4, 5, null, 6, 7, 8, 9, 10, 11, 12, 13, 17, 14, null, null], "changes": {}, "bonds": [[3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [10, 12], [12, 13], [13, 17], [13, 14], [4, 9]]},
      "nadp": {"atoms": [65, 63, 64, 61, 60, 59, 58, 57, 20, 21, 22, 23, 24, 25, null, null, 28, 29, null, null, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 46, 42, 43, 44, 45, 47, 48, 49, null, null, null, 53, 54, 55, 56, 19, 18, 62], "changes": {"3": "order", "4": "order", "5": "order", "6": "order", "46": "order", "47": "order"}, "bonds": [[63, 65], [63, 64], [61, 63], [20, 57], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 28], [28, 29], [29, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 46], [41, 42], [42, 43], [43, 44], [44, 45], [36, 47], [47, 48], [48, 49], [47, 53], [53, 54], [22, 55], [55, 56], [19, 55], [18, 19], [19, 20], [34, 53], [37, 45], [40, 45]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
  },
  aldh7a1: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "r0594",
    terms: {"aasa": -1, "aminoadipate": 1, "h": 2, "h2o": -1, "nad": -1, "nadh": 1},
    before: {
      "aasa": {"atoms": [2, null, 4, 5, 6, 7, 11, 8, null, null], "changes": {}, "bonds": [[2, 4], [4, 5], [5, 6], [6, 7], [7, 11], [7, 8]]},
      "nad": {"atoms": [39, 37, 38, 33, 34, 35, 36, 31, 30, 29, 28, 27, 26, 23, null, null, 22, 19, null, null, 18, 17, 16, 15, 14, 46, 47, 48, 49, 50, 55, 51, 52, 53, 54, 13, 12, 44, 45, 42, 43, 40, 41, 32], "changes": {"3": "order", "4": "order", "5": "order", "6": "order", "42": "order", "43": "order"}, "bonds": [[37, 39], [37, 38], [33, 37], [30, 31], [29, 30], [28, 29], [27, 28], [26, 27], [23, 26], [22, 23], [19, 22], [18, 19], [17, 18], [16, 17], [15, 16], [14, 15], [14, 46], [46, 47], [47, 48], [48, 49], [49, 50], [50, 55], [50, 51], [51, 52], [52, 53], [53, 54], [13, 14], [12, 13], [13, 44], [44, 45], [28, 42], [42, 43], [40, 42], [40, 41], [30, 40], [16, 44], [46, 54], [49, 54]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
    after: {
      "aminoadipate": {"atoms": [11, 7, 6, 5, 4, 2, null, null, 8, null, null], "changes": {}, "bonds": [[7, 11], [6, 7], [5, 6], [4, 5], [2, 4], [7, 8]]},
      "nadh": {"atoms": [39, 37, 38, 33, 32, 31, 30, 29, 28, 27, 26, 23, null, null, 22, 19, null, null, 18, 17, 16, 15, 14, 46, 47, 48, 49, 50, 55, 51, 52, 53, 54, 13, 12, 44, 45, 42, 43, 40, 41, 36, 35, 34], "changes": {"3": "order", "4": "order", "40": "order", "41": "order", "42": "order", "43": "order"}, "bonds": [[37, 39], [37, 38], [33, 37], [30, 31], [29, 30], [28, 29], [27, 28], [26, 27], [23, 26], [22, 23], [19, 22], [18, 19], [17, 18], [16, 17], [15, 16], [14, 15], [14, 46], [46, 47], [47, 48], [48, 49], [49, 50], [50, 55], [50, 51], [51, 52], [52, 53], [53, 54], [13, 14], [12, 13], [13, 44], [44, 45], [28, 42], [42, 43], [40, 42], [40, 41], [30, 40], [16, 44], [46, 54], [49, 54]]},
    },
  },
  echIle: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "ECOAH9m",
    terms: {"h2o": -1, "ohmbcoa": 1, "tigcoa": -1},
    before: {
      "tigcoa": {"atoms": [19, 18, 17, 20, 15, 16, 14, 13, 12, 11, 9, 10, 8, 7, 6, 4, 5, 3, 2, 21, null, null, 24, 25, 26, null, null, 29, 30, null, null, 33, 34, 35, 36, 37, 38, 39, 40, 41, 46, 47, 45, 44, 43, 42, 48, 49, 50, 51, 52, null, null, null], "changes": {"1": "order"}, "bonds": [[18, 19], [17, 20], [15, 17], [15, 16], [14, 15], [13, 14], [12, 13], [11, 12], [9, 11], [9, 10], [8, 9], [7, 8], [6, 7], [4, 6], [4, 5], [3, 4], [2, 3], [3, 21], [21, 24], [24, 25], [25, 26], [26, 29], [29, 30], [30, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 46], [46, 47], [45, 46], [44, 45], [43, 44], [42, 43], [37, 48], [48, 49], [48, 50], [50, 51], [51, 52], [35, 50], [38, 42], [41, 42]]},
      "h2o": {"atoms": [1], "changes": {}, "bonds": []},
    },
    after: {
      "ohmbcoa": {"atoms": [19, 18, 1, 17, 20, 15, 16, 14, 13, 12, 11, 9, 10, 8, 7, 6, 4, 5, 3, 2, 21, null, null, 24, 25, 26, null, null, 29, 30, null, null, 33, 34, 35, 36, 37, 38, 39, 40, 41, 46, 47, 45, 44, 43, 42, 48, 49, 50, 51, 52, null, null, null], "changes": {"1": "formed", "2": "order"}, "bonds": [[18, 19], [17, 20], [15, 17], [15, 16], [14, 15], [13, 14], [12, 13], [11, 12], [9, 11], [9, 10], [8, 9], [7, 8], [6, 7], [4, 6], [4, 5], [3, 4], [2, 3], [3, 21], [21, 24], [24, 25], [25, 26], [26, 29], [29, 30], [30, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 46], [46, 47], [45, 46], [44, 45], [43, 44], [42, 43], [37, 48], [48, 49], [48, 50], [50, 51], [51, 52], [35, 50], [38, 42], [41, 42]]},
    },
  },
  echVal: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "ECOAH12m",
    terms: {"h2o": -1, "hibcoa": 1, "methacoa": -1},
    before: {
      "methacoa": {"atoms": [null, 17, null, 15, 16, 14, 13, 12, 11, 9, 10, 8, 7, 6, 4, 5, 3, 2, 20, null, null, 23, 24, 25, null, null, 28, 29, null, null, 32, 33, 34, 35, 36, 37, 38, 39, 40, 45, 46, 44, 43, 42, 41, 47, 48, 49, 50, 51, null, null, null], "changes": {}, "bonds": [[15, 17], [15, 16], [14, 15], [13, 14], [12, 13], [11, 12], [9, 11], [9, 10], [8, 9], [7, 8], [6, 7], [4, 6], [4, 5], [3, 4], [2, 3], [3, 20], [20, 23], [23, 24], [24, 25], [25, 28], [28, 29], [29, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 45], [45, 46], [44, 45], [43, 44], [42, 43], [41, 42], [36, 47], [47, 48], [47, 49], [49, 50], [50, 51], [34, 49], [37, 41], [40, 41]]},
      "h2o": {"atoms": [1], "changes": {}, "bonds": []},
    },
    after: {
      "hibcoa": {"atoms": [null, 17, null, 1, 15, 16, 14, 13, 12, 11, 9, 10, 8, 7, 6, 4, 5, 3, 2, 20, null, null, 23, 24, 25, null, null, 28, 29, null, null, 32, 33, 34, 35, 36, 37, 38, 39, 40, 45, 46, 44, 43, 42, 41, 47, 48, 49, 50, 51, null, null, null], "changes": {}, "bonds": [[15, 17], [15, 16], [14, 15], [13, 14], [12, 13], [11, 12], [9, 11], [9, 10], [8, 9], [7, 8], [6, 7], [4, 6], [4, 5], [3, 4], [2, 3], [3, 20], [20, 23], [23, 24], [24, 25], [25, 28], [28, 29], [29, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 45], [45, 46], [44, 45], [43, 44], [42, 43], [41, 42], [36, 47], [47, 48], [47, 49], [49, 50], [50, 51], [34, 49], [37, 41], [40, 41]]},
    },
  },
  hibch: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "3HBCOAHLm",
    terms: {"coa": 1, "h": 1, "h2o": -1, "hiba": 1, "hibcoa": -1},
    before: {
      "hibcoa": {"atoms": [55, 4, 3, 2, 5, null, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, null, null, 23, 24, 25, null, null, 28, 29, null, null, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 46, 42, 43, 44, 45, 47, 48, 49, 50, 51, null, null, null], "changes": {"5": "broken"}, "bonds": [[4, 55], [3, 4], [2, 3], [4, 5], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [11, 13], [13, 14], [14, 15], [15, 16], [16, 17], [16, 18], [18, 19], [18, 20], [20, 23], [23, 24], [24, 25], [25, 28], [28, 29], [29, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 46], [41, 42], [42, 43], [43, 44], [44, 45], [36, 47], [47, 48], [47, 49], [49, 50], [50, 51], [34, 49], [37, 45], [40, 45]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
    after: {
      "hiba": {"atoms": [55, 4, 3, 2, 5, null, null], "changes": {}, "bonds": [[4, 55], [3, 4], [2, 3], [4, 5]]},
      "coa": {"atoms": [null, 20, null, 23, 24, 25, null, null, 28, 29, null, null, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 46, 42, 43, 44, 45, 47, 48, 49, 50, 51, null, null, null, 18, 19, 16, 17, 15, 14, 13, 11, 12, 10, 9, 8, 7], "changes": {}, "bonds": [[20, 23], [23, 24], [24, 25], [25, 28], [28, 29], [29, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 46], [41, 42], [42, 43], [43, 44], [44, 45], [36, 47], [47, 48], [47, 49], [49, 50], [50, 51], [18, 20], [18, 19], [16, 18], [16, 17], [15, 16], [14, 15], [13, 14], [11, 13], [11, 12], [10, 11], [9, 10], [8, 9], [7, 8], [34, 49], [37, 45], [40, 45]]},
    },
  },
  thioIle: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "ACACT10m",
    terms: {"accoa": 1, "coa": -1, "kembcoa": -1, "prcoa": 1},
    before: {
      "kembcoa": {"atoms": [67, 65, 66, 64, 68, 62, 63, 61, 60, 59, 58, 56, 57, 55, 54, 53, 51, 52, 50, 49, 69, null, null, 72, 73, 74, null, null, 77, 78, null, null, 81, 82, 83, 84, 85, 86, 87, 88, 89, 94, 95, 93, 92, 91, 90, 96, 97, 98, 99, 100, null, null, null], "changes": {"2": "broken"}, "bonds": [[65, 67], [65, 66], [64, 68], [62, 64], [62, 63], [61, 62], [60, 61], [59, 60], [58, 59], [56, 58], [56, 57], [55, 56], [54, 55], [53, 54], [51, 53], [51, 52], [50, 51], [49, 50], [50, 69], [69, 72], [72, 73], [73, 74], [74, 77], [77, 78], [78, 81], [81, 82], [82, 83], [83, 84], [84, 85], [85, 86], [86, 87], [87, 88], [88, 89], [89, 94], [94, 95], [93, 94], [92, 93], [91, 92], [90, 91], [85, 96], [96, 97], [96, 98], [98, 99], [99, 100], [83, 98], [86, 90], [89, 90]]},
      "coa": {"atoms": [null, 14, null, 17, 18, 19, null, null, 22, 23, null, null, 26, 27, 28, 29, 30, 31, 32, 33, 34, 39, 40, 38, 37, 36, 35, 41, 42, 43, 44, 45, null, null, null, 2, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], "changes": {}, "bonds": [[14, 17], [17, 18], [18, 19], [19, 22], [22, 23], [23, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 39], [39, 40], [38, 39], [37, 38], [36, 37], [35, 36], [30, 41], [41, 42], [41, 43], [43, 44], [44, 45], [2, 14], [1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [8, 9], [8, 10], [10, 11], [11, 12], [12, 13], [28, 43], [31, 35], [34, 35]]},
    },
    after: {
      "prcoa": {"atoms": [68, 64, 62, 63, 61, 60, 59, 58, 56, 57, 55, 54, 53, 51, 52, 50, 49, 69, null, null, 72, 73, 74, null, null, 77, 78, null, null, 81, 82, 83, 84, 85, 86, 87, 88, 89, 94, 95, 93, 92, 91, 90, 96, 97, 98, 99, 100, null, null, null], "changes": {}, "bonds": [[64, 68], [62, 64], [62, 63], [61, 62], [60, 61], [59, 60], [58, 59], [56, 58], [56, 57], [55, 56], [54, 55], [53, 54], [51, 53], [51, 52], [50, 51], [49, 50], [50, 69], [69, 72], [72, 73], [73, 74], [74, 77], [77, 78], [78, 81], [81, 82], [82, 83], [83, 84], [84, 85], [85, 86], [86, 87], [87, 88], [88, 89], [89, 94], [94, 95], [93, 94], [92, 93], [91, 92], [90, 91], [85, 96], [96, 97], [96, 98], [98, 99], [99, 100], [83, 98], [86, 90], [89, 90]]},
      "accoa": {"atoms": [67, 65, 66, 13, 12, 11, 10, 8, 9, 7, 6, 5, 3, 4, 2, 1, 14, null, null, 17, 18, 19, null, null, 22, 23, null, null, 26, 27, 28, 29, 30, 31, 32, 33, 34, 39, 40, 38, 37, 36, 35, 41, 42, 43, 44, 45, null, null, null], "changes": {"2": "formed"}, "bonds": [[65, 67], [65, 66], [12, 13], [11, 12], [10, 11], [8, 10], [8, 9], [7, 8], [6, 7], [5, 6], [3, 5], [3, 4], [2, 3], [1, 2], [2, 14], [14, 17], [17, 18], [18, 19], [19, 22], [22, 23], [23, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 39], [39, 40], [38, 39], [37, 38], [36, 37], [35, 36], [30, 41], [41, 42], [41, 43], [43, 44], [44, 45], [28, 43], [31, 35], [34, 35]]},
    },
  },
  hmg2: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "HMGCOASi",
    terms: {"aacoa": -1, "accoa": -1, "coa": 1, "h": 1, "h2o": -1, "hmgcoa": 1},
    before: {
      "aacoa": {"atoms": [71, 69, 70, 68, 66, 67, 65, 64, 63, 62, 60, 61, 59, 58, 57, 55, 56, 54, 53, 72, null, null, 75, 76, 77, null, null, 80, 81, null, null, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 98, 94, 95, 96, 97, 99, 100, 101, 102, 103, null, null, null], "changes": {"1": "order"}, "bonds": [[69, 71], [68, 69], [66, 68], [66, 67], [65, 66], [64, 65], [63, 64], [62, 63], [60, 62], [60, 61], [59, 60], [58, 59], [57, 58], [55, 57], [55, 56], [54, 55], [53, 54], [54, 72], [72, 75], [75, 76], [76, 77], [77, 80], [80, 81], [81, 84], [84, 85], [85, 86], [86, 87], [87, 88], [88, 89], [89, 90], [90, 91], [91, 92], [92, 93], [93, 98], [93, 94], [94, 95], [95, 96], [96, 97], [88, 99], [99, 100], [99, 101], [101, 102], [102, 103], [86, 101], [89, 97], [92, 97]]},
      "accoa": {"atoms": [17, 15, null, 14, 13, 12, 11, 9, 10, 8, 7, 6, 4, 5, 3, 2, 18, null, null, 21, 22, 23, null, null, 26, 27, null, null, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 44, 40, 41, 42, 43, 45, 46, 47, 48, 49, null, null, null], "changes": {"2": "broken"}, "bonds": [[15, 17], [13, 14], [12, 13], [11, 12], [9, 11], [9, 10], [8, 9], [7, 8], [6, 7], [4, 6], [4, 5], [3, 4], [2, 3], [3, 18], [18, 21], [21, 22], [22, 23], [23, 26], [26, 27], [27, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 44], [39, 40], [40, 41], [41, 42], [42, 43], [34, 45], [45, 46], [45, 47], [47, 48], [48, 49], [32, 47], [35, 43], [38, 43]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
    after: {
      "hmgcoa": {"atoms": [null, 72, null, 75, 76, 77, null, null, 80, 81, null, null, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 98, 94, 95, 96, 97, 99, 100, 101, 102, 103, null, null, null, 54, 53, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 71, 70, 17, 15, null, null], "changes": {"52": "order", "53": "formed"}, "bonds": [[72, 75], [75, 76], [76, 77], [77, 80], [80, 81], [81, 84], [84, 85], [85, 86], [86, 87], [87, 88], [88, 89], [89, 90], [90, 91], [91, 92], [92, 93], [93, 98], [93, 94], [94, 95], [95, 96], [96, 97], [88, 99], [99, 100], [99, 101], [101, 102], [102, 103], [54, 72], [53, 54], [54, 55], [55, 56], [55, 57], [57, 58], [58, 59], [59, 60], [60, 61], [60, 62], [62, 63], [63, 64], [64, 65], [65, 66], [66, 67], [66, 68], [68, 69], [69, 71], [15, 17], [86, 101], [89, 97], [92, 97]]},
      "coa": {"atoms": [null, 18, null, 21, 22, 23, null, null, 26, 27, null, null, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 44, 40, 41, 42, 43, 45, 46, 47, 48, 49, null, null, null, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], "changes": {}, "bonds": [[18, 21], [21, 22], [22, 23], [23, 26], [26, 27], [27, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 44], [39, 40], [40, 41], [41, 42], [42, 43], [34, 45], [45, 46], [45, 47], [47, 48], [48, 49], [3, 18], [2, 3], [3, 4], [4, 5], [4, 6], [6, 7], [7, 8], [8, 9], [9, 10], [9, 11], [11, 12], [12, 13], [13, 14], [32, 47], [35, 43], [38, 43]]},
    },
  },
  acetoneBranch: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "ADCim",
    terms: {"acac": -1, "acetone": 1, "co2": 1, "h": -1},
    before: {
      "acac": {"atoms": [null, 2, 3, null, 5, null, null], "changes": {}, "bonds": [[2, 3]]},
    },
    after: {
      "acetone": {"atoms": [null, 2, null, 3], "changes": {}, "bonds": [[2, 3]]},
      "co2": {"atoms": [null, 5, null], "changes": {}, "bonds": []},
    },
  },
  chka: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "CHOLK",
    terms: {"adp": 1, "atp": -1, "choline": -1, "h": 1, "phosphocholine": 1},
    before: {
      "choline": {"atoms": [null, 4, null, null, 3, 2, 1], "changes": {}, "bonds": [[3, 4], [2, 3], [1, 2]]},
      "atp": {"atoms": [38, 33, 34, 35, 36, 37, 32, 31, 30, 29, 10, 11, 12, 13, 14, 15, null, null, 18, 19, null, null, null, 23, null, null, null, 27, 28, 9, 8], "changes": {}, "bonds": [[33, 38], [33, 34], [34, 35], [35, 36], [36, 37], [32, 37], [31, 32], [30, 31], [29, 30], [10, 29], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 18], [18, 19], [12, 27], [27, 28], [9, 27], [8, 9], [32, 33], [9, 10], [29, 37]]},
    },
    after: {
      "phosphocholine": {"atoms": [null, 4, null, null, 3, 2, 1, 23, null, null, null], "changes": {"6": "formed"}, "bonds": [[3, 4], [2, 3], [1, 2]]},
      "adp": {"atoms": [38, 33, 34, 35, 36, 37, 32, 31, 30, 29, 10, 11, 12, 13, 14, 15, null, null, 18, 19, null, null, null, 27, 28, 9, 8], "changes": {}, "bonds": [[33, 38], [33, 34], [34, 35], [35, 36], [36, 37], [32, 37], [31, 32], [30, 31], [29, 30], [10, 29], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 18], [18, 19], [12, 27], [27, 28], [9, 27], [8, 9], [32, 33], [9, 10], [29, 37]]},
    },
  },
  spt: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "SERPT",
    terms: {"co2": 1, "coa": 1, "h": -1, "ketosphinganine": 1, "palmcoa": -1, "ser": -1},
    before: {
      "ser": {"atoms": [7, 3, 2, 1, 4, null, null], "changes": {"3": "broken"}, "bonds": [[3, 7], [2, 3], [1, 2]]},
      "palmcoa": {"atoms": [37, 36, 35, 34, 33, 32, 31, 30, 29, 28, 27, 26, 25, 24, 23, 21, 22, 20, 19, 18, 17, 15, 16, 14, 13, 12, 10, 11, 9, 8, 38, null, null, 41, 42, 43, null, null, 46, 47, null, null, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 64, 60, 61, 62, 63, 65, 66, 67, 68, 69, null, null, null], "changes": {"16": "broken"}, "bonds": [[36, 37], [35, 36], [34, 35], [33, 34], [32, 33], [31, 32], [30, 31], [29, 30], [28, 29], [27, 28], [26, 27], [25, 26], [24, 25], [23, 24], [21, 23], [21, 22], [19, 20], [18, 19], [17, 18], [15, 17], [15, 16], [14, 15], [13, 14], [12, 13], [10, 12], [10, 11], [9, 10], [8, 9], [9, 38], [38, 41], [41, 42], [42, 43], [43, 46], [46, 47], [47, 50], [50, 51], [51, 52], [52, 53], [53, 54], [54, 55], [55, 56], [56, 57], [57, 58], [58, 59], [59, 64], [59, 60], [60, 61], [61, 62], [62, 63], [54, 65], [65, 66], [65, 67], [67, 68], [68, 69], [52, 67], [55, 63], [58, 63]]},
    },
    after: {
      "ketosphinganine": {"atoms": [37, 36, 35, 34, 33, 32, 31, 30, 29, 28, 27, 26, 25, 24, 23, 21, 22, 3, 7, 2, 1], "changes": {"16": "formed"}, "bonds": [[36, 37], [35, 36], [34, 35], [33, 34], [32, 33], [31, 32], [30, 31], [29, 30], [28, 29], [27, 28], [26, 27], [25, 26], [24, 25], [23, 24], [21, 23], [21, 22], [3, 7], [2, 3], [1, 2]]},
      "coa": {"atoms": [null, 38, null, 41, 42, 43, null, null, 46, 47, null, null, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 64, 60, 61, 62, 63, 65, 66, 67, 68, 69, null, null, null, 9, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], "changes": {}, "bonds": [[38, 41], [41, 42], [42, 43], [43, 46], [46, 47], [47, 50], [50, 51], [51, 52], [52, 53], [53, 54], [54, 55], [55, 56], [56, 57], [57, 58], [58, 59], [59, 64], [59, 60], [60, 61], [61, 62], [62, 63], [54, 65], [65, 66], [65, 67], [67, 68], [68, 69], [9, 38], [8, 9], [9, 10], [10, 11], [10, 12], [12, 13], [13, 14], [14, 15], [15, 16], [15, 17], [17, 18], [18, 19], [19, 20], [52, 67], [55, 63], [58, 63]]},
      "co2": {"atoms": [null, 4, null], "changes": {}, "bonds": []},
    },
  },
  fasCond: {source: "https://pubmed.ncbi.nlm.nih.gov/12196027/",
    terms: {"acacp": -1, "acp": 1, "co2": 1, "h": -1, "ketoacp": 1, "malacp": -1},
    before: {
      "acacp": {"atoms": [null, 1, 2, 3, null], "changes": {"0": "broken"}, "bonds": [[1, 2], [1, 3]]},
      "malacp": {"atoms": [7, 4, 6, 5, null, null, null, null], "changes": {"3": "broken"}, "bonds": [[4, 5], [4, 6], [4, 7]]},
    },
    after: {
      "ketoacp": {"atoms": [7, 4, 6, 5, 1, 2, 3, null], "changes": {"3": "formed"}, "bonds": [[1, 2], [1, 3], [4, 5], [4, 6], [4, 7]]},
    },
  },
  fasKR: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"h": -1, "ketoacp": -1, "nadp": 1, "nadph": -1, "ohacp": 1},
    before: {
      "ketoacp": {"atoms": [7, 1, 5, 2, 3, 4, 6, null], "changes": {"5": "order"}, "bonds": [[1, 2], [1, 5], [1, 7], [2, 3], [3, 4]]},
    },
    after: {
      "ohacp": {"atoms": [4, 3, 6, 2, 1, 5, 7, null], "changes": {"1": "order"}, "bonds": [[1, 2], [1, 5], [1, 7], [2, 3], [3, 4]]},
    },
  },
  fasDH: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"enacp": 1, "h2o": 1, "ohacp": -1},
    before: {
      "ohacp": {"atoms": [4, 3, null, 2, 1, 5, 6, null], "changes": {"1": "broken", "2": "order"}, "bonds": [[1, 2], [1, 5], [1, 6], [3, 4]]},
    },
    after: {
      "enacp": {"atoms": [4, 3, 2, 1, 5, 6, null], "changes": {"1": "order"}, "bonds": [[1, 2], [1, 5], [1, 6], [3, 4]]},
    },
  },
  fasER: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"butacp": 1, "enacp": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "enacp": {"atoms": [4, 3, 2, 1, 5, 6, null], "changes": {"1": "order"}, "bonds": [[1, 2], [1, 5], [1, 6], [3, 4]]},
    },
    after: {
      "butacp": {"atoms": [6, 1, 5, 2, 3, 4, null], "changes": {"3": "order"}, "bonds": [[1, 2], [1, 5], [1, 6], [3, 4]]},
    },
  },
  betaDehydrogenase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"enoyl16": 1, "etf": -1, "etfh2": 1, "palmcoa": -1},
    before: {
      "palmcoa": {"atoms": [8, 7, 6, 5, 4, 3, 2, 16, 15, 14, 13, 12, 11, 10, 9, 1, 17, 18, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"13": "order"}, "bonds": [[1, 9], [1, 17], [1, 18], [2, 3], [2, 16], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
    },
    after: {
      "enoyl16": {"atoms": [8, 7, 6, 5, 4, 3, 2, 16, 15, 14, 13, 12, 11, 10, 9, 1, 17, 18, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"13": "order"}, "bonds": [[1, 9], [1, 17], [1, 18], [2, 3], [2, 16], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
    },
  },
  betaHydratase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"enoyl16": -1, "h2o": -1, "ohacyl16": 1},
    before: {
      "enoyl16": {"atoms": [8, 7, 6, 5, 4, 3, 2, 16, 15, 14, 13, 12, 11, 10, 9, 1, 17, 18, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"13": "order"}, "bonds": [[1, 9], [1, 17], [1, 18], [2, 3], [2, 16], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
    },
    after: {
      "ohacyl16": {"atoms": [8, 7, 6, 5, 4, 3, 2, 16, 15, 14, 13, 12, 11, 10, null, 9, 1, 17, 18, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"13": "formed", "14": "order"}, "bonds": [[1, 9], [1, 17], [1, 18], [2, 3], [2, 16], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
    },
  },
  betaHydroxy: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"h": 1, "ketoacyl16": 1, "nad": -1, "nadh": 1, "ohacyl16": -1},
    before: {
      "ohacyl16": {"atoms": [8, 7, 6, 5, 4, 3, 2, 16, 15, 14, 13, 12, 11, 10, 18, 9, 1, 17, 19, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"13": "order"}, "bonds": [[1, 9], [1, 17], [1, 19], [2, 3], [2, 16], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
    },
    after: {
      "ketoacyl16": {"atoms": [8, 7, 6, 5, 4, 3, 2, 16, 15, 14, 13, 12, 11, 10, 18, 9, 1, 17, 19, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"13": "order"}, "bonds": [[1, 9], [1, 17], [1, 19], [2, 3], [2, 16], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
    },
  },
  betaThiolase: {source: "https://www.ebi.ac.uk/thornton-srv/m-csa/entry/77/",
    terms: {"accoa": 1, "coa": -1, "ketoacyl16": -1, "myrcoa": 1},
    before: {
      "ketoacyl16": {"atoms": [8, 7, 6, 5, 4, 3, 2, 16, 15, 14, 13, 12, 11, 10, 18, 9, 1, 17, 19, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"14": "broken"}, "bonds": [[1, 9], [1, 17], [1, 19], [2, 3], [2, 16], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [10, 11], [10, 18], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
    },
    after: {
      "accoa": {"atoms": [9, 1, 17, 19, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {}, "bonds": [[1, 9], [1, 17], [1, 19]]},
      "myrcoa": {"atoms": [8, 7, 6, 5, 4, 3, 2, 16, 15, 14, 13, 12, 11, 10, 18, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"14": "formed"}, "bonds": [[2, 3], [2, 16], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [10, 11], [10, 18], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
    },
  },
  oddC5Thiolase: {source: "https://www.ebi.ac.uk/thornton-srv/m-csa/entry/77/",
    terms: {"accoa": 1, "coa": -1, "oddC5Ketoacyl": -1, "prcoa": 1},
    before: {
      "oddC5Ketoacyl": {"atoms": [5, 4, 3, 7, 2, 1, 6, 8, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"3": "broken"}, "bonds": [[1, 2], [1, 6], [1, 8], [3, 4], [3, 7], [4, 5]]},
    },
    after: {
      "accoa": {"atoms": [2, 1, 6, 8, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {}, "bonds": [[1, 2], [1, 6], [1, 8]]},
      "prcoa": {"atoms": [5, 4, 3, 7, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"3": "formed"}, "bonds": [[3, 4], [3, 7], [4, 5]]},
    },
  },
  peroxHydratase: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "r0716",
    terms: {"enoyl16": -1, "h2o": -1, "ohacyl16": 1},
    before: {
      "enoyl16": {"atoms": [31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 15, 16, 14, 13, 12, 11, 9, 10, 8, 7, 6, 4, 5, 3, 2, 32, null, null, 35, 36, 37, null, null, 40, 41, null, null, 44, 45, 46, 47, 48, 49, 50, 51, 52, 57, 58, 56, 55, 54, 53, 59, 60, 61, 62, 63, null, null, null], "changes": {"13": "order"}, "bonds": [[30, 31], [29, 30], [28, 29], [27, 28], [26, 27], [25, 26], [24, 25], [23, 24], [22, 23], [21, 22], [20, 21], [19, 20], [18, 19], [15, 17], [15, 16], [14, 15], [13, 14], [12, 13], [11, 12], [9, 11], [9, 10], [8, 9], [7, 8], [6, 7], [4, 6], [4, 5], [3, 4], [2, 3], [3, 32], [32, 35], [35, 36], [36, 37], [37, 40], [40, 41], [41, 44], [44, 45], [45, 46], [46, 47], [47, 48], [48, 49], [49, 50], [50, 51], [51, 52], [52, 57], [57, 58], [56, 57], [55, 56], [54, 55], [53, 54], [48, 59], [59, 60], [59, 61], [61, 62], [62, 63], [46, 61], [49, 53], [52, 53]]},
      "h2o": {"atoms": [1], "changes": {}, "bonds": []},
    },
    after: {
      "ohacyl16": {"atoms": [31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 1, 17, 15, 16, 14, 13, 12, 11, 9, 10, 8, 7, 6, 4, 5, 3, 2, 32, null, null, 35, 36, 37, null, null, 40, 41, null, null, 44, 45, 46, 47, 48, 49, 50, 51, 52, 57, 58, 56, 55, 54, 53, 59, 60, 61, 62, 63, null, null, null], "changes": {"13": "formed", "14": "order"}, "bonds": [[30, 31], [29, 30], [28, 29], [27, 28], [26, 27], [25, 26], [24, 25], [23, 24], [22, 23], [21, 22], [20, 21], [19, 20], [18, 19], [15, 17], [15, 16], [14, 15], [13, 14], [12, 13], [11, 12], [9, 11], [9, 10], [8, 9], [7, 8], [6, 7], [4, 6], [4, 5], [3, 4], [2, 3], [3, 32], [32, 35], [35, 36], [36, 37], [37, 40], [40, 41], [41, 44], [44, 45], [45, 46], [46, 47], [47, 48], [48, 49], [49, 50], [50, 51], [51, 52], [52, 57], [57, 58], [56, 57], [55, 56], [54, 55], [53, 54], [48, 59], [59, 60], [59, 61], [61, 62], [62, 63], [46, 61], [49, 53], [52, 53]]},
    },
  },
  peroxThiolase: {source: "https://www.ebi.ac.uk/thornton-srv/m-csa/entry/77/",
    terms: {"accoa": 1, "coa": -1, "ketoacyl16": -1, "myrcoa": 1},
    before: {
      "ketoacyl16": {"atoms": [8, 7, 6, 5, 4, 3, 2, 16, 15, 14, 13, 12, 11, 10, 18, 9, 1, 17, 19, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"14": "broken"}, "bonds": [[1, 9], [1, 17], [1, 19], [2, 3], [2, 16], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [10, 11], [10, 18], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
    },
    after: {
      "accoa": {"atoms": [9, 1, 17, 19, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {}, "bonds": [[1, 9], [1, 17], [1, 19]]},
      "myrcoa": {"atoms": [8, 7, 6, 5, 4, 3, 2, 16, 15, 14, 13, 12, 11, 10, 18, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"14": "formed"}, "bonds": [[2, 3], [2, 16], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [10, 11], [10, 18], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
    },
  },
  myristateActivation: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "FACOAL140i",
    terms: {"amp": 1, "atp": -1, "coa": -1, "myrcoa": 1, "myristate": -1, "ppi": 1},
    before: {
      "myristate": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14]]},
      "coa": {"atoms": [null, 61, null, 64, 65, 66, null, null, 69, 70, null, null, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 87, 83, 84, 85, 86, 88, 89, 90, 91, 92, null, null, null, 49, 48, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60], "changes": {}, "bonds": [[61, 64], [64, 65], [65, 66], [66, 69], [69, 70], [70, 73], [73, 74], [74, 75], [75, 76], [76, 77], [77, 78], [78, 79], [79, 80], [80, 81], [81, 82], [82, 87], [82, 83], [83, 84], [84, 85], [85, 86], [77, 88], [88, 89], [88, 90], [90, 91], [91, 92], [49, 61], [48, 49], [49, 50], [50, 51], [50, 52], [52, 53], [53, 54], [54, 55], [55, 56], [55, 57], [57, 58], [58, 59], [59, 60], [75, 90], [78, 86], [81, 86]]},
      "atp": {"atoms": [47, 42, 43, 44, 45, 46, 41, 40, 39, 38, 19, 20, 21, 22, 23, 24, null, null, null, null, null, null, 31, null, null, null, null, 36, 37, 18, 17], "changes": {}, "bonds": [[42, 47], [42, 43], [43, 44], [44, 45], [45, 46], [41, 46], [40, 41], [39, 40], [38, 39], [19, 38], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [21, 36], [36, 37], [18, 36], [17, 18], [41, 42], [18, 19], [38, 46]]},
    },
    after: {
      "myrcoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, null, 60, 59, 58, 57, 55, 56, 54, 53, 52, 50, 51, 49, 48, 61, null, null, 64, 65, 66, null, null, 69, 70, null, null, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 87, 83, 84, 85, 86, 88, 89, 90, 91, 92, null, null, null], "changes": {"14": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [59, 60], [58, 59], [57, 58], [55, 57], [55, 56], [54, 55], [53, 54], [52, 53], [50, 52], [50, 51], [49, 50], [48, 49], [49, 61], [61, 64], [64, 65], [65, 66], [66, 69], [69, 70], [70, 73], [73, 74], [74, 75], [75, 76], [76, 77], [77, 78], [78, 79], [79, 80], [80, 81], [81, 82], [82, 87], [82, 83], [83, 84], [84, 85], [85, 86], [77, 88], [88, 89], [88, 90], [90, 91], [91, 92], [75, 90], [78, 86], [81, 86]]},
      "amp": {"atoms": [47, 42, 43, 44, 45, 46, 41, 40, 39, 38, 19, 20, 21, 22, 23, 24, null, null, null, 36, 37, 18, 17], "changes": {}, "bonds": [[42, 47], [42, 43], [43, 44], [44, 45], [45, 46], [41, 46], [40, 41], [39, 40], [38, 39], [19, 38], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [21, 36], [36, 37], [18, 36], [17, 18], [41, 42], [18, 19], [38, 46]]},
      "ppi": {"atoms": [null, null, null, null, 31, null, null, null, null], "changes": {}, "bonds": []},
    },
  },
  hmg1: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "HMGCOASi",
    terms: {"aacoa": -1, "accoa": -1, "coa": 1, "h": 1, "h2o": -1, "hmgcoa": 1},
    before: {
      "aacoa": {"atoms": [71, 69, 70, 68, 66, 67, 65, 64, 63, 62, 60, 61, 59, 58, 57, 55, 56, 54, 53, 72, null, null, 75, 76, 77, null, null, 80, 81, null, null, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 98, 94, 95, 96, 97, 99, 100, 101, 102, 103, null, null, null], "changes": {"1": "order"}, "bonds": [[69, 71], [68, 69], [66, 68], [66, 67], [65, 66], [64, 65], [63, 64], [62, 63], [60, 62], [60, 61], [59, 60], [58, 59], [57, 58], [55, 57], [55, 56], [54, 55], [53, 54], [54, 72], [72, 75], [75, 76], [76, 77], [77, 80], [80, 81], [81, 84], [84, 85], [85, 86], [86, 87], [87, 88], [88, 89], [89, 90], [90, 91], [91, 92], [92, 93], [93, 98], [93, 94], [94, 95], [95, 96], [96, 97], [88, 99], [99, 100], [99, 101], [101, 102], [102, 103], [86, 101], [89, 97], [92, 97]]},
      "accoa": {"atoms": [17, 15, null, 14, 13, 12, 11, 9, 10, 8, 7, 6, 4, 5, 3, 2, 18, null, null, 21, 22, 23, null, null, 26, 27, null, null, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 44, 40, 41, 42, 43, 45, 46, 47, 48, 49, null, null, null], "changes": {"2": "broken"}, "bonds": [[15, 17], [13, 14], [12, 13], [11, 12], [9, 11], [9, 10], [8, 9], [7, 8], [6, 7], [4, 6], [4, 5], [3, 4], [2, 3], [3, 18], [18, 21], [21, 22], [22, 23], [23, 26], [26, 27], [27, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 44], [39, 40], [40, 41], [41, 42], [42, 43], [34, 45], [45, 46], [45, 47], [47, 48], [48, 49], [32, 47], [35, 43], [38, 43]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
    after: {
      "hmgcoa": {"atoms": [null, 72, null, 75, 76, 77, null, null, 80, 81, null, null, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 98, 94, 95, 96, 97, 99, 100, 101, 102, 103, null, null, null, 54, 53, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 71, 70, 17, 15, null, null], "changes": {"52": "order", "53": "formed"}, "bonds": [[72, 75], [75, 76], [76, 77], [77, 80], [80, 81], [81, 84], [84, 85], [85, 86], [86, 87], [87, 88], [88, 89], [89, 90], [90, 91], [91, 92], [92, 93], [93, 98], [93, 94], [94, 95], [95, 96], [96, 97], [88, 99], [99, 100], [99, 101], [101, 102], [102, 103], [54, 72], [53, 54], [54, 55], [55, 56], [55, 57], [57, 58], [58, 59], [59, 60], [60, 61], [60, 62], [62, 63], [63, 64], [64, 65], [65, 66], [66, 67], [66, 68], [68, 69], [69, 71], [15, 17], [86, 101], [89, 97], [92, 97]]},
      "coa": {"atoms": [null, 18, null, 21, 22, 23, null, null, 26, 27, null, null, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 44, 40, 41, 42, 43, 45, 46, 47, 48, 49, null, null, null, 3, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], "changes": {}, "bonds": [[18, 21], [21, 22], [22, 23], [23, 26], [26, 27], [27, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 44], [39, 40], [40, 41], [41, 42], [42, 43], [34, 45], [45, 46], [45, 47], [47, 48], [48, 49], [3, 18], [2, 3], [3, 4], [4, 5], [4, 6], [6, 7], [7, 8], [8, 9], [9, 10], [9, 11], [11, 12], [12, 13], [13, 14], [32, 47], [35, 43], [38, 43]]},
    },
  },
  idi: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "IPDDI",
    terms: {"dmapp": 1, "ipp": -1},
    before: {
      "ipp": {"atoms": [null, 2, null, 4, 5, 6, 7, null, null, 10, 11, null, null, null], "changes": {"2": "order"}, "bonds": [[4, 5], [5, 6], [6, 7], [7, 10], [10, 11]]},
    },
    after: {
      "dmapp": {"atoms": [null, 2, null, 4, 5, 6, 7, null, null, 10, 11, null, null, null], "changes": {"2": "order"}, "bonds": [[4, 5], [5, 6], [6, 7], [7, 10], [10, 11]]},
    },
  },
  fasOddCond: {source: "https://pubmed.ncbi.nlm.nih.gov/12196027/",
    terms: {"acp": 1, "co2": 1, "h": -1, "ketoC5ACP": 1, "malacp": -1, "propACP": -1},
    before: {
      "propACP": {"atoms": [3, 2, 1, 4, null, null], "changes": {"3": "broken"}, "bonds": [[1, 2], [1, 4], [2, 3]]},
      "malacp": {"atoms": [8, 5, 7, 6, null, null, null, null], "changes": {"3": "broken"}, "bonds": [[5, 6], [5, 7], [5, 8]]},
    },
    after: {
      "ketoC5ACP": {"atoms": [3, 2, 1, 4, 6, 5, 7, 8, null], "changes": {"3": "formed"}, "bonds": [[1, 2], [1, 4], [2, 3], [5, 6], [5, 7], [5, 8]]},
    },
  },
  fasCondC6: {source: "https://pubmed.ncbi.nlm.nih.gov/12196027/",
    terms: {"acp": 1, "butacp": -1, "co2": 1, "fasKetoC6ACP": 1, "h": -1, "malacp": -1},
    before: {
      "butacp": {"atoms": [null, 1, 5, 2, 3, 4, null], "changes": {"0": "broken"}, "bonds": [[1, 2], [1, 5], [2, 3], [3, 4]]},
      "malacp": {"atoms": [9, 6, 8, 7, null, null, null, null], "changes": {"3": "broken"}, "bonds": [[6, 7], [6, 8], [6, 9]]},
    },
    after: {
      "fasKetoC6ACP": {"atoms": [9, 6, 8, 7, 1, 5, 2, 3, 4, null], "changes": {"3": "formed"}, "bonds": [[1, 2], [1, 5], [2, 3], [3, 4], [6, 7], [6, 8], [6, 9]]},
    },
  },
  fasCondC8: {source: "https://pubmed.ncbi.nlm.nih.gov/12196027/",
    terms: {"acp": 1, "co2": 1, "fasC6ACP": -1, "fasKetoC8ACP": 1, "h": -1, "malacp": -1},
    before: {
      "fasC6ACP": {"atoms": [null, 1, 7, 2, 3, 4, 5, 6, null], "changes": {"0": "broken"}, "bonds": [[1, 2], [1, 7], [2, 3], [3, 4], [4, 5], [5, 6]]},
      "malacp": {"atoms": [11, 8, 10, 9, null, null, null, null], "changes": {"3": "broken"}, "bonds": [[8, 9], [8, 10], [8, 11]]},
    },
    after: {
      "fasKetoC8ACP": {"atoms": [11, 8, 10, 9, 1, 7, 2, 3, 4, 5, 6, null], "changes": {"3": "formed"}, "bonds": [[1, 2], [1, 7], [2, 3], [3, 4], [4, 5], [5, 6], [8, 9], [8, 10], [8, 11]]},
    },
  },
  fasCondC10: {source: "https://pubmed.ncbi.nlm.nih.gov/12196027/",
    terms: {"acp": 1, "co2": 1, "fasC8ACP": -1, "fasKetoC10ACP": 1, "h": -1, "malacp": -1},
    before: {
      "fasC8ACP": {"atoms": [null, 1, 9, 2, 3, 4, 5, 6, 7, 8, null], "changes": {"0": "broken"}, "bonds": [[1, 2], [1, 9], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]]},
      "malacp": {"atoms": [13, 10, 12, 11, null, null, null, null], "changes": {"3": "broken"}, "bonds": [[10, 11], [10, 12], [10, 13]]},
    },
    after: {
      "fasKetoC10ACP": {"atoms": [13, 10, 12, 11, 1, 9, 2, 3, 4, 5, 6, 7, 8, null], "changes": {"3": "formed"}, "bonds": [[1, 2], [1, 9], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [10, 11], [10, 12], [10, 13]]},
    },
  },
  fasCondC12: {source: "https://pubmed.ncbi.nlm.nih.gov/12196027/",
    terms: {"acp": 1, "co2": 1, "fasC10ACP": -1, "fasKetoC12ACP": 1, "h": -1, "malacp": -1},
    before: {
      "fasC10ACP": {"atoms": [null, 1, 11, 3, 4, 5, 6, 7, 8, 9, 10, 2, null], "changes": {"0": "broken"}, "bonds": [[1, 3], [1, 11], [2, 10], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10]]},
      "malacp": {"atoms": [15, 12, 14, 13, null, null, null, null], "changes": {"3": "broken"}, "bonds": [[12, 13], [12, 14], [12, 15]]},
    },
    after: {
      "fasKetoC12ACP": {"atoms": [15, 12, 14, 13, 1, 11, 3, 4, 5, 6, 7, 8, 9, 10, 2, null], "changes": {"3": "formed"}, "bonds": [[1, 3], [1, 11], [2, 10], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [12, 13], [12, 14], [12, 15]]},
    },
  },
  fasCondC14: {source: "https://pubmed.ncbi.nlm.nih.gov/12196027/",
    terms: {"acp": 1, "co2": 1, "fasC12ACP": -1, "fasKetoC14ACP": 1, "h": -1, "malacp": -1},
    before: {
      "fasC12ACP": {"atoms": [4, 3, 2, 12, 11, 10, 9, 8, 7, 6, 5, 1, 13, null, null], "changes": {"12": "broken"}, "bonds": [[1, 5], [1, 13], [2, 3], [2, 12], [3, 4], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12]]},
      "malacp": {"atoms": [17, 14, 16, 15, null, null, null, null], "changes": {"3": "broken"}, "bonds": [[14, 15], [14, 16], [14, 17]]},
    },
    after: {
      "fasKetoC14ACP": {"atoms": [17, 14, 16, 15, 1, 13, 5, 6, 7, 8, 9, 10, 11, 12, 2, 3, 4, null], "changes": {"3": "formed"}, "bonds": [[1, 5], [1, 13], [2, 3], [2, 12], [3, 4], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [14, 15], [14, 16], [14, 17]]},
    },
  },
  fasCondC16: {source: "https://pubmed.ncbi.nlm.nih.gov/12196027/",
    terms: {"acp": 1, "co2": 1, "fasC14ACP": -1, "fasKetoC16ACP": 1, "h": -1, "malacp": -1},
    before: {
      "fasC14ACP": {"atoms": [null, 1, 15, 7, 8, 9, 10, 11, 12, 13, 14, 2, 3, 4, 5, 6, null], "changes": {"0": "broken"}, "bonds": [[1, 7], [1, 15], [2, 3], [2, 14], [3, 4], [4, 5], [5, 6], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14]]},
      "malacp": {"atoms": [19, 16, 18, 17, null, null, null, null], "changes": {"3": "broken"}, "bonds": [[16, 17], [16, 18], [16, 19]]},
    },
    after: {
      "fasKetoC16ACP": {"atoms": [19, 16, 18, 17, 1, 15, 7, 8, 9, 10, 11, 12, 13, 14, 2, 3, 4, 5, 6, null], "changes": {"3": "formed"}, "bonds": [[1, 7], [1, 15], [2, 3], [2, 14], [3, 4], [4, 5], [5, 6], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [16, 17], [16, 18], [16, 19]]},
    },
  },
  fasCondC7: {source: "https://pubmed.ncbi.nlm.nih.gov/12196027/",
    terms: {"acp": 1, "c5ACP": -1, "co2": 1, "fasKetoC7ACP": 1, "h": -1, "malacp": -1},
    before: {
      "c5ACP": {"atoms": [5, 4, 3, 2, 1, 6, null, null], "changes": {"5": "broken"}, "bonds": [[1, 2], [1, 6], [2, 3], [3, 4], [4, 5]]},
      "malacp": {"atoms": [10, 7, 9, 8, null, null, null, null], "changes": {"3": "broken"}, "bonds": [[7, 8], [7, 9], [7, 10]]},
    },
    after: {
      "fasKetoC7ACP": {"atoms": [5, 4, 3, 2, 1, 6, 8, 7, 9, 10, null], "changes": {"5": "formed"}, "bonds": [[1, 2], [1, 6], [2, 3], [3, 4], [4, 5], [7, 8], [7, 9], [7, 10]]},
    },
  },
  fasCondC9: {source: "https://pubmed.ncbi.nlm.nih.gov/12196027/",
    terms: {"acp": 1, "co2": 1, "fasC7ACP": -1, "fasKetoC9ACP": 1, "h": -1, "malacp": -1},
    before: {
      "fasC7ACP": {"atoms": [7, 6, 5, 4, 3, 2, 1, 8, null, null], "changes": {"7": "broken"}, "bonds": [[1, 2], [1, 8], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]]},
      "malacp": {"atoms": [12, 9, 11, 10, null, null, null, null], "changes": {"3": "broken"}, "bonds": [[9, 10], [9, 11], [9, 12]]},
    },
    after: {
      "fasKetoC9ACP": {"atoms": [7, 6, 5, 4, 3, 2, 1, 8, 10, 9, 11, 12, null], "changes": {"7": "formed"}, "bonds": [[1, 2], [1, 8], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [9, 10], [9, 11], [9, 12]]},
    },
  },
  fasCondC11: {source: "https://pubmed.ncbi.nlm.nih.gov/12196027/",
    terms: {"acp": 1, "co2": 1, "fasC9ACP": -1, "fasKetoC11ACP": 1, "h": -1, "malacp": -1},
    before: {
      "fasC9ACP": {"atoms": [9, 8, 7, 6, 5, 4, 3, 2, 1, 10, null, null], "changes": {"9": "broken"}, "bonds": [[1, 2], [1, 10], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]]},
      "malacp": {"atoms": [14, 11, 13, 12, null, null, null, null], "changes": {"3": "broken"}, "bonds": [[11, 12], [11, 13], [11, 14]]},
    },
    after: {
      "fasKetoC11ACP": {"atoms": [9, 8, 7, 6, 5, 4, 3, 2, 1, 10, 12, 11, 13, 14, null], "changes": {"9": "formed"}, "bonds": [[1, 2], [1, 10], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [11, 12], [11, 13], [11, 14]]},
    },
  },
  fasCondC13: {source: "https://pubmed.ncbi.nlm.nih.gov/12196027/",
    terms: {"acp": 1, "co2": 1, "fasC11ACP": -1, "fasKetoC13ACP": 1, "h": -1, "malacp": -1},
    before: {
      "fasC11ACP": {"atoms": [3, 2, 11, 10, 9, 8, 7, 6, 5, 4, 1, 12, null, null], "changes": {"11": "broken"}, "bonds": [[1, 4], [1, 12], [2, 3], [2, 11], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11]]},
      "malacp": {"atoms": [16, 13, 15, 14, null, null, null, null], "changes": {"3": "broken"}, "bonds": [[13, 14], [13, 15], [13, 16]]},
    },
    after: {
      "fasKetoC13ACP": {"atoms": [3, 2, 11, 10, 9, 8, 7, 6, 5, 4, 1, 12, 14, 13, 15, 16, null], "changes": {"11": "formed"}, "bonds": [[1, 4], [1, 12], [2, 3], [2, 11], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [13, 14], [13, 15], [13, 16]]},
    },
  },
  fasCondC15: {source: "https://pubmed.ncbi.nlm.nih.gov/12196027/",
    terms: {"acp": 1, "co2": 1, "fasC13ACP": -1, "fasKetoC15ACP": 1, "h": -1, "malacp": -1},
    before: {
      "fasC13ACP": {"atoms": [5, 4, 3, 2, 13, 12, 11, 10, 9, 8, 7, 6, 1, 14, null, null], "changes": {"13": "broken"}, "bonds": [[1, 6], [1, 14], [2, 3], [2, 13], [3, 4], [4, 5], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13]]},
      "malacp": {"atoms": [18, 15, 17, 16, null, null, null, null], "changes": {"3": "broken"}, "bonds": [[15, 16], [15, 17], [15, 18]]},
    },
    after: {
      "fasKetoC15ACP": {"atoms": [5, 4, 3, 2, 13, 12, 11, 10, 9, 8, 7, 6, 1, 14, 16, 15, 17, 18, null], "changes": {"13": "formed"}, "bonds": [[1, 6], [1, 14], [2, 3], [2, 13], [3, 4], [4, 5], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [15, 16], [15, 17], [15, 18]]},
    },
  },
  fasCondC17: {source: "https://pubmed.ncbi.nlm.nih.gov/12196027/",
    terms: {"acp": 1, "c15ACP": -1, "co2": 1, "fasKetoC17ACP": 1, "h": -1, "malacp": -1},
    before: {
      "c15ACP": {"atoms": [7, 6, 5, 4, 3, 2, 15, 14, 13, 12, 11, 10, 9, 8, 1, 16, null, null], "changes": {"15": "broken"}, "bonds": [[1, 8], [1, 16], [2, 3], [2, 15], [3, 4], [4, 5], [5, 6], [6, 7], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15]]},
      "malacp": {"atoms": [20, 17, 19, 18, null, null, null, null], "changes": {"3": "broken"}, "bonds": [[17, 18], [17, 19], [17, 20]]},
    },
    after: {
      "fasKetoC17ACP": {"atoms": [7, 6, 5, 4, 3, 2, 15, 14, 13, 12, 11, 10, 9, 8, 1, 16, 18, 17, 19, 20, null], "changes": {"15": "formed"}, "bonds": [[1, 8], [1, 16], [2, 3], [2, 15], [3, 4], [4, 5], [5, 6], [6, 7], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [17, 18], [17, 19], [17, 20]]},
    },
  },
  fasOddKR: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"h": -1, "hydroxyC5ACP": 1, "ketoC5ACP": -1, "nadp": 1, "nadph": -1},
    before: {
      "ketoC5ACP": {"atoms": [5, 4, 3, 7, 2, 1, 6, 8, null], "changes": {"2": "order"}, "bonds": [[1, 2], [1, 6], [1, 8], [2, 3], [3, 4], [4, 5]]},
    },
    after: {
      "hydroxyC5ACP": {"atoms": [5, 4, 3, 7, 2, 1, 6, 8, null], "changes": {"2": "order"}, "bonds": [[1, 2], [1, 6], [1, 8], [2, 3], [3, 4], [4, 5]]},
    },
  },
  fasKRC6: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasHydroxyC6ACP": 1, "fasKetoC6ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasKetoC6ACP": {"atoms": [9, 1, 7, 2, 3, 8, 4, 5, 6, null], "changes": {"4": "order"}, "bonds": [[1, 2], [1, 7], [1, 9], [2, 3], [3, 4], [4, 5], [5, 6]]},
    },
    after: {
      "fasHydroxyC6ACP": {"atoms": [9, 1, 7, 2, 3, 8, 4, 5, 6, null], "changes": {"4": "order"}, "bonds": [[1, 2], [1, 7], [1, 9], [2, 3], [3, 4], [4, 5], [5, 6]]},
    },
  },
  fasKRC8: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasHydroxyC8ACP": 1, "fasKetoC8ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasKetoC8ACP": {"atoms": [11, 1, 9, 2, 3, 10, 4, 5, 6, 7, 8, null], "changes": {"4": "order"}, "bonds": [[1, 2], [1, 9], [1, 11], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]]},
    },
    after: {
      "fasHydroxyC8ACP": {"atoms": [8, 7, 6, 5, 4, 3, 10, 2, 1, 9, 11, null], "changes": {"5": "order"}, "bonds": [[1, 2], [1, 9], [1, 11], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]]},
    },
  },
  fasKRC10: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasHydroxyC10ACP": 1, "fasKetoC10ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasKetoC10ACP": {"atoms": [13, 1, 11, 3, 4, 12, 5, 6, 7, 8, 9, 10, 2, null], "changes": {"4": "order"}, "bonds": [[1, 3], [1, 11], [1, 13], [2, 10], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10]]},
    },
    after: {
      "fasHydroxyC10ACP": {"atoms": [2, 10, 9, 8, 7, 6, 5, 4, 12, 3, 1, 11, 13, null], "changes": {"7": "order"}, "bonds": [[1, 3], [1, 11], [1, 13], [2, 10], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10]]},
    },
  },
  fasKRC12: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasHydroxyC12ACP": 1, "fasKetoC12ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasKetoC12ACP": {"atoms": [15, 1, 13, 5, 6, 14, 7, 8, 9, 10, 11, 12, 2, 3, 4, null], "changes": {"4": "order"}, "bonds": [[1, 5], [1, 13], [1, 15], [2, 3], [2, 12], [3, 4], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12]]},
    },
    after: {
      "fasHydroxyC12ACP": {"atoms": [15, 1, 13, 5, 6, 14, 7, 8, 9, 10, 11, 12, 2, 3, 4, null], "changes": {"4": "order"}, "bonds": [[1, 5], [1, 13], [1, 15], [2, 3], [2, 12], [3, 4], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12]]},
    },
  },
  fasKRC14: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasHydroxyC14ACP": 1, "fasKetoC14ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasKetoC14ACP": {"atoms": [17, 1, 15, 7, 8, 16, 9, 10, 11, 12, 13, 14, 2, 3, 4, 5, 6, null], "changes": {"4": "order"}, "bonds": [[1, 7], [1, 15], [1, 17], [2, 3], [2, 14], [3, 4], [4, 5], [5, 6], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14]]},
    },
    after: {
      "fasHydroxyC14ACP": {"atoms": [6, 5, 4, 3, 2, 14, 13, 12, 11, 10, 9, 8, 16, 7, 1, 15, 17, null], "changes": {"11": "order"}, "bonds": [[1, 7], [1, 15], [1, 17], [2, 3], [2, 14], [3, 4], [4, 5], [5, 6], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14]]},
    },
  },
  fasKRC16: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasHydroxyC16ACP": 1, "fasKetoC16ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasKetoC16ACP": {"atoms": [19, 1, 17, 9, 10, 18, 11, 12, 13, 14, 15, 16, 2, 3, 4, 5, 6, 7, 8, null], "changes": {"4": "order"}, "bonds": [[1, 9], [1, 17], [1, 19], [2, 3], [2, 16], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
    },
    after: {
      "fasHydroxyC16ACP": {"atoms": [8, 7, 6, 5, 4, 3, 2, 16, 15, 14, 13, 12, 11, 10, 18, 9, 1, 17, 19, null], "changes": {"13": "order"}, "bonds": [[1, 9], [1, 17], [1, 19], [2, 3], [2, 16], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
    },
  },
  fasKRC7: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasHydroxyC7ACP": 1, "fasKetoC7ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasKetoC7ACP": {"atoms": [7, 6, 5, 4, 3, 9, 2, 1, 8, 10, null], "changes": {"4": "order"}, "bonds": [[1, 2], [1, 8], [1, 10], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]]},
    },
    after: {
      "fasHydroxyC7ACP": {"atoms": [7, 6, 5, 4, 3, 9, 2, 1, 8, 10, null], "changes": {"4": "order"}, "bonds": [[1, 2], [1, 8], [1, 10], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]]},
    },
  },
  fasKRC9: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasHydroxyC9ACP": 1, "fasKetoC9ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasKetoC9ACP": {"atoms": [9, 8, 7, 6, 5, 4, 3, 11, 2, 1, 10, 12, null], "changes": {"6": "order"}, "bonds": [[1, 2], [1, 10], [1, 12], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]]},
    },
    after: {
      "fasHydroxyC9ACP": {"atoms": [9, 8, 7, 6, 5, 4, 3, 11, 2, 1, 10, 12, null], "changes": {"6": "order"}, "bonds": [[1, 2], [1, 10], [1, 12], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]]},
    },
  },
  fasKRC11: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasHydroxyC11ACP": 1, "fasKetoC11ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasKetoC11ACP": {"atoms": [3, 2, 11, 10, 9, 8, 7, 6, 5, 13, 4, 1, 12, 14, null], "changes": {"8": "order"}, "bonds": [[1, 4], [1, 12], [1, 14], [2, 3], [2, 11], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11]]},
    },
    after: {
      "fasHydroxyC11ACP": {"atoms": [3, 2, 11, 10, 9, 8, 7, 6, 5, 13, 4, 1, 12, 14, null], "changes": {"8": "order"}, "bonds": [[1, 4], [1, 12], [1, 14], [2, 3], [2, 11], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11]]},
    },
  },
  fasKRC13: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasHydroxyC13ACP": 1, "fasKetoC13ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasKetoC13ACP": {"atoms": [5, 4, 3, 2, 13, 12, 11, 10, 9, 8, 7, 15, 6, 1, 14, 16, null], "changes": {"10": "order"}, "bonds": [[1, 6], [1, 14], [1, 16], [2, 3], [2, 13], [3, 4], [4, 5], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13]]},
    },
    after: {
      "fasHydroxyC13ACP": {"atoms": [5, 4, 3, 2, 13, 12, 11, 10, 9, 8, 7, 15, 6, 1, 14, 16, null], "changes": {"10": "order"}, "bonds": [[1, 6], [1, 14], [1, 16], [2, 3], [2, 13], [3, 4], [4, 5], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13]]},
    },
  },
  fasKRC15: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasHydroxyC15ACP": 1, "fasKetoC15ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasKetoC15ACP": {"atoms": [7, 6, 5, 4, 3, 2, 15, 14, 13, 12, 11, 10, 9, 17, 8, 1, 16, 18, null], "changes": {"12": "order"}, "bonds": [[1, 8], [1, 16], [1, 18], [2, 3], [2, 15], [3, 4], [4, 5], [5, 6], [6, 7], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15]]},
    },
    after: {
      "fasHydroxyC15ACP": {"atoms": [7, 6, 5, 4, 3, 2, 15, 14, 13, 12, 11, 10, 9, 17, 8, 1, 16, 18, null], "changes": {"12": "order"}, "bonds": [[1, 8], [1, 16], [1, 18], [2, 3], [2, 15], [3, 4], [4, 5], [5, 6], [6, 7], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15]]},
    },
  },
  fasKRC17: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasHydroxyC17ACP": 1, "fasKetoC17ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasKetoC17ACP": {"atoms": [9, 8, 7, 6, 5, 4, 3, 2, 17, 16, 15, 14, 13, 12, 11, 19, 10, 1, 18, 20, null], "changes": {"14": "order"}, "bonds": [[1, 10], [1, 18], [1, 20], [2, 3], [2, 17], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
    after: {
      "fasHydroxyC17ACP": {"atoms": [9, 8, 7, 6, 5, 4, 3, 2, 17, 16, 15, 14, 13, 12, 11, 19, 10, 1, 18, 20, null], "changes": {"14": "order"}, "bonds": [[1, 10], [1, 18], [1, 20], [2, 3], [2, 17], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
  },
  fasOddDH: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"enoylC5ACP": 1, "h2o": 1, "hydroxyC5ACP": -1},
    before: {
      "hydroxyC5ACP": {"atoms": [5, 4, 3, null, 2, 1, 6, 7, null], "changes": {"2": "broken", "3": "order"}, "bonds": [[1, 2], [1, 6], [1, 7], [3, 4], [4, 5]]},
    },
    after: {
      "enoylC5ACP": {"atoms": [5, 4, 3, 2, 1, 6, 7, null], "changes": {"2": "order"}, "bonds": [[1, 2], [1, 6], [1, 7], [3, 4], [4, 5]]},
    },
  },
  fasDHC6: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasEnoylC6ACP": 1, "fasHydroxyC6ACP": -1, "h2o": 1},
    before: {
      "fasHydroxyC6ACP": {"atoms": [8, 1, 7, 2, 3, null, 4, 5, 6, null], "changes": {"4": "broken", "3": "order"}, "bonds": [[1, 2], [1, 7], [1, 8], [3, 4], [4, 5], [5, 6]]},
    },
    after: {
      "fasEnoylC6ACP": {"atoms": [8, 1, 7, 2, 3, 4, 5, 6, null], "changes": {"3": "order"}, "bonds": [[1, 2], [1, 7], [1, 8], [3, 4], [4, 5], [5, 6]]},
    },
  },
  fasDHC8: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasEnoylC8ACP": 1, "fasHydroxyC8ACP": -1, "h2o": 1},
    before: {
      "fasHydroxyC8ACP": {"atoms": [8, 7, 6, 5, 4, 3, null, 2, 1, 9, 10, null], "changes": {"5": "broken", "6": "order"}, "bonds": [[1, 2], [1, 9], [1, 10], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]]},
    },
    after: {
      "fasEnoylC8ACP": {"atoms": [8, 7, 6, 5, 4, 3, 2, 1, 9, 10, null], "changes": {"5": "order"}, "bonds": [[1, 2], [1, 9], [1, 10], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]]},
    },
  },
  fasDHC10: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasEnoylC10ACP": 1, "fasHydroxyC10ACP": -1, "h2o": 1},
    before: {
      "fasHydroxyC10ACP": {"atoms": [2, 10, 9, 8, 7, 6, 5, 4, null, 3, 1, 11, 12, null], "changes": {"7": "broken", "8": "order"}, "bonds": [[1, 3], [1, 11], [1, 12], [2, 10], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10]]},
    },
    after: {
      "fasEnoylC10ACP": {"atoms": [12, 1, 11, 3, 4, 5, 6, 7, 8, 9, 10, 2, null], "changes": {"3": "order"}, "bonds": [[1, 3], [1, 11], [1, 12], [2, 10], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10]]},
    },
  },
  fasDHC12: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasEnoylC12ACP": 1, "fasHydroxyC12ACP": -1, "h2o": 1},
    before: {
      "fasHydroxyC12ACP": {"atoms": [14, 1, 13, 5, 6, null, 7, 8, 9, 10, 11, 12, 2, 3, 4, null], "changes": {"4": "broken", "3": "order"}, "bonds": [[1, 5], [1, 13], [1, 14], [2, 3], [2, 12], [3, 4], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12]]},
    },
    after: {
      "fasEnoylC12ACP": {"atoms": [14, 1, 13, 5, 6, 7, 8, 9, 10, 11, 12, 2, 3, 4, null], "changes": {"3": "order"}, "bonds": [[1, 5], [1, 13], [1, 14], [2, 3], [2, 12], [3, 4], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12]]},
    },
  },
  fasDHC14: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasEnoylC14ACP": 1, "fasHydroxyC14ACP": -1, "h2o": 1},
    before: {
      "fasHydroxyC14ACP": {"atoms": [6, 5, 4, 3, 2, 14, 13, 12, 11, 10, 9, 8, null, 7, 1, 15, 16, null], "changes": {"11": "broken", "12": "order"}, "bonds": [[1, 7], [1, 15], [1, 16], [2, 3], [2, 14], [3, 4], [4, 5], [5, 6], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14]]},
    },
    after: {
      "fasEnoylC14ACP": {"atoms": [16, 1, 15, 7, 8, 9, 10, 11, 12, 13, 14, 2, 3, 4, 5, 6, null], "changes": {"3": "order"}, "bonds": [[1, 7], [1, 15], [1, 16], [2, 3], [2, 14], [3, 4], [4, 5], [5, 6], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14]]},
    },
  },
  fasDHC16: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasEnoylC16ACP": 1, "fasHydroxyC16ACP": -1, "h2o": 1},
    before: {
      "fasHydroxyC16ACP": {"atoms": [8, 7, 6, 5, 4, 3, 2, 16, 15, 14, 13, 12, 11, 10, null, 9, 1, 17, 18, null], "changes": {"13": "broken", "14": "order"}, "bonds": [[1, 9], [1, 17], [1, 18], [2, 3], [2, 16], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
    },
    after: {
      "fasEnoylC16ACP": {"atoms": [18, 1, 17, 9, 10, 11, 12, 13, 14, 15, 16, 2, 3, 4, 5, 6, 7, 8, null], "changes": {"3": "order"}, "bonds": [[1, 9], [1, 17], [1, 18], [2, 3], [2, 16], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
    },
  },
  fasDHC7: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasEnoylC7ACP": 1, "fasHydroxyC7ACP": -1, "h2o": 1},
    before: {
      "fasHydroxyC7ACP": {"atoms": [7, 6, 5, 4, 3, null, 2, 1, 8, 9, null], "changes": {"4": "broken", "5": "order"}, "bonds": [[1, 2], [1, 8], [1, 9], [3, 4], [4, 5], [5, 6], [6, 7]]},
    },
    after: {
      "fasEnoylC7ACP": {"atoms": [7, 6, 5, 4, 3, 2, 1, 8, 9, null], "changes": {"4": "order"}, "bonds": [[1, 2], [1, 8], [1, 9], [3, 4], [4, 5], [5, 6], [6, 7]]},
    },
  },
  fasDHC9: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasEnoylC9ACP": 1, "fasHydroxyC9ACP": -1, "h2o": 1},
    before: {
      "fasHydroxyC9ACP": {"atoms": [9, 8, 7, 6, 5, 4, 3, null, 2, 1, 10, 11, null], "changes": {"6": "broken", "7": "order"}, "bonds": [[1, 2], [1, 10], [1, 11], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]]},
    },
    after: {
      "fasEnoylC9ACP": {"atoms": [9, 8, 7, 6, 5, 4, 3, 2, 1, 10, 11, null], "changes": {"6": "order"}, "bonds": [[1, 2], [1, 10], [1, 11], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]]},
    },
  },
  fasDHC11: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasEnoylC11ACP": 1, "fasHydroxyC11ACP": -1, "h2o": 1},
    before: {
      "fasHydroxyC11ACP": {"atoms": [3, 2, 11, 10, 9, 8, 7, 6, 5, null, 4, 1, 12, 13, null], "changes": {"8": "broken", "9": "order"}, "bonds": [[1, 4], [1, 12], [1, 13], [2, 3], [2, 11], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11]]},
    },
    after: {
      "fasEnoylC11ACP": {"atoms": [3, 2, 11, 10, 9, 8, 7, 6, 5, 4, 1, 12, 13, null], "changes": {"8": "order"}, "bonds": [[1, 4], [1, 12], [1, 13], [2, 3], [2, 11], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11]]},
    },
  },
  fasDHC13: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasEnoylC13ACP": 1, "fasHydroxyC13ACP": -1, "h2o": 1},
    before: {
      "fasHydroxyC13ACP": {"atoms": [5, 4, 3, 2, 13, 12, 11, 10, 9, 8, 7, null, 6, 1, 14, 15, null], "changes": {"10": "broken", "11": "order"}, "bonds": [[1, 6], [1, 14], [1, 15], [2, 3], [2, 13], [3, 4], [4, 5], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13]]},
    },
    after: {
      "fasEnoylC13ACP": {"atoms": [5, 4, 3, 2, 13, 12, 11, 10, 9, 8, 7, 6, 1, 14, 15, null], "changes": {"10": "order"}, "bonds": [[1, 6], [1, 14], [1, 15], [2, 3], [2, 13], [3, 4], [4, 5], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13]]},
    },
  },
  fasDHC15: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasEnoylC15ACP": 1, "fasHydroxyC15ACP": -1, "h2o": 1},
    before: {
      "fasHydroxyC15ACP": {"atoms": [7, 6, 5, 4, 3, 2, 15, 14, 13, 12, 11, 10, 9, null, 8, 1, 16, 17, null], "changes": {"12": "broken", "13": "order"}, "bonds": [[1, 8], [1, 16], [1, 17], [2, 3], [2, 15], [3, 4], [4, 5], [5, 6], [6, 7], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15]]},
    },
    after: {
      "fasEnoylC15ACP": {"atoms": [7, 6, 5, 4, 3, 2, 15, 14, 13, 12, 11, 10, 9, 8, 1, 16, 17, null], "changes": {"12": "order"}, "bonds": [[1, 8], [1, 16], [1, 17], [2, 3], [2, 15], [3, 4], [4, 5], [5, 6], [6, 7], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15]]},
    },
  },
  fasDHC17: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasEnoylC17ACP": 1, "fasHydroxyC17ACP": -1, "h2o": 1},
    before: {
      "fasHydroxyC17ACP": {"atoms": [9, 8, 7, 6, 5, 4, 3, 2, 17, 16, 15, 14, 13, 12, 11, null, 10, 1, 18, 19, null], "changes": {"14": "broken", "15": "order"}, "bonds": [[1, 10], [1, 18], [1, 19], [2, 3], [2, 17], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
    after: {
      "fasEnoylC17ACP": {"atoms": [9, 8, 7, 6, 5, 4, 3, 2, 17, 16, 15, 14, 13, 12, 11, 10, 1, 18, 19, null], "changes": {"14": "order"}, "bonds": [[1, 10], [1, 18], [1, 19], [2, 3], [2, 17], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
  },
  fasOddER: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"c5ACP": 1, "enoylC5ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "enoylC5ACP": {"atoms": [5, 4, 3, 2, 1, 6, 7, null], "changes": {"2": "order"}, "bonds": [[1, 2], [1, 6], [1, 7], [3, 4], [4, 5]]},
    },
    after: {
      "c5ACP": {"atoms": [5, 4, 3, 2, 1, 6, 7, null], "changes": {"2": "order"}, "bonds": [[1, 2], [1, 6], [1, 7], [3, 4], [4, 5]]},
    },
  },
  fasERC6: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasC6ACP": 1, "fasEnoylC6ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasEnoylC6ACP": {"atoms": [8, 1, 7, 2, 3, 4, 5, 6, null], "changes": {"3": "order"}, "bonds": [[1, 2], [1, 7], [1, 8], [3, 4], [4, 5], [5, 6]]},
    },
    after: {
      "fasC6ACP": {"atoms": [8, 1, 7, 2, 3, 4, 5, 6, null], "changes": {"3": "order"}, "bonds": [[1, 2], [1, 7], [1, 8], [3, 4], [4, 5], [5, 6]]},
    },
  },
  fasERC8: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasC8ACP": 1, "fasEnoylC8ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasEnoylC8ACP": {"atoms": [8, 7, 6, 5, 4, 3, 2, 1, 9, 10, null], "changes": {"5": "order"}, "bonds": [[1, 2], [1, 9], [1, 10], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]]},
    },
    after: {
      "fasC8ACP": {"atoms": [10, 1, 9, 2, 3, 4, 5, 6, 7, 8, null], "changes": {"3": "order"}, "bonds": [[1, 2], [1, 9], [1, 10], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]]},
    },
  },
  fasERC10: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasC10ACP": 1, "fasEnoylC10ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasEnoylC10ACP": {"atoms": [12, 1, 11, 3, 4, 5, 6, 7, 8, 9, 10, 2, null], "changes": {"3": "order"}, "bonds": [[1, 3], [1, 11], [1, 12], [2, 10], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10]]},
    },
    after: {
      "fasC10ACP": {"atoms": [12, 1, 11, 3, 4, 5, 6, 7, 8, 9, 10, 2, null], "changes": {"3": "order"}, "bonds": [[1, 3], [1, 11], [1, 12], [2, 10], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10]]},
    },
  },
  fasERC12: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasC12ACP": 1, "fasEnoylC12ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasEnoylC12ACP": {"atoms": [14, 1, 13, 5, 6, 7, 8, 9, 10, 11, 12, 2, 3, 4, null], "changes": {"3": "order"}, "bonds": [[1, 5], [1, 13], [1, 14], [2, 3], [2, 12], [3, 4], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12]]},
    },
    after: {
      "fasC12ACP": {"atoms": [4, 3, 2, 12, 11, 10, 9, 8, 7, 6, 5, 1, 13, 14, null], "changes": {"9": "order"}, "bonds": [[1, 5], [1, 13], [1, 14], [2, 3], [2, 12], [3, 4], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12]]},
    },
  },
  fasERC14: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasC14ACP": 1, "fasEnoylC14ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasEnoylC14ACP": {"atoms": [16, 1, 15, 7, 8, 9, 10, 11, 12, 13, 14, 2, 3, 4, 5, 6, null], "changes": {"3": "order"}, "bonds": [[1, 7], [1, 15], [1, 16], [2, 3], [2, 14], [3, 4], [4, 5], [5, 6], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14]]},
    },
    after: {
      "fasC14ACP": {"atoms": [16, 1, 15, 7, 8, 9, 10, 11, 12, 13, 14, 2, 3, 4, 5, 6, null], "changes": {"3": "order"}, "bonds": [[1, 7], [1, 15], [1, 16], [2, 3], [2, 14], [3, 4], [4, 5], [5, 6], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14]]},
    },
  },
  fasERC16: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasEnoylC16ACP": -1, "h": -1, "nadp": 1, "nadph": -1, "palacp": 1},
    before: {
      "fasEnoylC16ACP": {"atoms": [18, 1, 17, 9, 10, 11, 12, 13, 14, 15, 16, 2, 3, 4, 5, 6, 7, 8, null], "changes": {"3": "order"}, "bonds": [[1, 9], [1, 17], [1, 18], [2, 3], [2, 16], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
    },
    after: {
      "palacp": {"atoms": [18, 1, 17, 9, 10, 11, 12, 13, 14, 15, 16, 2, 3, 4, 5, 6, 7, 8, null], "changes": {"3": "order"}, "bonds": [[1, 9], [1, 17], [1, 18], [2, 3], [2, 16], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
    },
  },
  fasERC7: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasC7ACP": 1, "fasEnoylC7ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasEnoylC7ACP": {"atoms": [7, 6, 5, 4, 3, 2, 1, 8, 9, null], "changes": {"4": "order"}, "bonds": [[1, 2], [1, 8], [1, 9], [3, 4], [4, 5], [5, 6], [6, 7]]},
    },
    after: {
      "fasC7ACP": {"atoms": [7, 6, 5, 4, 3, 2, 1, 8, 9, null], "changes": {"4": "order"}, "bonds": [[1, 2], [1, 8], [1, 9], [3, 4], [4, 5], [5, 6], [6, 7]]},
    },
  },
  fasERC9: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasC9ACP": 1, "fasEnoylC9ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasEnoylC9ACP": {"atoms": [9, 8, 7, 6, 5, 4, 3, 2, 1, 10, 11, null], "changes": {"6": "order"}, "bonds": [[1, 2], [1, 10], [1, 11], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]]},
    },
    after: {
      "fasC9ACP": {"atoms": [9, 8, 7, 6, 5, 4, 3, 2, 1, 10, 11, null], "changes": {"6": "order"}, "bonds": [[1, 2], [1, 10], [1, 11], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]]},
    },
  },
  fasERC11: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasC11ACP": 1, "fasEnoylC11ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasEnoylC11ACP": {"atoms": [3, 2, 11, 10, 9, 8, 7, 6, 5, 4, 1, 12, 13, null], "changes": {"8": "order"}, "bonds": [[1, 4], [1, 12], [1, 13], [2, 3], [2, 11], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11]]},
    },
    after: {
      "fasC11ACP": {"atoms": [3, 2, 11, 10, 9, 8, 7, 6, 5, 4, 1, 12, 13, null], "changes": {"8": "order"}, "bonds": [[1, 4], [1, 12], [1, 13], [2, 3], [2, 11], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11]]},
    },
  },
  fasERC13: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"fasC13ACP": 1, "fasEnoylC13ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasEnoylC13ACP": {"atoms": [5, 4, 3, 2, 13, 12, 11, 10, 9, 8, 7, 6, 1, 14, 15, null], "changes": {"10": "order"}, "bonds": [[1, 6], [1, 14], [1, 15], [2, 3], [2, 13], [3, 4], [4, 5], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13]]},
    },
    after: {
      "fasC13ACP": {"atoms": [5, 4, 3, 2, 13, 12, 11, 10, 9, 8, 7, 6, 1, 14, 15, null], "changes": {"10": "order"}, "bonds": [[1, 6], [1, 14], [1, 15], [2, 3], [2, 13], [3, 4], [4, 5], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13]]},
    },
  },
  fasERC15: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"c15ACP": 1, "fasEnoylC15ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasEnoylC15ACP": {"atoms": [7, 6, 5, 4, 3, 2, 15, 14, 13, 12, 11, 10, 9, 8, 1, 16, 17, null], "changes": {"12": "order"}, "bonds": [[1, 8], [1, 16], [1, 17], [2, 3], [2, 15], [3, 4], [4, 5], [5, 6], [6, 7], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15]]},
    },
    after: {
      "c15ACP": {"atoms": [7, 6, 5, 4, 3, 2, 15, 14, 13, 12, 11, 10, 9, 8, 1, 16, 17, null], "changes": {"12": "order"}, "bonds": [[1, 8], [1, 16], [1, 17], [2, 3], [2, 15], [3, 4], [4, 5], [5, 6], [6, 7], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15]]},
    },
  },
  fasERC17: {source: "https://www.aocs.org/resource/biosynthesis-of-fatty-acids/",
    terms: {"c17ACP": 1, "fasEnoylC17ACP": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "fasEnoylC17ACP": {"atoms": [9, 8, 7, 6, 5, 4, 3, 2, 17, 16, 15, 14, 13, 12, 11, 10, 1, 18, 19, null], "changes": {"14": "order"}, "bonds": [[1, 10], [1, 18], [1, 19], [2, 3], [2, 17], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
    after: {
      "c17ACP": {"atoms": [9, 8, 7, 6, 5, 4, 3, 2, 17, 16, 15, 14, 13, 12, 11, 10, 1, 18, 19, null], "changes": {"14": "order"}, "bonds": [[1, 10], [1, 18], [1, 19], [2, 3], [2, 17], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
  },
  satC14Dehydrogenase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"etf": -1, "etfh2": 1, "myrcoa": -1, "satC14Enoyl": 1},
    before: {
      "myrcoa": {"atoms": [6, 5, 4, 3, 2, 14, 13, 12, 11, 10, 9, 8, 7, 1, 15, 16, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"11": "order"}, "bonds": [[1, 7], [1, 15], [1, 16], [2, 3], [2, 14], [3, 4], [4, 5], [5, 6], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14]]},
    },
    after: {
      "satC14Enoyl": {"atoms": [6, 5, 4, 3, 2, 14, 13, 12, 11, 10, 9, 8, 7, 1, 15, 16, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"11": "order"}, "bonds": [[1, 7], [1, 15], [1, 16], [2, 3], [2, 14], [3, 4], [4, 5], [5, 6], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14]]},
    },
  },
  satC12Dehydrogenase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"c12sCoa": -1, "c12trans2": 1, "etf": -1, "etfh2": 1},
    before: {
      "c12sCoa": {"atoms": [4, 3, 2, 12, 11, 10, 9, 8, 7, 6, 5, 1, 13, 14, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"9": "order"}, "bonds": [[1, 5], [1, 13], [1, 14], [2, 3], [2, 12], [3, 4], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12]]},
    },
    after: {
      "c12trans2": {"atoms": [4, 3, 2, 12, 11, 10, 9, 8, 7, 6, 5, 1, 13, 14, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"9": "order"}, "bonds": [[1, 5], [1, 13], [1, 14], [2, 3], [2, 12], [3, 4], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12]]},
    },
  },
  satC10Dehydrogenase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"c10sCoa": -1, "c10trans2": 1, "etf": -1, "etfh2": 1},
    before: {
      "c10sCoa": {"atoms": [2, 10, 9, 8, 7, 6, 5, 4, 3, 1, 11, 12, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"7": "order"}, "bonds": [[1, 3], [1, 11], [1, 12], [2, 10], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10]]},
    },
    after: {
      "c10trans2": {"atoms": [2, 10, 9, 8, 7, 6, 5, 4, 3, 1, 11, 12, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"7": "order"}, "bonds": [[1, 3], [1, 11], [1, 12], [2, 10], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10]]},
    },
  },
  satC8Dehydrogenase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"c8sCoa": -1, "etf": -1, "etfh2": 1, "satC8Enoyl": 1},
    before: {
      "c8sCoa": {"atoms": [8, 7, 6, 5, 4, 3, 2, 1, 9, 10, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"5": "order"}, "bonds": [[1, 2], [1, 9], [1, 10], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]]},
    },
    after: {
      "satC8Enoyl": {"atoms": [8, 7, 6, 5, 4, 3, 2, 1, 9, 10, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"5": "order"}, "bonds": [[1, 2], [1, 9], [1, 10], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]]},
    },
  },
  satC6Dehydrogenase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"c6sCoa": -1, "etf": -1, "etfh2": 1, "satC6Enoyl": 1},
    before: {
      "c6sCoa": {"atoms": [6, 5, 4, 3, 2, 1, 7, 8, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"3": "order"}, "bonds": [[1, 2], [1, 7], [1, 8], [3, 4], [4, 5], [5, 6]]},
    },
    after: {
      "satC6Enoyl": {"atoms": [6, 5, 4, 3, 2, 1, 7, 8, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"3": "order"}, "bonds": [[1, 2], [1, 7], [1, 8], [3, 4], [4, 5], [5, 6]]},
    },
  },
  satC4Dehydrogenase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"c4sCoa": -1, "crotonylCoa": 1, "etf": -1, "etfh2": 1},
    before: {
      "c4sCoa": {"atoms": [4, 3, 2, 1, 5, 6, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"1": "order"}, "bonds": [[1, 2], [1, 5], [1, 6], [3, 4]]},
    },
    after: {
      "crotonylCoa": {"atoms": [4, 3, 2, 1, 5, 6, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"1": "order"}, "bonds": [[1, 2], [1, 5], [1, 6], [3, 4]]},
    },
  },
  oddC17Dehydrogenase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"c17Coa": -1, "etf": -1, "etfh2": 1, "oddC17Enoyl": 1},
    before: {
      "c17Coa": {"atoms": [9, 8, 7, 6, 5, 4, 3, 2, 17, 16, 15, 14, 13, 12, 11, 10, 1, 18, 19, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"14": "order"}, "bonds": [[1, 10], [1, 18], [1, 19], [2, 3], [2, 17], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
    after: {
      "oddC17Enoyl": {"atoms": [9, 8, 7, 6, 5, 4, 3, 2, 17, 16, 15, 14, 13, 12, 11, 10, 1, 18, 19, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"14": "order"}, "bonds": [[1, 10], [1, 18], [1, 19], [2, 3], [2, 17], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
  },
  oddC15Dehydrogenase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"c15Coa": -1, "etf": -1, "etfh2": 1, "oddC15Enoyl": 1},
    before: {
      "c15Coa": {"atoms": [7, 6, 5, 4, 3, 2, 15, 14, 13, 12, 11, 10, 9, 8, 1, 16, 17, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"12": "order"}, "bonds": [[1, 8], [1, 16], [1, 17], [2, 3], [2, 15], [3, 4], [4, 5], [5, 6], [6, 7], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15]]},
    },
    after: {
      "oddC15Enoyl": {"atoms": [7, 6, 5, 4, 3, 2, 15, 14, 13, 12, 11, 10, 9, 8, 1, 16, 17, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"12": "order"}, "bonds": [[1, 8], [1, 16], [1, 17], [2, 3], [2, 15], [3, 4], [4, 5], [5, 6], [6, 7], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15]]},
    },
  },
  oddC13Dehydrogenase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"c13Coa": -1, "etf": -1, "etfh2": 1, "oddC13Enoyl": 1},
    before: {
      "c13Coa": {"atoms": [5, 4, 3, 2, 13, 12, 11, 10, 9, 8, 7, 6, 1, 14, 15, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"10": "order"}, "bonds": [[1, 6], [1, 14], [1, 15], [2, 3], [2, 13], [3, 4], [4, 5], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13]]},
    },
    after: {
      "oddC13Enoyl": {"atoms": [5, 4, 3, 2, 13, 12, 11, 10, 9, 8, 7, 6, 1, 14, 15, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"10": "order"}, "bonds": [[1, 6], [1, 14], [1, 15], [2, 3], [2, 13], [3, 4], [4, 5], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13]]},
    },
  },
  oddC11Dehydrogenase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"c11Coa": -1, "etf": -1, "etfh2": 1, "oddC11Enoyl": 1},
    before: {
      "c11Coa": {"atoms": [3, 2, 11, 10, 9, 8, 7, 6, 5, 4, 1, 12, 13, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"8": "order"}, "bonds": [[1, 4], [1, 12], [1, 13], [2, 3], [2, 11], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11]]},
    },
    after: {
      "oddC11Enoyl": {"atoms": [3, 2, 11, 10, 9, 8, 7, 6, 5, 4, 1, 12, 13, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"8": "order"}, "bonds": [[1, 4], [1, 12], [1, 13], [2, 3], [2, 11], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11]]},
    },
  },
  oddC9Dehydrogenase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"c9Coa": -1, "etf": -1, "etfh2": 1, "oddC9Enoyl": 1},
    before: {
      "c9Coa": {"atoms": [9, 8, 7, 6, 5, 4, 3, 2, 1, 10, 11, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"6": "order"}, "bonds": [[1, 2], [1, 10], [1, 11], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]]},
    },
    after: {
      "oddC9Enoyl": {"atoms": [9, 8, 7, 6, 5, 4, 3, 2, 1, 10, 11, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"6": "order"}, "bonds": [[1, 2], [1, 10], [1, 11], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]]},
    },
  },
  oddC7Dehydrogenase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"c7Coa": -1, "etf": -1, "etfh2": 1, "oddC7Enoyl": 1},
    before: {
      "c7Coa": {"atoms": [7, 6, 5, 4, 3, 2, 1, 8, 9, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"4": "order"}, "bonds": [[1, 2], [1, 8], [1, 9], [3, 4], [4, 5], [5, 6], [6, 7]]},
    },
    after: {
      "oddC7Enoyl": {"atoms": [7, 6, 5, 4, 3, 2, 1, 8, 9, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"4": "order"}, "bonds": [[1, 2], [1, 8], [1, 9], [3, 4], [4, 5], [5, 6], [6, 7]]},
    },
  },
  oddC5Dehydrogenase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"c5Coa": -1, "etf": -1, "etfh2": 1, "oddC5Enoyl": 1},
    before: {
      "c5Coa": {"atoms": [5, 4, 3, 2, 1, 6, 7, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"2": "order"}, "bonds": [[1, 2], [1, 6], [1, 7], [3, 4], [4, 5]]},
    },
    after: {
      "oddC5Enoyl": {"atoms": [5, 4, 3, 2, 1, 6, 7, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"2": "order"}, "bonds": [[1, 2], [1, 6], [1, 7], [3, 4], [4, 5]]},
    },
  },
  satC14Hydratase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"h2o": -1, "satC14Enoyl": -1, "satC14Hydroxyacyl": 1},
    before: {
      "satC14Enoyl": {"atoms": [6, 5, 4, 3, 2, 14, 13, 12, 11, 10, 9, 8, 7, 1, 15, 16, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"11": "order"}, "bonds": [[1, 7], [1, 15], [1, 16], [2, 3], [2, 14], [3, 4], [4, 5], [5, 6], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14]]},
    },
    after: {
      "satC14Hydroxyacyl": {"atoms": [6, 5, 4, 3, 2, 14, 13, 12, 11, 10, 9, 8, null, 7, 1, 15, 16, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"11": "formed", "12": "order"}, "bonds": [[1, 7], [1, 15], [1, 16], [2, 3], [2, 14], [3, 4], [4, 5], [5, 6], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14]]},
    },
  },
  satC12Hydratase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"c12trans2": -1, "h2o": -1, "satC12Hydroxyacyl": 1},
    before: {
      "c12trans2": {"atoms": [4, 3, 2, 12, 11, 10, 9, 8, 7, 6, 5, 1, 13, 14, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"9": "order"}, "bonds": [[1, 5], [1, 13], [1, 14], [2, 3], [2, 12], [3, 4], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12]]},
    },
    after: {
      "satC12Hydroxyacyl": {"atoms": [4, 3, 2, 12, 11, 10, 9, 8, 7, 6, null, 5, 1, 13, 14, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"9": "formed", "10": "order"}, "bonds": [[1, 5], [1, 13], [1, 14], [2, 3], [2, 12], [3, 4], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12]]},
    },
  },
  satC10Hydratase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"c10trans2": -1, "h2o": -1, "satC10Hydroxyacyl": 1},
    before: {
      "c10trans2": {"atoms": [2, 10, 9, 8, 7, 6, 5, 4, 3, 1, 11, 12, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"7": "order"}, "bonds": [[1, 3], [1, 11], [1, 12], [2, 10], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10]]},
    },
    after: {
      "satC10Hydroxyacyl": {"atoms": [2, 10, 9, 8, 7, 6, 5, 4, null, 3, 1, 11, 12, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"7": "formed", "8": "order"}, "bonds": [[1, 3], [1, 11], [1, 12], [2, 10], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10]]},
    },
  },
  satC8Hydratase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"h2o": -1, "satC8Enoyl": -1, "satC8Hydroxyacyl": 1},
    before: {
      "satC8Enoyl": {"atoms": [8, 7, 6, 5, 4, 3, 2, 1, 9, 10, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"5": "order"}, "bonds": [[1, 2], [1, 9], [1, 10], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]]},
    },
    after: {
      "satC8Hydroxyacyl": {"atoms": [8, 7, 6, 5, 4, 3, null, 2, 1, 9, 10, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"5": "formed", "6": "order"}, "bonds": [[1, 2], [1, 9], [1, 10], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]]},
    },
  },
  crotonylHydratase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"crotonylCoa": -1, "h2o": -1, "hydroxyC4": 1},
    before: {
      "crotonylCoa": {"atoms": [4, 3, 2, 1, 5, 6, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"1": "order"}, "bonds": [[1, 2], [1, 5], [1, 6], [3, 4]]},
    },
    after: {
      "hydroxyC4": {"atoms": [4, 3, null, 2, 1, 5, 6, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"1": "formed", "2": "order"}, "bonds": [[1, 2], [1, 5], [1, 6], [3, 4]]},
    },
  },
  oddC17Hydratase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"h2o": -1, "oddC17Enoyl": -1, "oddC17Hydroxyacyl": 1},
    before: {
      "oddC17Enoyl": {"atoms": [9, 8, 7, 6, 5, 4, 3, 2, 17, 16, 15, 14, 13, 12, 11, 10, 1, 18, 19, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"14": "order"}, "bonds": [[1, 10], [1, 18], [1, 19], [2, 3], [2, 17], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
    after: {
      "oddC17Hydroxyacyl": {"atoms": [9, 8, 7, 6, 5, 4, 3, 2, 17, 16, 15, 14, 13, 12, 11, null, 10, 1, 18, 19, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"14": "formed", "15": "order"}, "bonds": [[1, 10], [1, 18], [1, 19], [2, 3], [2, 17], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
  },
  oddC15Hydratase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"h2o": -1, "oddC15Enoyl": -1, "oddC15Hydroxyacyl": 1},
    before: {
      "oddC15Enoyl": {"atoms": [7, 6, 5, 4, 3, 2, 15, 14, 13, 12, 11, 10, 9, 8, 1, 16, 17, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"12": "order"}, "bonds": [[1, 8], [1, 16], [1, 17], [2, 3], [2, 15], [3, 4], [4, 5], [5, 6], [6, 7], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15]]},
    },
    after: {
      "oddC15Hydroxyacyl": {"atoms": [7, 6, 5, 4, 3, 2, 15, 14, 13, 12, 11, 10, 9, null, 8, 1, 16, 17, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"12": "formed", "13": "order"}, "bonds": [[1, 8], [1, 16], [1, 17], [2, 3], [2, 15], [3, 4], [4, 5], [5, 6], [6, 7], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15]]},
    },
  },
  oddC13Hydratase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"h2o": -1, "oddC13Enoyl": -1, "oddC13Hydroxyacyl": 1},
    before: {
      "oddC13Enoyl": {"atoms": [5, 4, 3, 2, 13, 12, 11, 10, 9, 8, 7, 6, 1, 14, 15, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"10": "order"}, "bonds": [[1, 6], [1, 14], [1, 15], [2, 3], [2, 13], [3, 4], [4, 5], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13]]},
    },
    after: {
      "oddC13Hydroxyacyl": {"atoms": [5, 4, 3, 2, 13, 12, 11, 10, 9, 8, 7, null, 6, 1, 14, 15, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"10": "formed", "11": "order"}, "bonds": [[1, 6], [1, 14], [1, 15], [2, 3], [2, 13], [3, 4], [4, 5], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13]]},
    },
  },
  oddC11Hydratase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"h2o": -1, "oddC11Enoyl": -1, "oddC11Hydroxyacyl": 1},
    before: {
      "oddC11Enoyl": {"atoms": [3, 2, 11, 10, 9, 8, 7, 6, 5, 4, 1, 12, 13, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"8": "order"}, "bonds": [[1, 4], [1, 12], [1, 13], [2, 3], [2, 11], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11]]},
    },
    after: {
      "oddC11Hydroxyacyl": {"atoms": [3, 2, 11, 10, 9, 8, 7, 6, 5, null, 4, 1, 12, 13, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"8": "formed", "9": "order"}, "bonds": [[1, 4], [1, 12], [1, 13], [2, 3], [2, 11], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11]]},
    },
  },
  oddC9Hydratase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"h2o": -1, "oddC9Enoyl": -1, "oddC9Hydroxyacyl": 1},
    before: {
      "oddC9Enoyl": {"atoms": [9, 8, 7, 6, 5, 4, 3, 2, 1, 10, 11, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"6": "order"}, "bonds": [[1, 2], [1, 10], [1, 11], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]]},
    },
    after: {
      "oddC9Hydroxyacyl": {"atoms": [9, 8, 7, 6, 5, 4, 3, null, 2, 1, 10, 11, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"6": "formed", "7": "order"}, "bonds": [[1, 2], [1, 10], [1, 11], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]]},
    },
  },
  oddC7Hydratase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"h2o": -1, "oddC7Enoyl": -1, "oddC7Hydroxyacyl": 1},
    before: {
      "oddC7Enoyl": {"atoms": [7, 6, 5, 4, 3, 2, 1, 8, 9, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"4": "order"}, "bonds": [[1, 2], [1, 8], [1, 9], [3, 4], [4, 5], [5, 6], [6, 7]]},
    },
    after: {
      "oddC7Hydroxyacyl": {"atoms": [7, 6, 5, 4, 3, null, 2, 1, 8, 9, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"4": "formed", "5": "order"}, "bonds": [[1, 2], [1, 8], [1, 9], [3, 4], [4, 5], [5, 6], [6, 7]]},
    },
  },
  oddC5Hydratase: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"h2o": -1, "oddC5Enoyl": -1, "oddC5Hydroxyacyl": 1},
    before: {
      "oddC5Enoyl": {"atoms": [5, 4, 3, 2, 1, 6, 7, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"2": "order"}, "bonds": [[1, 2], [1, 6], [1, 7], [3, 4], [4, 5]]},
    },
    after: {
      "oddC5Hydroxyacyl": {"atoms": [5, 4, 3, null, 2, 1, 6, 7, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"2": "formed", "3": "order"}, "bonds": [[1, 2], [1, 6], [1, 7], [3, 4], [4, 5]]},
    },
  },
  satC14HydroxyDH: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"h": 1, "nad": -1, "nadh": 1, "satC14Hydroxyacyl": -1, "satC14Ketoacyl": 1},
    before: {
      "satC14Hydroxyacyl": {"atoms": [6, 5, 4, 3, 2, 14, 13, 12, 11, 10, 9, 8, 16, 7, 1, 15, 17, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"11": "order"}, "bonds": [[1, 7], [1, 15], [1, 17], [2, 3], [2, 14], [3, 4], [4, 5], [5, 6], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14]]},
    },
    after: {
      "satC14Ketoacyl": {"atoms": [6, 5, 4, 3, 2, 14, 13, 12, 11, 10, 9, 8, 16, 7, 1, 15, 17, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"11": "order"}, "bonds": [[1, 7], [1, 15], [1, 17], [2, 3], [2, 14], [3, 4], [4, 5], [5, 6], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14]]},
    },
  },
  satC12HydroxyDH: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"h": 1, "nad": -1, "nadh": 1, "satC12Hydroxyacyl": -1, "satC12Ketoacyl": 1},
    before: {
      "satC12Hydroxyacyl": {"atoms": [4, 3, 2, 12, 11, 10, 9, 8, 7, 6, 14, 5, 1, 13, 15, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"9": "order"}, "bonds": [[1, 5], [1, 13], [1, 15], [2, 3], [2, 12], [3, 4], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12]]},
    },
    after: {
      "satC12Ketoacyl": {"atoms": [4, 3, 2, 12, 11, 10, 9, 8, 7, 6, 14, 5, 1, 13, 15, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"9": "order"}, "bonds": [[1, 5], [1, 13], [1, 15], [2, 3], [2, 12], [3, 4], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12]]},
    },
  },
  satC10HydroxyDH: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"h": 1, "nad": -1, "nadh": 1, "satC10Hydroxyacyl": -1, "satC10Ketoacyl": 1},
    before: {
      "satC10Hydroxyacyl": {"atoms": [2, 10, 9, 8, 7, 6, 5, 4, 12, 3, 1, 11, 13, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"7": "order"}, "bonds": [[1, 3], [1, 11], [1, 13], [2, 10], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10]]},
    },
    after: {
      "satC10Ketoacyl": {"atoms": [2, 10, 9, 8, 7, 6, 5, 4, 12, 3, 1, 11, 13, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"7": "order"}, "bonds": [[1, 3], [1, 11], [1, 13], [2, 10], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10]]},
    },
  },
  satC8HydroxyDH: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"h": 1, "nad": -1, "nadh": 1, "satC8Hydroxyacyl": -1, "satC8Ketoacyl": 1},
    before: {
      "satC8Hydroxyacyl": {"atoms": [8, 7, 6, 5, 4, 3, 10, 2, 1, 9, 11, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"5": "order"}, "bonds": [[1, 2], [1, 9], [1, 11], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]]},
    },
    after: {
      "satC8Ketoacyl": {"atoms": [8, 7, 6, 5, 4, 3, 10, 2, 1, 9, 11, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"5": "order"}, "bonds": [[1, 2], [1, 9], [1, 11], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]]},
    },
  },
  satC6HydroxyDH: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"h": 1, "nad": -1, "nadh": 1, "satC6Hydroxyacyl": -1, "satC6Ketoacyl": 1},
    before: {
      "satC6Hydroxyacyl": {"atoms": [6, 5, 4, 3, 8, 2, 1, 7, 9, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"3": "order"}, "bonds": [[1, 2], [1, 7], [1, 9], [2, 3], [3, 4], [4, 5], [5, 6]]},
    },
    after: {
      "satC6Ketoacyl": {"atoms": [6, 5, 4, 3, 8, 2, 1, 7, 9, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"3": "order"}, "bonds": [[1, 2], [1, 7], [1, 9], [2, 3], [3, 4], [4, 5], [5, 6]]},
    },
  },
  hydroxyC4DH: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"aacoa": 1, "h": 1, "hydroxyC4": -1, "nad": -1, "nadh": 1},
    before: {
      "hydroxyC4": {"atoms": [4, 3, 6, 2, 1, 5, 7, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"1": "order"}, "bonds": [[1, 2], [1, 5], [1, 7], [2, 3], [3, 4]]},
    },
    after: {
      "aacoa": {"atoms": [4, 3, 6, 2, 1, 5, 7, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"1": "order"}, "bonds": [[1, 2], [1, 5], [1, 7], [2, 3], [3, 4]]},
    },
  },
  oddC17HydroxyDH: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"h": 1, "nad": -1, "nadh": 1, "oddC17Hydroxyacyl": -1, "oddC17Ketoacyl": 1},
    before: {
      "oddC17Hydroxyacyl": {"atoms": [9, 8, 7, 6, 5, 4, 3, 2, 17, 16, 15, 14, 13, 12, 11, 19, 10, 1, 18, 20, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"14": "order"}, "bonds": [[1, 10], [1, 18], [1, 20], [2, 3], [2, 17], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
    after: {
      "oddC17Ketoacyl": {"atoms": [9, 8, 7, 6, 5, 4, 3, 2, 17, 16, 15, 14, 13, 12, 11, 19, 10, 1, 18, 20, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"14": "order"}, "bonds": [[1, 10], [1, 18], [1, 20], [2, 3], [2, 17], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
  },
  oddC15HydroxyDH: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"h": 1, "nad": -1, "nadh": 1, "oddC15Hydroxyacyl": -1, "oddC15Ketoacyl": 1},
    before: {
      "oddC15Hydroxyacyl": {"atoms": [7, 6, 5, 4, 3, 2, 15, 14, 13, 12, 11, 10, 9, 17, 8, 1, 16, 18, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"12": "order"}, "bonds": [[1, 8], [1, 16], [1, 18], [2, 3], [2, 15], [3, 4], [4, 5], [5, 6], [6, 7], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15]]},
    },
    after: {
      "oddC15Ketoacyl": {"atoms": [7, 6, 5, 4, 3, 2, 15, 14, 13, 12, 11, 10, 9, 17, 8, 1, 16, 18, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"12": "order"}, "bonds": [[1, 8], [1, 16], [1, 18], [2, 3], [2, 15], [3, 4], [4, 5], [5, 6], [6, 7], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15]]},
    },
  },
  oddC13HydroxyDH: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"h": 1, "nad": -1, "nadh": 1, "oddC13Hydroxyacyl": -1, "oddC13Ketoacyl": 1},
    before: {
      "oddC13Hydroxyacyl": {"atoms": [5, 4, 3, 2, 13, 12, 11, 10, 9, 8, 7, 15, 6, 1, 14, 16, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"10": "order"}, "bonds": [[1, 6], [1, 14], [1, 16], [2, 3], [2, 13], [3, 4], [4, 5], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13]]},
    },
    after: {
      "oddC13Ketoacyl": {"atoms": [5, 4, 3, 2, 13, 12, 11, 10, 9, 8, 7, 15, 6, 1, 14, 16, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"10": "order"}, "bonds": [[1, 6], [1, 14], [1, 16], [2, 3], [2, 13], [3, 4], [4, 5], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13]]},
    },
  },
  oddC11HydroxyDH: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"h": 1, "nad": -1, "nadh": 1, "oddC11Hydroxyacyl": -1, "oddC11Ketoacyl": 1},
    before: {
      "oddC11Hydroxyacyl": {"atoms": [3, 2, 11, 10, 9, 8, 7, 6, 5, 13, 4, 1, 12, 14, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"8": "order"}, "bonds": [[1, 4], [1, 12], [1, 14], [2, 3], [2, 11], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11]]},
    },
    after: {
      "oddC11Ketoacyl": {"atoms": [3, 2, 11, 10, 9, 8, 7, 6, 5, 13, 4, 1, 12, 14, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"8": "order"}, "bonds": [[1, 4], [1, 12], [1, 14], [2, 3], [2, 11], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11]]},
    },
  },
  oddC9HydroxyDH: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"h": 1, "nad": -1, "nadh": 1, "oddC9Hydroxyacyl": -1, "oddC9Ketoacyl": 1},
    before: {
      "oddC9Hydroxyacyl": {"atoms": [9, 8, 7, 6, 5, 4, 3, 11, 2, 1, 10, 12, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"6": "order"}, "bonds": [[1, 2], [1, 10], [1, 12], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]]},
    },
    after: {
      "oddC9Ketoacyl": {"atoms": [9, 8, 7, 6, 5, 4, 3, 11, 2, 1, 10, 12, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"6": "order"}, "bonds": [[1, 2], [1, 10], [1, 12], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]]},
    },
  },
  oddC7HydroxyDH: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"h": 1, "nad": -1, "nadh": 1, "oddC7Hydroxyacyl": -1, "oddC7Ketoacyl": 1},
    before: {
      "oddC7Hydroxyacyl": {"atoms": [7, 6, 5, 4, 3, 9, 2, 1, 8, 10, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"4": "order"}, "bonds": [[1, 2], [1, 8], [1, 10], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]]},
    },
    after: {
      "oddC7Ketoacyl": {"atoms": [7, 6, 5, 4, 3, 9, 2, 1, 8, 10, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"4": "order"}, "bonds": [[1, 2], [1, 8], [1, 10], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]]},
    },
  },
  oddC5HydroxyDH: {source: "https://reactome.org/content/detail/R-HSA-77305",
    terms: {"h": 1, "nad": -1, "nadh": 1, "oddC5Hydroxyacyl": -1, "oddC5Ketoacyl": 1},
    before: {
      "oddC5Hydroxyacyl": {"atoms": [5, 4, 3, 7, 2, 1, 6, 8, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"2": "order"}, "bonds": [[1, 2], [1, 6], [1, 8], [2, 3], [3, 4], [4, 5]]},
    },
    after: {
      "oddC5Ketoacyl": {"atoms": [5, 4, 3, 7, 2, 1, 6, 8, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"2": "order"}, "bonds": [[1, 2], [1, 6], [1, 8], [2, 3], [3, 4], [4, 5]]},
    },
  },
  satC14Thiolase: {source: "https://www.ebi.ac.uk/thornton-srv/m-csa/entry/77/",
    terms: {"accoa": 1, "c12sCoa": 1, "coa": -1, "satC14Ketoacyl": -1},
    before: {
      "satC14Ketoacyl": {"atoms": [6, 5, 4, 3, 2, 14, 13, 12, 11, 10, 9, 8, 16, 7, 1, 15, 17, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"12": "broken"}, "bonds": [[1, 7], [1, 15], [1, 17], [2, 3], [2, 14], [3, 4], [4, 5], [5, 6], [8, 9], [8, 16], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14]]},
    },
    after: {
      "accoa": {"atoms": [7, 1, 15, 17, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {}, "bonds": [[1, 7], [1, 15], [1, 17]]},
      "c12sCoa": {"atoms": [6, 5, 4, 3, 2, 14, 13, 12, 11, 10, 9, 8, 16, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"12": "formed"}, "bonds": [[2, 3], [2, 14], [3, 4], [4, 5], [5, 6], [8, 9], [8, 16], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14]]},
    },
  },
  satC12Thiolase: {source: "https://www.ebi.ac.uk/thornton-srv/m-csa/entry/77/",
    terms: {"accoa": 1, "c10sCoa": 1, "coa": -1, "satC12Ketoacyl": -1},
    before: {
      "satC12Ketoacyl": {"atoms": [4, 3, 2, 12, 11, 10, 9, 8, 7, 6, 14, 5, 1, 13, 15, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"10": "broken"}, "bonds": [[1, 5], [1, 13], [1, 15], [2, 3], [2, 12], [3, 4], [6, 7], [6, 14], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12]]},
    },
    after: {
      "accoa": {"atoms": [5, 1, 13, 15, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {}, "bonds": [[1, 5], [1, 13], [1, 15]]},
      "c10sCoa": {"atoms": [4, 3, 2, 12, 11, 10, 9, 8, 7, 6, 14, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"10": "formed"}, "bonds": [[2, 3], [2, 12], [3, 4], [6, 7], [6, 14], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12]]},
    },
  },
  satC10Thiolase: {source: "https://www.ebi.ac.uk/thornton-srv/m-csa/entry/77/",
    terms: {"accoa": 1, "c8sCoa": 1, "coa": -1, "satC10Ketoacyl": -1},
    before: {
      "satC10Ketoacyl": {"atoms": [2, 10, 9, 8, 7, 6, 5, 4, 12, 3, 1, 11, 13, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"8": "broken"}, "bonds": [[1, 3], [1, 11], [1, 13], [2, 10], [4, 5], [4, 12], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10]]},
    },
    after: {
      "accoa": {"atoms": [3, 1, 11, 13, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {}, "bonds": [[1, 3], [1, 11], [1, 13]]},
      "c8sCoa": {"atoms": [2, 10, 9, 8, 7, 6, 5, 4, 12, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"8": "formed"}, "bonds": [[2, 10], [4, 5], [4, 12], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10]]},
    },
  },
  satC8Thiolase: {source: "https://www.ebi.ac.uk/thornton-srv/m-csa/entry/77/",
    terms: {"accoa": 1, "c6sCoa": 1, "coa": -1, "satC8Ketoacyl": -1},
    before: {
      "satC8Ketoacyl": {"atoms": [8, 7, 6, 5, 4, 3, 10, 2, 1, 9, 11, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"6": "broken"}, "bonds": [[1, 2], [1, 9], [1, 11], [3, 4], [3, 10], [4, 5], [5, 6], [6, 7], [7, 8]]},
    },
    after: {
      "accoa": {"atoms": [2, 1, 9, 11, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {}, "bonds": [[1, 2], [1, 9], [1, 11]]},
      "c6sCoa": {"atoms": [8, 7, 6, 5, 4, 3, 10, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"6": "formed"}, "bonds": [[3, 4], [3, 10], [4, 5], [5, 6], [6, 7], [7, 8]]},
    },
  },
  oddC17Thiolase: {source: "https://www.ebi.ac.uk/thornton-srv/m-csa/entry/77/",
    terms: {"accoa": 1, "c15Coa": 1, "coa": -1, "oddC17Ketoacyl": -1},
    before: {
      "oddC17Ketoacyl": {"atoms": [9, 8, 7, 6, 5, 4, 3, 2, 17, 16, 15, 14, 13, 12, 11, 19, 10, 1, 18, 20, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"15": "broken"}, "bonds": [[1, 10], [1, 18], [1, 20], [2, 3], [2, 17], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [11, 12], [11, 19], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
    after: {
      "accoa": {"atoms": [10, 1, 18, 20, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {}, "bonds": [[1, 10], [1, 18], [1, 20]]},
      "c15Coa": {"atoms": [9, 8, 7, 6, 5, 4, 3, 2, 17, 16, 15, 14, 13, 12, 11, 19, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"15": "formed"}, "bonds": [[2, 3], [2, 17], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [11, 12], [11, 19], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
  },
  oddC15Thiolase: {source: "https://www.ebi.ac.uk/thornton-srv/m-csa/entry/77/",
    terms: {"accoa": 1, "c13Coa": 1, "coa": -1, "oddC15Ketoacyl": -1},
    before: {
      "oddC15Ketoacyl": {"atoms": [7, 6, 5, 4, 3, 2, 15, 14, 13, 12, 11, 10, 9, 17, 8, 1, 16, 18, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"13": "broken"}, "bonds": [[1, 8], [1, 16], [1, 18], [2, 3], [2, 15], [3, 4], [4, 5], [5, 6], [6, 7], [9, 10], [9, 17], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15]]},
    },
    after: {
      "accoa": {"atoms": [8, 1, 16, 18, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {}, "bonds": [[1, 8], [1, 16], [1, 18]]},
      "c13Coa": {"atoms": [7, 6, 5, 4, 3, 2, 15, 14, 13, 12, 11, 10, 9, 17, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"13": "formed"}, "bonds": [[2, 3], [2, 15], [3, 4], [4, 5], [5, 6], [6, 7], [9, 10], [9, 17], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15]]},
    },
  },
  oddC13Thiolase: {source: "https://www.ebi.ac.uk/thornton-srv/m-csa/entry/77/",
    terms: {"accoa": 1, "c11Coa": 1, "coa": -1, "oddC13Ketoacyl": -1},
    before: {
      "oddC13Ketoacyl": {"atoms": [5, 4, 3, 2, 13, 12, 11, 10, 9, 8, 7, 15, 6, 1, 14, 16, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"11": "broken"}, "bonds": [[1, 6], [1, 14], [1, 16], [2, 3], [2, 13], [3, 4], [4, 5], [7, 8], [7, 15], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13]]},
    },
    after: {
      "accoa": {"atoms": [6, 1, 14, 16, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {}, "bonds": [[1, 6], [1, 14], [1, 16]]},
      "c11Coa": {"atoms": [5, 4, 3, 2, 13, 12, 11, 10, 9, 8, 7, 15, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"11": "formed"}, "bonds": [[2, 3], [2, 13], [3, 4], [4, 5], [7, 8], [7, 15], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13]]},
    },
  },
  oddC11Thiolase: {source: "https://www.ebi.ac.uk/thornton-srv/m-csa/entry/77/",
    terms: {"accoa": 1, "c9Coa": 1, "coa": -1, "oddC11Ketoacyl": -1},
    before: {
      "oddC11Ketoacyl": {"atoms": [3, 2, 11, 10, 9, 8, 7, 6, 5, 13, 4, 1, 12, 14, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"9": "broken"}, "bonds": [[1, 4], [1, 12], [1, 14], [2, 3], [2, 11], [5, 6], [5, 13], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11]]},
    },
    after: {
      "accoa": {"atoms": [4, 1, 12, 14, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {}, "bonds": [[1, 4], [1, 12], [1, 14]]},
      "c9Coa": {"atoms": [3, 2, 11, 10, 9, 8, 7, 6, 5, 13, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"9": "formed"}, "bonds": [[2, 3], [2, 11], [5, 6], [5, 13], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11]]},
    },
  },
  oddC9Thiolase: {source: "https://www.ebi.ac.uk/thornton-srv/m-csa/entry/77/",
    terms: {"accoa": 1, "c7Coa": 1, "coa": -1, "oddC9Ketoacyl": -1},
    before: {
      "oddC9Ketoacyl": {"atoms": [9, 8, 7, 6, 5, 4, 3, 11, 2, 1, 10, 12, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"7": "broken"}, "bonds": [[1, 2], [1, 10], [1, 12], [3, 4], [3, 11], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]]},
    },
    after: {
      "accoa": {"atoms": [2, 1, 10, 12, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {}, "bonds": [[1, 2], [1, 10], [1, 12]]},
      "c7Coa": {"atoms": [9, 8, 7, 6, 5, 4, 3, 11, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"7": "formed"}, "bonds": [[3, 4], [3, 11], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]]},
    },
  },
  oddC7Thiolase: {source: "https://www.ebi.ac.uk/thornton-srv/m-csa/entry/77/",
    terms: {"accoa": 1, "c5Coa": 1, "coa": -1, "oddC7Ketoacyl": -1},
    before: {
      "oddC7Ketoacyl": {"atoms": [7, 6, 5, 4, 3, 9, 2, 1, 8, 10, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"5": "broken"}, "bonds": [[1, 2], [1, 8], [1, 10], [3, 4], [3, 9], [4, 5], [5, 6], [6, 7]]},
    },
    after: {
      "accoa": {"atoms": [2, 1, 8, 10, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {}, "bonds": [[1, 2], [1, 8], [1, 10]]},
      "c5Coa": {"atoms": [7, 6, 5, 4, 3, 9, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"5": "formed"}, "bonds": [[3, 4], [3, 9], [4, 5], [5, 6], [6, 7]]},
    },
  },
  fbpase: {source: "https://iubmb.qmul.ac.uk/enzyme/EC3/1/3/11.html",
    terms: {"f6p": 1, "fbp": -1, "h2o": -1, "pi": 1},
    before: {
      "fbp": {"atoms": [null, 1, null, null, 2, 3, 4, 5, 6, 7, 8, 9, null, null, null, null, 10, 11, 12, 13], "changes": {"11": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [6, 8], [8, 9], [6, 10], [10, 11], [10, 12], [12, 13], [4, 12]]},
    },
    after: {
      "f6p": {"atoms": [null, 1, null, null, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [6, 8], [8, 9], [6, 10], [10, 11], [10, 12], [12, 13], [4, 12]]},
    },
  },
  ugp: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/7/9.html",
    terms: {"g1p": -1, "h": -1, "ppi": 1, "udpglc": 1, "utp": -1},
    before: {
      "utp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, null, null, null, null, null, null, null, 16, 17, null, null, null, 18, null], "changes": {"28": "broken"}, "bonds": [[1, 2], [1, 5], [2, 11], [3, 4], [3, 16], [4, 6], [4, 17], [5, 10], [5, 12], [6, 7], [6, 13], [7, 8], [7, 14], [8, 11], [8, 17], [9, 10], [9, 11], [9, 15], [16, 18]]},
      "g1p": {"atoms": [null, 19, null, null, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31], "changes": {}, "bonds": [[19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [23, 26], [26, 27], [26, 28], [28, 29], [28, 30], [30, 31], [21, 30]]},
    },
    after: {
      "udpglc": {"atoms": [1, 2, 24, 3, 23, 4, 5, 26, 6, 28, 7, 30, 8, 21, 9, 10, 11, 25, 12, 27, 13, 29, 14, 31, 15, null, null, null, null, 16, 17, 22, 20, null, 18, 19], "changes": {"36": "formed"}, "bonds": [[23, 24], [24, 25], [23, 26], [22, 23], [26, 28], [26, 27], [28, 30], [28, 29], [21, 30], [30, 31], [21, 22], [20, 21], [19, 20], [1, 2], [1, 5], [2, 11], [3, 4], [3, 16], [4, 6], [4, 17], [5, 10], [5, 12], [6, 7], [6, 13], [7, 8], [7, 14], [8, 11], [8, 17], [9, 10], [9, 11], [9, 15], [16, 18]]},
    },
  },
  glycogeninPrime: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/4/1/186.html",
    explicit: true,
    terms: {"glycogeninFree": -1, "glycogeninPrimed": 1, "udp": 1, "udpglc": -1},
    before: {
      "glycogeninFree": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [2, 11], [3, 4], [4, 5], [4, 10], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10]], "structure": "fragment:2"},
      "udpglc": {"atoms": [8001, 8002, 102, 8003, 103, 8004, 8005, 111, 8006, 109, 8007, 107, 8008, 105, 8009, 8010, 8011, 101, 8012, 112, 8013, 110, 8014, 108, 8015, null, null, null, null, 8021, 8022, 104, null, 8023, 8025, 8024], "changes": {"26": "broken"}, "bonds": [[101, 102], [102, 103], [103, 104], [103, 111], [104, 105], [105, 107], [107, 108], [107, 109], [109, 110], [109, 111], [111, 112], [8001, 8002], [8001, 8005], [8002, 8011], [8003, 8004], [8003, 8021], [8004, 8006], [8004, 8022], [8005, 8010], [8005, 8012], [8006, 8007], [8006, 8013], [8007, 8008], [8007, 8014], [8008, 8011], [8008, 8022], [8009, 8010], [8009, 8011], [8009, 8015], [8021, 8025], [8023, 8024], [8023, 8025]]},
    },
    after: {
      "glycogeninPrimed": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, null, null, 101, 102, 103, 104, 105, 107, 108, 109, 110, 111, 112], "changes": {"24": "formed"}, "bonds": [[1, 2], [2, 3], [2, 11], [3, 4], [4, 5], [4, 10], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [101, 102], [102, 103], [103, 104], [103, 111], [104, 105], [105, 107], [107, 108], [107, 109], [109, 110], [109, 111], [111, 112]], "structure": "fragment:1"},
      "udp": {"atoms": [8001, 8002, 8003, 8004, 8005, 8006, 8007, 8008, 8009, 8010, 8011, 8012, 8013, 8014, 8015, null, null, null, null, null, 8021, 8022, 8023, 8024, 8025], "changes": {}, "bonds": [[8001, 8002], [8001, 8005], [8002, 8011], [8003, 8004], [8003, 8021], [8004, 8006], [8004, 8022], [8005, 8010], [8005, 8012], [8006, 8007], [8006, 8013], [8007, 8008], [8007, 8014], [8008, 8011], [8008, 8022], [8009, 8010], [8009, 8011], [8009, 8015], [8021, 8025], [8023, 8024], [8023, 8025]]},
    },
  },
  glycogenExtend: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/4/1/11.html",
    explicit: true,
    terms: {"glycogenLinear": 1, "glycogeninPrimed": -1, "udp": 1, "udpglc": -1},
    before: {
      "glycogeninPrimed": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, null, null, 101, 102, 103, 104, 105, 107, 108, 109, 110, 111, 112], "changes": {}, "bonds": [[1, 2], [2, 3], [2, 11], [3, 4], [4, 5], [4, 10], [5, 6], [6, 7], [7, 8], [7, 9], [8, 105], [9, 10], [101, 102], [102, 103], [103, 104], [103, 111], [104, 105], [105, 107], [107, 108], [107, 109], [109, 110], [109, 111], [111, 112]], "structure": "fragment:1"},
      "udpglc": {"atoms": [8001, 8002, 202, 8003, 203, 8004, 8005, 211, 8006, 209, 8007, 207, 8008, 205, 8009, 8010, 8011, 201, 8012, 212, 8013, 210, 8014, 208, 8015, null, null, null, null, 8021, 8022, 204, null, 8023, 8025, 8024], "changes": {"26": "broken"}, "bonds": [[201, 202], [202, 203], [203, 204], [203, 211], [204, 205], [205, 207], [207, 208], [207, 209], [209, 210], [209, 211], [211, 212], [8001, 8002], [8001, 8005], [8002, 8011], [8003, 8004], [8003, 8021], [8004, 8006], [8004, 8022], [8005, 8010], [8005, 8012], [8006, 8007], [8006, 8013], [8007, 8008], [8007, 8014], [8008, 8011], [8008, 8022], [8009, 8010], [8009, 8011], [8009, 8015], [8021, 8025], [8023, 8024], [8023, 8025]]},
    },
    after: {
      "glycogenLinear": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, null, null, 101, 102, 103, 104, 105, 107, 108, 109, 110, 111, 112, 201, 202, 203, 204, 205, 207, 208, 209, 210, 211, 212], "changes": {"36": "formed"}, "bonds": [[1, 2], [2, 3], [2, 11], [3, 4], [4, 5], [4, 10], [5, 6], [6, 7], [7, 8], [7, 9], [8, 105], [9, 10], [101, 102], [102, 103], [103, 104], [103, 111], [104, 105], [105, 107], [107, 108], [107, 109], [109, 110], [109, 111], [111, 112], [201, 202], [202, 203], [203, 204], [203, 211], [204, 205], [205, 207], [207, 208], [207, 209], [209, 210], [209, 211], [211, 212]], "structure": "fragment:3"},
      "udp": {"atoms": [8001, 8002, 8003, 8004, 8005, 8006, 8007, 8008, 8009, 8010, 8011, 8012, 8013, 8014, 8015, null, null, null, null, null, 8021, 8022, 8023, 8024, 8025], "changes": {}, "bonds": [[8001, 8002], [8001, 8005], [8002, 8011], [8003, 8004], [8003, 8021], [8004, 8006], [8004, 8022], [8005, 8010], [8005, 8012], [8006, 8007], [8006, 8013], [8007, 8008], [8007, 8014], [8008, 8011], [8008, 8022], [8009, 8010], [8009, 8011], [8009, 8015], [8021, 8025], [8023, 8024], [8023, 8025]]},
    },
  },
  glycogenBranch: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/4/1/18.html",
    explicit: true,
    terms: {"glycogenBranched": 1, "glycogenLinear": -1},
    before: {
      "glycogenLinear": {"atoms": [101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 201, 202, 203, 204, 205, 207, 208, 209, 210, 211, 212, 301, 302, 303, 304, 305, 307, 308, 309, 310, 311, 312, 401, 402, 403, 404, 405, 407, 408, 409, 410, 411, 412, 501, 502, 503, 504, 505, 507, 508, 509, 510, 511, 512, 601, 602, 603, 604, 605, 607, 608, 609, 610, 611, 612, 701, 702, 703, 704, 705, 707, 708, 709, 710, 711, 712, 801, 802, 803, 804, 805, 807, 808, 809, 810, 811, 812, 901, 902, 903, 904, 905, 907, 908, 909, 910, 911, 912, 1001, 1002, 1003, 1004, 1005, 1007, 1008, 1009, 1010, 1011, 1012, 1101, 1102, 1103, 1104, 1105, 1107, 1108, 1109, 1110, 1111, 1112], "changes": {"126": "broken"}, "bonds": [[101, 102], [102, 103], [103, 104], [103, 111], [104, 105], [105, 106], [105, 107], [107, 108], [107, 109], [109, 110], [109, 111], [111, 112], [112, 205], [201, 202], [202, 203], [203, 204], [203, 211], [204, 205], [205, 207], [207, 208], [207, 209], [209, 210], [209, 211], [211, 212], [212, 305], [301, 302], [302, 303], [303, 304], [303, 311], [304, 305], [305, 307], [307, 308], [307, 309], [309, 310], [309, 311], [311, 312], [312, 405], [401, 402], [402, 403], [403, 404], [403, 411], [404, 405], [405, 407], [407, 408], [407, 409], [409, 410], [409, 411], [411, 412], [412, 505], [501, 502], [502, 503], [503, 504], [503, 511], [504, 505], [505, 507], [507, 508], [507, 509], [509, 510], [509, 511], [511, 512], [601, 602], [602, 603], [603, 604], [603, 611], [604, 605], [605, 607], [607, 608], [607, 609], [609, 610], [609, 611], [611, 612], [612, 705], [701, 702], [702, 703], [703, 704], [703, 711], [704, 705], [705, 707], [707, 708], [707, 709], [709, 710], [709, 711], [711, 712], [712, 805], [801, 802], [802, 803], [803, 804], [803, 811], [804, 805], [805, 807], [807, 808], [807, 809], [809, 810], [809, 811], [811, 812], [812, 905], [901, 902], [902, 903], [903, 904], [903, 911], [904, 905], [905, 907], [907, 908], [907, 909], [909, 910], [909, 911], [911, 912], [912, 1005], [1001, 1002], [1002, 1003], [1003, 1004], [1003, 1011], [1004, 1005], [1005, 1007], [1007, 1008], [1007, 1009], [1009, 1010], [1009, 1011], [1011, 1012], [1012, 1105], [1101, 1102], [1102, 1103], [1103, 1104], [1103, 1111], [1104, 1105], [1105, 1107], [1107, 1108], [1107, 1109], [1109, 1110], [1109, 1111], [1111, 1112]], "structure": "fragment:4"},
    },
    after: {
      "glycogenBranched": {"atoms": [101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 201, 202, 203, 204, 205, 207, 208, 209, 210, 211, 212, 301, 302, 303, 304, 305, 307, 308, 309, 310, 311, 312, 401, 402, 403, 404, 405, 407, 408, 409, 410, 411, 412, 501, 502, 503, 504, 505, 507, 508, 509, 510, 511, 512, 601, 602, 603, 604, 605, 607, 608, 609, 610, 611, 612, 701, 702, 703, 704, 705, 707, 708, 709, 710, 711, 712, 801, 802, 803, 804, 805, 807, 808, 809, 810, 811, 812, 901, 902, 903, 904, 905, 907, 908, 909, 910, 911, 912, 1001, 1002, 1003, 1004, 1005, 1007, 1008, 1009, 1010, 1011, 1012, 1101, 1102, 1103, 1104, 1105, 1107, 1108, 1109, 1110, 1111, 1112], "changes": {"126": "formed"}, "bonds": [[101, 102], [102, 103], [103, 104], [103, 111], [104, 105], [105, 106], [105, 107], [107, 108], [107, 109], [109, 110], [109, 111], [111, 112], [112, 205], [201, 202], [202, 203], [203, 204], [203, 211], [204, 205], [205, 207], [207, 208], [207, 209], [209, 210], [209, 211], [211, 212], [212, 305], [301, 302], [302, 303], [303, 304], [303, 311], [304, 305], [305, 307], [307, 308], [307, 309], [309, 310], [309, 311], [311, 312], [312, 405], [401, 402], [402, 403], [403, 404], [403, 411], [404, 405], [405, 407], [407, 408], [407, 409], [409, 410], [409, 411], [411, 412], [412, 505], [501, 502], [502, 503], [503, 504], [503, 511], [504, 505], [505, 507], [507, 508], [507, 509], [509, 510], [509, 511], [511, 512], [601, 602], [602, 603], [603, 604], [603, 611], [604, 605], [605, 607], [607, 608], [607, 609], [609, 610], [609, 611], [611, 612], [612, 705], [701, 702], [702, 703], [703, 704], [703, 711], [704, 705], [705, 707], [707, 708], [707, 709], [709, 710], [709, 711], [711, 712], [712, 805], [801, 802], [802, 803], [803, 804], [803, 811], [804, 805], [805, 807], [807, 808], [807, 809], [809, 810], [809, 811], [811, 812], [812, 905], [901, 902], [902, 903], [903, 904], [903, 911], [904, 905], [905, 907], [907, 908], [907, 909], [909, 910], [909, 911], [911, 912], [912, 1005], [1001, 1002], [1002, 1003], [1003, 1004], [1003, 1011], [1004, 1005], [1005, 1007], [1007, 1008], [1007, 1009], [1009, 1010], [1009, 1011], [1011, 1012], [1012, 1105], [1101, 1102], [1102, 1103], [1103, 1104], [1103, 1111], [1104, 1105], [1105, 1107], [1107, 1108], [1107, 1109], [1109, 1110], [1109, 1111], [1111, 1112]], "structure": "fragment:5"},
    },
  },
  glycogenTrim: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/4/1/1.html",
    explicit: true,
    terms: {"g1p": 1, "glycogenBranched": -1, "glycogenLimit": 1, "pi": -1},
    before: {
      "glycogenBranched": {"atoms": [101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 201, 202, 203, 204, 205, 207, 208, 209, 210, 211, 212, 301, 302, 303, 304, 305, 307, 308, 309, 310, 311, 312, 401, 402, 403, 404, 405, 407, 408, 409, 410, 411, 412, 501, 502, 503, 504, 505, 507, 508, 509, 510, 511, 512, 601, 602, 603, 604, 605, 607, 608, 609, 610, 611, 612, 701, 702, 703, 704, 705, 707, 708, 709, 710, 711, 712, 801, 802, 803, 804, 805, 807, 808, 809, 810, 811, 812, 901, 902, 903, 904, 905, 907, 908, 909, 910, 911, 912, 1001, 1002, 1003, 1004, 1005, 1007, 1008, 1009, 1010, 1011, 1012], "changes": {"119": "broken"}, "bonds": [[101, 102], [102, 103], [103, 104], [103, 111], [104, 105], [105, 106], [105, 107], [107, 108], [107, 109], [109, 110], [109, 111], [111, 112], [112, 205], [201, 202], [201, 605], [202, 203], [203, 204], [203, 211], [204, 205], [205, 207], [207, 208], [207, 209], [209, 210], [209, 211], [211, 212], [212, 305], [301, 302], [302, 303], [303, 304], [303, 311], [304, 305], [305, 307], [307, 308], [307, 309], [309, 310], [309, 311], [311, 312], [312, 405], [401, 402], [402, 403], [403, 404], [403, 411], [404, 405], [405, 407], [407, 408], [407, 409], [409, 410], [409, 411], [411, 412], [412, 505], [501, 502], [502, 503], [503, 504], [503, 511], [504, 505], [505, 507], [507, 508], [507, 509], [509, 510], [509, 511], [511, 512], [601, 602], [602, 603], [603, 604], [603, 611], [604, 605], [605, 607], [607, 608], [607, 609], [609, 610], [609, 611], [611, 612], [612, 705], [701, 702], [702, 703], [703, 704], [703, 711], [704, 705], [705, 707], [707, 708], [707, 709], [709, 710], [709, 711], [711, 712], [712, 805], [801, 802], [802, 803], [803, 804], [803, 811], [804, 805], [805, 807], [807, 808], [807, 809], [809, 810], [809, 811], [811, 812], [812, 905], [901, 902], [902, 903], [903, 904], [903, 911], [904, 905], [905, 907], [907, 908], [907, 909], [909, 910], [909, 911], [911, 912], [1001, 1002], [1002, 1003], [1003, 1004], [1003, 1011], [1004, 1005], [1005, 1007], [1007, 1008], [1007, 1009], [1009, 1010], [1009, 1011], [1011, 1012]], "structure": "fragment:7"},
      "pi": {"atoms": [null, 8101, null, null, null], "changes": {}, "bonds": []},
    },
    after: {
      "glycogenLimit": {"atoms": [101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 201, 202, 203, 204, 205, 207, 208, 209, 210, 211, 212, 301, 302, 303, 304, 305, 307, 308, 309, 310, 311, 312, 401, 402, 403, 404, 405, 407, 408, 409, 410, 411, 412, 501, 502, 503, 504, 505, 507, 508, 509, 510, 511, 512, 601, 602, 603, 604, 605, 607, 608, 609, 610, 611, 612, 701, 702, 703, 704, 705, 707, 708, 709, 710, 711, 712, 801, 802, 803, 804, 805, 807, 808, 809, 810, 811, 812, 901, 902, 903, 904, 905, 907, 908, 909, 910, 911, 912], "changes": {}, "bonds": [[101, 102], [102, 103], [103, 104], [103, 111], [104, 105], [105, 106], [105, 107], [107, 108], [107, 109], [109, 110], [109, 111], [111, 112], [112, 205], [201, 202], [201, 605], [202, 203], [203, 204], [203, 211], [204, 205], [205, 207], [207, 208], [207, 209], [209, 210], [209, 211], [211, 212], [212, 305], [301, 302], [302, 303], [303, 304], [303, 311], [304, 305], [305, 307], [307, 308], [307, 309], [309, 310], [309, 311], [311, 312], [312, 405], [401, 402], [402, 403], [403, 404], [403, 411], [404, 405], [405, 407], [407, 408], [407, 409], [409, 410], [409, 411], [411, 412], [412, 505], [501, 502], [502, 503], [503, 504], [503, 511], [504, 505], [505, 507], [507, 508], [507, 509], [509, 510], [509, 511], [511, 512], [601, 602], [602, 603], [603, 604], [603, 611], [604, 605], [605, 607], [607, 608], [607, 609], [609, 610], [609, 611], [611, 612], [612, 705], [701, 702], [702, 703], [703, 704], [703, 711], [704, 705], [705, 707], [707, 708], [707, 709], [709, 710], [709, 711], [711, 712], [712, 805], [801, 802], [802, 803], [803, 804], [803, 811], [804, 805], [805, 807], [807, 808], [807, 809], [809, 810], [809, 811], [811, 812], [812, 905], [901, 902], [902, 903], [903, 904], [903, 911], [904, 905], [905, 907], [907, 908], [907, 909], [909, 910], [909, 911], [911, 912]], "structure": "fragment:6"},
      "g1p": {"atoms": [null, 8101, null, null, null, 1005, 1004, 1003, 1002, 1001, 1011, 1012, 1009, 1010, 1007, 1008], "changes": {"4": "formed"}, "bonds": [[1001, 1002], [1002, 1003], [1003, 1004], [1003, 1011], [1004, 1005], [1005, 1007], [1007, 1008], [1007, 1009], [1009, 1010], [1009, 1011], [1011, 1012]]},
    },
  },
  glycogenTransfer: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/4/1/25.html",
    explicit: true,
    terms: {"glycogenExposed": 1, "glycogenLimit": -1},
    before: {
      "glycogenLimit": {"atoms": [101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 201, 202, 203, 204, 205, 207, 208, 209, 210, 211, 212, 301, 302, 303, 304, 305, 307, 308, 309, 310, 311, 312, 401, 402, 403, 404, 405, 407, 408, 409, 410, 411, 412, 501, 502, 503, 504, 505, 507, 508, 509, 510, 511, 512, 601, 602, 603, 604, 605, 607, 608, 609, 610, 611, 612, 701, 702, 703, 704, 705, 707, 708, 709, 710, 711, 712, 801, 802, 803, 804, 805, 807, 808, 809, 810, 811, 812, 901, 902, 903, 904, 905, 907, 908, 909, 910, 911, 912], "changes": {"105": "broken"}, "bonds": [[101, 102], [102, 103], [103, 104], [103, 111], [104, 105], [105, 106], [105, 107], [107, 108], [107, 109], [109, 110], [109, 111], [111, 112], [112, 205], [201, 202], [201, 605], [202, 203], [203, 204], [203, 211], [204, 205], [205, 207], [207, 208], [207, 209], [209, 210], [209, 211], [211, 212], [212, 305], [301, 302], [302, 303], [303, 304], [303, 311], [304, 305], [305, 307], [307, 308], [307, 309], [309, 310], [309, 311], [311, 312], [312, 405], [401, 402], [402, 403], [403, 404], [403, 411], [404, 405], [405, 407], [407, 408], [407, 409], [409, 410], [409, 411], [411, 412], [412, 505], [501, 502], [502, 503], [503, 504], [503, 511], [504, 505], [505, 507], [507, 508], [507, 509], [509, 510], [509, 511], [511, 512], [601, 602], [602, 603], [603, 604], [603, 611], [604, 605], [605, 607], [607, 608], [607, 609], [609, 610], [609, 611], [611, 612], [701, 702], [702, 703], [703, 704], [703, 711], [704, 705], [705, 707], [707, 708], [707, 709], [709, 710], [709, 711], [711, 712], [712, 805], [801, 802], [802, 803], [803, 804], [803, 811], [804, 805], [805, 807], [807, 808], [807, 809], [809, 810], [809, 811], [811, 812], [812, 905], [901, 902], [902, 903], [903, 904], [903, 911], [904, 905], [905, 907], [907, 908], [907, 909], [909, 910], [909, 911], [911, 912]], "structure": "fragment:6"},
    },
    after: {
      "glycogenExposed": {"atoms": [101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 201, 202, 203, 204, 205, 207, 208, 209, 210, 211, 212, 301, 302, 303, 304, 305, 307, 308, 309, 310, 311, 312, 401, 402, 403, 404, 405, 407, 408, 409, 410, 411, 412, 501, 502, 503, 504, 505, 507, 508, 509, 510, 511, 512, 601, 602, 603, 604, 605, 607, 608, 609, 610, 611, 612, 701, 702, 703, 704, 705, 707, 708, 709, 710, 711, 712, 801, 802, 803, 804, 805, 807, 808, 809, 810, 811, 812, 901, 902, 903, 904, 905, 907, 908, 909, 910, 911, 912], "changes": {"105": "formed"}, "bonds": [[101, 102], [102, 103], [103, 104], [103, 111], [104, 105], [105, 106], [105, 107], [107, 108], [107, 109], [109, 110], [109, 111], [111, 112], [112, 205], [201, 202], [201, 605], [202, 203], [203, 204], [203, 211], [204, 205], [205, 207], [207, 208], [207, 209], [209, 210], [209, 211], [211, 212], [212, 305], [301, 302], [302, 303], [303, 304], [303, 311], [304, 305], [305, 307], [307, 308], [307, 309], [309, 310], [309, 311], [311, 312], [312, 405], [401, 402], [402, 403], [403, 404], [403, 411], [404, 405], [405, 407], [407, 408], [407, 409], [409, 410], [409, 411], [411, 412], [412, 505], [501, 502], [502, 503], [503, 504], [503, 511], [504, 505], [505, 507], [507, 508], [507, 509], [509, 510], [509, 511], [511, 512], [601, 602], [602, 603], [603, 604], [603, 611], [604, 605], [605, 607], [607, 608], [607, 609], [609, 610], [609, 611], [611, 612], [701, 702], [702, 703], [703, 704], [703, 711], [704, 705], [705, 707], [707, 708], [707, 709], [709, 710], [709, 711], [711, 712], [712, 805], [801, 802], [802, 803], [803, 804], [803, 811], [804, 805], [805, 807], [807, 808], [807, 809], [809, 810], [809, 811], [811, 812], [812, 905], [901, 902], [902, 903], [903, 904], [903, 911], [904, 905], [905, 907], [907, 908], [907, 909], [909, 910], [909, 911], [911, 912]], "structure": "fragment:8"},
    },
  },
  glycogenHydrolyze: {source: "https://iubmb.qmul.ac.uk/enzyme/EC3/2/1/33.html",
    explicit: true,
    terms: {"glc": 1, "glycogenExposed": -1, "glycogenLinear": 1, "h2o": -1},
    before: {
      "glycogenExposed": {"atoms": [101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 201, 202, 203, 204, 205, 207, 208, 209, 210, 211, 212, 301, 302, 303, 304, 305, 307, 308, 309, 310, 311, 312, 401, 402, 403, 404, 405, 407, 408, 409, 410, 411, 412, 501, 502, 503, 504, 505, 507, 508, 509, 510, 511, 512, 601, 602, 603, 604, 605, 607, 608, 609, 610, 611, 612, 701, 702, 703, 704, 705, 707, 708, 709, 710, 711, 712, 801, 802, 803, 804, 805, 807, 808, 809, 810, 811, 812, 901, 902, 903, 904, 905, 907, 908, 909, 910, 911, 912], "changes": {"104": "broken"}, "bonds": [[101, 102], [102, 103], [103, 104], [103, 111], [104, 105], [105, 106], [105, 107], [107, 108], [107, 109], [109, 110], [109, 111], [111, 112], [112, 205], [201, 202], [202, 203], [203, 204], [203, 211], [204, 205], [205, 207], [207, 208], [207, 209], [209, 210], [209, 211], [211, 212], [212, 305], [301, 302], [302, 303], [303, 304], [303, 311], [304, 305], [305, 307], [307, 308], [307, 309], [309, 310], [309, 311], [311, 312], [312, 405], [401, 402], [402, 403], [403, 404], [403, 411], [404, 405], [405, 407], [407, 408], [407, 409], [409, 410], [409, 411], [411, 412], [412, 505], [501, 502], [502, 503], [503, 504], [503, 511], [504, 505], [505, 507], [507, 508], [507, 509], [509, 510], [509, 511], [511, 512], [512, 705], [601, 602], [602, 603], [603, 604], [603, 611], [604, 605], [605, 607], [607, 608], [607, 609], [609, 610], [609, 611], [611, 612], [701, 702], [702, 703], [703, 704], [703, 711], [704, 705], [705, 707], [707, 708], [707, 709], [709, 710], [709, 711], [711, 712], [712, 805], [801, 802], [802, 803], [803, 804], [803, 811], [804, 805], [805, 807], [807, 808], [807, 809], [809, 810], [809, 811], [811, 812], [812, 905], [901, 902], [902, 903], [903, 904], [903, 911], [904, 905], [905, 907], [907, 908], [907, 909], [909, 910], [909, 911], [911, 912]], "structure": "fragment:8"},
    },
    after: {
      "glycogenLinear": {"atoms": [101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 201, 202, 203, 204, 205, 207, 208, 209, 210, 211, 212, 301, 302, 303, 304, 305, 307, 308, 309, 310, 311, 312, 401, 402, 403, 404, 405, 407, 408, 409, 410, 411, 412, 501, 502, 503, 504, 505, 507, 508, 509, 510, 511, 512, 701, 702, 703, 704, 705, 707, 708, 709, 710, 711, 712, 801, 802, 803, 804, 805, 807, 808, 809, 810, 811, 812, 901, 902, 903, 904, 905, 907, 908, 909, 910, 911, 912], "changes": {}, "bonds": [[101, 102], [102, 103], [103, 104], [103, 111], [104, 105], [105, 106], [105, 107], [107, 108], [107, 109], [109, 110], [109, 111], [111, 112], [112, 205], [201, 202], [202, 203], [203, 204], [203, 211], [204, 205], [205, 207], [207, 208], [207, 209], [209, 210], [209, 211], [211, 212], [212, 305], [301, 302], [302, 303], [303, 304], [303, 311], [304, 305], [305, 307], [307, 308], [307, 309], [309, 310], [309, 311], [311, 312], [312, 405], [401, 402], [402, 403], [403, 404], [403, 411], [404, 405], [405, 407], [407, 408], [407, 409], [409, 410], [409, 411], [411, 412], [412, 505], [501, 502], [502, 503], [503, 504], [503, 511], [504, 505], [505, 507], [507, 508], [507, 509], [509, 510], [509, 511], [511, 512], [512, 705], [701, 702], [702, 703], [703, 704], [703, 711], [704, 705], [705, 707], [707, 708], [707, 709], [709, 710], [709, 711], [711, 712], [712, 805], [801, 802], [802, 803], [803, 804], [803, 811], [804, 805], [805, 807], [807, 808], [807, 809], [809, 810], [809, 811], [811, 812], [812, 905], [901, 902], [902, 903], [903, 904], [903, 911], [904, 905], [905, 907], [907, 908], [907, 909], [909, 910], [909, 911], [911, 912]], "structure": "fragment:9"},
      "glc": {"atoms": [601, 602, 603, 604, 605, null, 607, 608, 609, 610, 611, 612], "changes": {}, "bonds": [[601, 602], [602, 603], [603, 604], [603, 611], [604, 605], [605, 607], [607, 608], [607, 609], [609, 610], [609, 611], [611, 612]]},
    },
  },
  galk: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/1/6.html",
    terms: {"adp": 1, "atp": -1, "gal1p": 1, "galactose": -1, "h": 1},
    before: {
      "galactose": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [5, 7], [7, 8], [7, 9], [9, 10], [9, 11], [11, 12], [3, 11]]},
    },
    after: {
      "gal1p": {"atoms": [null, null, null, null, 6, 5, 4, 3, 2, 1, 11, 12, 9, 10, 7, 8], "changes": {"3": "formed"}, "bonds": [[5, 6], [4, 5], [3, 4], [2, 3], [1, 2], [3, 11], [11, 12], [9, 11], [9, 10], [7, 9], [7, 8], [5, 7]]},
    },
  },
  galt: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/7/12.html",
    terms: {"g1p": 1, "gal1p": -1, "udpgal": 1, "udpglc": -1},
    before: {
      "udpglc": {"atoms": [14, 15, 6, 16, 5, 17, 18, 8, 19, 10, 20, 12, 21, 3, 22, 23, 24, 7, 25, 9, 26, 11, 27, 13, 28, null, null, null, null, 29, 30, 4, 2, null, 31, 1], "changes": {"36": "broken"}, "bonds": [[14, 15], [14, 18], [15, 24], [5, 6], [6, 7], [16, 17], [16, 29], [5, 8], [4, 5], [17, 19], [17, 30], [18, 23], [18, 25], [8, 10], [8, 9], [19, 20], [19, 26], [10, 12], [10, 11], [20, 21], [20, 27], [3, 12], [12, 13], [21, 24], [21, 30], [3, 4], [2, 3], [22, 23], [22, 24], [22, 28], [29, 31], [1, 2]]},
      "gal1p": {"atoms": [null, 44, null, null, 43, 37, 42, 33, 32, 38, 34, 39, 35, 40, 36, 41], "changes": {}, "bonds": [[43, 44], [37, 43], [37, 42], [33, 42], [32, 33], [32, 38], [33, 34], [34, 39], [34, 35], [35, 40], [35, 36], [36, 41], [36, 37]]},
    },
    after: {
      "g1p": {"atoms": [null, 1, null, null, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [5, 8], [8, 9], [8, 10], [10, 11], [10, 12], [12, 13], [3, 12]]},
      "udpgal": {"atoms": [14, 15, 32, 16, 33, 17, 18, 34, 19, 35, 20, 36, 21, 37, 22, 23, 24, 38, 25, 39, 26, 40, 27, 41, 28, null, null, null, null, 29, 30, 42, 43, null, 31, 44], "changes": {"36": "formed"}, "bonds": [[14, 15], [14, 18], [15, 24], [32, 33], [32, 38], [16, 17], [16, 29], [33, 34], [33, 42], [17, 19], [17, 30], [18, 23], [18, 25], [34, 35], [34, 39], [19, 20], [19, 26], [35, 36], [35, 40], [20, 21], [20, 27], [36, 37], [36, 41], [21, 24], [21, 30], [37, 42], [37, 43], [22, 23], [22, 24], [22, 28], [29, 31], [43, 44]]},
    },
  },
  gale: {source: "https://iubmb.qmul.ac.uk/enzyme/EC5/1/3/2.html",
    terms: {"udpgal": -1, "udpglc": 1},
    before: {
      "udpgal": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, null, null, null, null, 26, 27, 28, 29, 30, 31, 32], "changes": {}, "bonds": [[1, 2], [1, 7], [2, 17], [3, 5], [3, 18], [4, 6], [4, 26], [5, 8], [5, 28], [6, 9], [6, 27], [7, 16], [7, 19], [8, 10], [8, 20], [9, 11], [9, 21], [10, 12], [10, 22], [11, 13], [11, 23], [12, 14], [12, 24], [13, 17], [13, 27], [14, 28], [14, 29], [15, 16], [15, 17], [15, 25], [26, 31], [29, 32], [30, 31], [30, 32]]},
    },
    after: {
      "udpglc": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, null, null, null, null, 26, 27, 28, 29, 30, 31, 32], "changes": {}, "bonds": [[1, 2], [1, 7], [2, 17], [3, 5], [3, 18], [4, 6], [4, 26], [5, 8], [5, 28], [6, 9], [6, 27], [7, 16], [7, 19], [8, 10], [8, 20], [9, 11], [9, 21], [10, 12], [10, 22], [11, 13], [11, 23], [12, 14], [12, 24], [13, 17], [13, 27], [14, 28], [14, 29], [15, 16], [15, 17], [15, 25], [26, 31], [29, 32], [30, 31], [30, 32]]},
    },
  },
  g6pc: {source: "https://iubmb.qmul.ac.uk/enzyme/EC3/1/3/9.html",
    terms: {"g6p": -1, "glc": 1, "h2o": -1, "pi": 1},
    before: {
      "g6p": {"atoms": [null, null, null, null, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], "changes": {"3": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [5, 7], [7, 8], [7, 9], [9, 10], [9, 11], [11, 12], [3, 11]]},
    },
    after: {
      "glc": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [5, 7], [7, 8], [7, 9], [9, 10], [9, 11], [11, 12], [3, 11]]},
    },
  },
  khk: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/1/3.html",
    terms: {"adp": 1, "atp": -1, "f1p": 1, "fructose": -1, "h": 1},
    before: {
      "fructose": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [5, 7], [7, 8], [5, 9], [9, 10], [9, 11], [11, 12], [3, 11]]},
    },
    after: {
      "f1p": {"atoms": [null, null, null, null, 8, 7, 5, 6, 4, 3, 2, 1, 11, 12, 9, 10], "changes": {"3": "formed"}, "bonds": [[7, 8], [5, 7], [5, 6], [4, 5], [3, 4], [2, 3], [1, 2], [3, 11], [11, 12], [9, 11], [9, 10], [5, 9]]},
    },
  },
  aldoB: {source: "https://reactome.org/content/detail/R-HSA-70342",
    terms: {"dhap": 1, "f1p": -1, "glyceraldehyde": 1},
    before: {
      "f1p": {"atoms": [null, 1, null, null, 2, 3, 4, null, 13, 10, 11, 12, 8, 9, 6, 7], "changes": {"6": "broken", "7": "broken", "12": "order", "13": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [10, 13], [10, 11], [11, 12], [8, 10], [6, 7], [4, 6]]},
    },
    after: {
      "dhap": {"atoms": [null, 4, 6, 7, 3, 2, 1, null, null, null], "changes": {"0": "formed"}, "bonds": [[4, 6], [6, 7], [3, 4], [2, 3], [1, 2]]},
      "glyceraldehyde": {"atoms": [8, 9, 10, 13, 11, 12], "changes": {"0": "order"}, "bonds": [[8, 10], [10, 13], [10, 11], [11, 12]]},
    },
  },
  triokinase: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/1/28.html",
    terms: {"adp": 1, "atp": -1, "gap": 1, "glyceraldehyde": -1, "h": 1},
    before: {
      "glyceraldehyde": {"atoms": [1, 2, 3, 4, 5, 6], "changes": {}, "bonds": [[1, 2], [1, 3], [3, 4], [3, 5], [5, 6]]},
    },
    after: {
      "gap": {"atoms": [1, 2, 3, 4, 5, 6, null, null, null, null], "changes": {"5": "formed"}, "bonds": [[1, 2], [1, 3], [3, 4], [3, 5], [5, 6]]},
    },
  },
  pfk2Hep: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/1/105.html",
    terms: {"adp": 1, "atp": -1, "f26bp": 1, "f6p": -1, "h": 1},
    before: {
      "f6p": {"atoms": [null, 1, null, null, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [6, 8], [8, 9], [6, 10], [10, 11], [10, 12], [12, 13], [4, 12]]},
    },
    after: {
      "f26bp": {"atoms": [null, 1, null, null, 2, 3, 4, 5, 6, 8, 9, 7, null, null, null, null, 10, 11, 12, 13], "changes": {"11": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 8], [8, 9], [6, 7], [6, 10], [10, 11], [10, 12], [12, 13], [4, 12]]},
    },
  },
  fbp2Hep: {source: "https://iubmb.qmul.ac.uk/enzyme/EC3/1/3/46.html",
    terms: {"f26bp": -1, "f6p": 1, "h2o": -1, "pi": 1},
    before: {
      "f26bp": {"atoms": [null, 1, null, null, 2, 3, 4, 5, 6, 8, 9, 7, null, null, null, null, 10, 11, 12, 13], "changes": {"11": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 8], [8, 9], [6, 7], [6, 10], [10, 11], [10, 12], [12, 13], [4, 12]]},
    },
    after: {
      "f6p": {"atoms": [null, 1, null, null, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [6, 8], [8, 9], [6, 10], [10, 11], [10, 12], [12, 13], [4, 12]]},
    },
  },
  alt: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/6/1/2.html",
    terms: {"akg": 1, "ala": 1, "glu": -1, "pyr": -1},
    before: {
      "glu": {"atoms": [1, 5, 4, 3, 2, null, null, 6, null, null], "changes": {"0": "broken"}, "bonds": [[4, 5], [3, 4], [2, 3], [5, 6]]},
      "pyr": {"atoms": [7, 8, null, 9, null, null], "changes": {"1": "broken"}, "bonds": [[7, 8], [8, 9]]},
    },
    after: {
      "akg": {"atoms": [null, 2, null, 3, 4, 5, null, 6, null, null], "changes": {"5": "formed"}, "bonds": [[2, 3], [3, 4], [4, 5], [5, 6]]},
      "ala": {"atoms": [7, 8, 1, 9, null, null], "changes": {"1": "formed"}, "bonds": [[7, 8], [8, 9]]},
    },
  },
  pckc: {source: "https://iubmb.qmul.ac.uk/enzyme/EC4/1/1/32.html",
    terms: {"co2": 1, "gdp": 1, "gtp": -1, "oaa": -1, "pep": 1},
    before: {
      "oaa": {"atoms": [null, null, null, 1, 2, 3, 4, null, null], "changes": {"3": "order", "4": "order", "2": "broken"}, "bonds": [[2, 4]]},
    },
    after: {
      "pep": {"atoms": [1, 2, 3, null, null, null, null, 4, null, null], "changes": {"0": "order", "1": "order", "2": "formed"}, "bonds": [[2, 4]]},
    },
  },
  pckm: {source: "https://iubmb.qmul.ac.uk/enzyme/EC4/1/1/32.html",
    terms: {"co2": 1, "gdp": 1, "gtp": -1, "oaa": -1, "pep": 1},
    before: {
      "oaa": {"atoms": [null, null, null, 1, 2, 3, 4, null, null], "changes": {"3": "order", "4": "order", "2": "broken"}, "bonds": [[2, 4]]},
    },
    after: {
      "pep": {"atoms": [1, 2, 3, null, null, null, null, 4, null, null], "changes": {"0": "order", "1": "order", "2": "formed"}, "bonds": [[2, 4]]},
    },
  },
  mdhc: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/1/1/37.html",
    terms: {"h": 1, "mal": -1, "nad": -1, "nadh": 1, "oaa": 1},
    before: {
      "mal": {"atoms": [null, 1, null, 2, 3, 4, 5, null, null], "changes": {"4": "order"}, "bonds": [[1, 2], [2, 3], [3, 5]]},
    },
    after: {
      "oaa": {"atoms": [null, 1, null, 2, 3, 4, 5, null, null], "changes": {"4": "order"}, "bonds": [[1, 2], [2, 3], [3, 5]]},
    },
  },
  gpdM: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/1/5/3.html",
    terms: {"dhap": 1, "glycerol3p": -1, "q": -1, "qh2": 1},
    before: {
      "glycerol3p": {"atoms": [null, 1, null, null, 2, 3, 4, 5, 6, 7], "changes": {"6": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 6], [6, 7]]},
    },
    after: {
      "dhap": {"atoms": [5, 4, 6, 7, 3, 2, 1, null, null, null], "changes": {"0": "order"}, "bonds": [[4, 6], [6, 7], [3, 4], [2, 3], [1, 2]]},
    },
  },
  pdh: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/2/1/104.html",
    terms: {"accoa": 1, "co2": 1, "coa": -1, "nad": -1, "nadh": 1, "pyr": -1},
    before: {
      "pyr": {"atoms": [1, 2, 3, null, null, null], "changes": {"2": "broken"}, "bonds": [[1, 2], [2, 3]]},
    },
    after: {
      "accoa": {"atoms": [1, 2, 3, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"2": "formed"}, "bonds": [[1, 2], [2, 3]]},
    },
  },
  ogdh: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/2/1/105.html",
    terms: {"akg": -1, "co2": 1, "coa": -1, "nad": -1, "nadh": 1, "succoa": 1},
    before: {
      "akg": {"atoms": [null, 1, null, 2, 3, 4, 5, null, null, null], "changes": {"6": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5]]},
    },
    after: {
      "succoa": {"atoms": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 4, 5, 3, 2, 1, null, null], "changes": {"47": "formed"}, "bonds": [[4, 5], [3, 4], [2, 3], [1, 2]]},
    },
  },
  sdh: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/3/5/1.html",
    bondOnly: true,
    terms: {"fum": 1, "q": -1, "qh2": 1, "suc": -1},
    before: {
      "suc": {"atoms": [null, null, null, null, null, null, null, null], "changes": {"3": "order"}, "bonds": []},
    },
    after: {
      "fum": {"atoms": [null, null, null, null, null, null, null, null], "changes": {"3": "order"}, "bonds": []},
    },
  },
  g6pd: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/1/1/49.html",
    terms: {"g6p": -1, "h": 1, "nadp": -1, "nadph": 1, "pgl": 1},
    before: {
      "g6p": {"atoms": [null, 1, null, null, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], "changes": {"8": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 8], [8, 9], [8, 10], [10, 11], [10, 12], [12, 13], [4, 12]]},
    },
    after: {
      "pgl": {"atoms": [7, 6, 5, 4, 3, 2, 1, null, null, null, 12, 13, 10, 11, 8, 9], "changes": {"0": "order"}, "bonds": [[5, 6], [4, 5], [3, 4], [2, 3], [1, 2], [4, 12], [12, 13], [10, 12], [10, 11], [8, 10], [8, 9], [6, 8]]},
    },
  },
  prs: {source: 1948,
    terms: {"amp": 1, "atp": -1, "h": 1, "prpp": 1, "r5p": -1},
    before: {
      "atp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, null, 31, null, null, 27, 29, null, null, null, 6, 16, 7, 17], "changes": {"18": "broken"}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [27, 31], [27, 29], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
      "r5p": {"atoms": [null, 45, null, null, 43, 32, 33, 44, 36, 39, 35, 38, 34, 37], "changes": {}, "bonds": [[43, 45], [32, 43], [32, 33], [33, 44], [36, 44], [36, 39], [35, 36], [35, 38], [34, 35], [34, 37], [33, 34]]},
    },
    after: {
      "amp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, null, 6, 16, 7, 17], "changes": {}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
      "prpp": {"atoms": [null, 45, null, null, 43, 32, 33, 44, 36, 39, 31, null, null, 27, 29, null, null, null, 35, 38, 34, 37], "changes": {"9": "formed"}, "bonds": [[43, 45], [32, 43], [32, 33], [33, 44], [36, 44], [36, 39], [27, 31], [27, 29], [35, 36], [35, 38], [34, 35], [34, 37], [33, 34]]},
    },
  },
  tkt1: {source: 1436,
    terms: {"gap": 1, "r5p": -1, "s7p": 1, "x5p": -1},
    before: {
      "r5p": {"atoms": [null, 29, null, null, 28, 13, 15, 21, 16, 22, 18, 24, 17, 23], "changes": {"7": "broken"}, "bonds": [[28, 29], [13, 28], [13, 15], [15, 21], [16, 22], [16, 18], [18, 24], [17, 18], [17, 23], [15, 17]]},
      "x5p": {"atoms": [20, 14, 12, 19, 1, 4, 3, 5, 2, 9, 10, null, null, null], "changes": {"3": "broken", "4": "order"}, "bonds": [[14, 20], [12, 14], [12, 19], [1, 3], [3, 5], [2, 3], [2, 9], [9, 10]]},
    },
    after: {
      "gap": {"atoms": [1, 4, 3, 5, 2, 9, 10, null, null, null], "changes": {"0": "order"}, "bonds": [[1, 3], [3, 5], [2, 3], [2, 9], [9, 10]]},
      "s7p": {"atoms": [20, 14, 12, 19, 16, 22, 18, 24, 17, 23, 15, 21, 13, 28, 29, null, null, null], "changes": {"3": "formed"}, "bonds": [[14, 20], [12, 14], [12, 19], [16, 22], [16, 18], [18, 24], [17, 18], [17, 23], [15, 17], [15, 21], [13, 15], [13, 28], [28, 29]]},
    },
  },
  gart: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/1/2/2.html",
    terms: {"fgar": 1, "fthf": -1, "gar": -1, "thf": 1},
    before: {
      "fthf": {"atoms": [null, null, null, null, 1, 2, 4, 3, 43, 5, 7, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 19, 20, 21, 22, 17, 42, null, null, 23, 24, 25, 26], "changes": {"13": "broken"}, "bonds": [[1, 2], [1, 8], [2, 9], [4, 7], [4, 18], [3, 7], [3, 17], [42, 43], [5, 12], [7, 19], [6, 17], [8, 14], [8, 20], [10, 11], [10, 13], [10, 19], [11, 18], [11, 21], [12, 20], [12, 23], [13, 22], [13, 24], [14, 25], [14, 26], [15, 16], [15, 21], [15, 22]]},
      "gar": {"atoms": [27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, null, null, null, 38, 39, 40, 41], "changes": {}, "bonds": [[27, 28], [28, 29], [29, 30], [29, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [34, 38], [38, 39], [38, 40], [40, 41], [32, 40]]},
    },
    after: {
      "thf": {"atoms": [null, null, null, null, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, null, null, 23, 24, 25, 26], "changes": {}, "bonds": [[1, 2], [1, 8], [2, 9], [3, 7], [3, 17], [4, 7], [4, 18], [5, 12], [6, 17], [7, 19], [8, 14], [8, 20], [10, 11], [10, 13], [10, 19], [11, 18], [11, 21], [12, 20], [12, 23], [13, 22], [13, 24], [14, 25], [14, 26], [15, 16], [15, 21], [15, 22]]},
      "fgar": {"atoms": [42, 43, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, null, null, null, 38, 39, 40, 41], "changes": {"1": "formed"}, "bonds": [[42, 43], [27, 28], [28, 29], [29, 30], [29, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [34, 38], [38, 39], [38, 40], [40, 41], [32, 40]]},
    },
  },
  fgams: {source: "https://iubmb.qmul.ac.uk/enzyme/EC6/3/5/3.html",
    terms: {"adp": 1, "atp": -1, "fgam": 1, "fgar": -1, "gln": -1, "glu": 1, "h": 1, "h2o": -1, "pi": 1},
    before: {
      "gln": {"atoms": [1, 6, null, 5, 4, 3, 2, 7, null, null], "changes": {"0": "broken"}, "bonds": [[5, 6], [4, 5], [3, 4], [2, 3], [3, 7]]},
      "fgar": {"atoms": [8, 9, 10, 11, 12, null, 13, 14, 15, 16, 17, 18, 19, null, null, null, 20, 21, 22, 23], "changes": {}, "bonds": [[8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 19], [16, 20], [20, 21], [20, 22], [22, 23], [14, 22]]},
    },
    after: {
      "glu": {"atoms": [2, 3, 4, 5, 6, null, null, 7, null, null], "changes": {}, "bonds": [[2, 3], [3, 4], [4, 5], [5, 6], [3, 7]]},
      "fgam": {"atoms": [1, 12, 11, 10, 9, 8, 13, 14, 15, 16, 17, 18, 19, null, null, null, 20, 21, 22, 23], "changes": {"0": "formed"}, "bonds": [[11, 12], [10, 11], [9, 10], [8, 9], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 19], [16, 20], [20, 21], [20, 22], [22, 23], [14, 22]]},
    },
  },
  airs: {source: "https://iubmb.qmul.ac.uk/enzyme/EC6/3/3/1.html",
    terms: {"adp": 1, "air": 1, "atp": -1, "fgam": -1, "h": 2, "pi": 1},
    before: {
      "fgam": {"atoms": [1, 2, 3, 4, 5, null, 6, 7, 8, 9, 10, 11, 12, null, null, null, 13, 14, 15, 16], "changes": {"4": "broken", "3": "order", "1": "order", "0": "order"}, "bonds": [[3, 4], [2, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [13, 15], [15, 16], [7, 15]]},
    },
    after: {
      "air": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, null, null, null, 13, 14, 15, 16], "changes": {"3": "order", "1": "order", "0": "order", "4": "formed"}, "bonds": [[3, 4], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [13, 15], [15, 16], [2, 6], [7, 15]]},
    },
  },
  saicars: {source: 84,
    terms: {"adp": 1, "asp": -1, "atp": -1, "cair": -1, "h": 1, "pi": 1, "saicar": 1},
    before: {
      "asp": {"atoms": [5, 2, 1, 3, null, null, 4, null, null], "changes": {}, "bonds": [[2, 5], [1, 2], [1, 3], [2, 4]]},
      "atp": {"atoms": [42, 39, 43, 33, 44, 40, 36, 45, 34, 46, 41, 57, 35, 32, 56, 61, null, null, 59, 62, null, null, null, 60, null, null, null, 37, 47, 38, 48], "changes": {"22": "broken"}, "bonds": [[39, 42], [39, 43], [33, 43], [33, 44], [40, 44], [36, 40], [36, 45], [34, 45], [34, 46], [41, 46], [41, 57], [35, 57], [32, 35], [32, 56], [56, 61], [59, 61], [59, 62], [35, 37], [37, 47], [37, 38], [38, 48], [36, 39], [38, 41], [40, 46]]},
      "cair": {"atoms": [19, 16, 13, 18, null, null, 20, 11, 21, 17, 30, 12, 10, 29, 31, null, null, null, 14, 22, 15, 23], "changes": {}, "bonds": [[16, 19], [13, 16], [13, 18], [13, 20], [11, 20], [11, 21], [17, 21], [17, 30], [12, 30], [10, 12], [10, 29], [29, 31], [12, 14], [14, 22], [14, 15], [15, 23], [16, 21], [15, 17]]},
    },
    after: {
      "adp": {"atoms": [42, 39, 43, 33, 44, 40, 36, 45, 34, 46, 41, 57, 35, 32, 56, 61, null, null, 59, 62, null, null, null, 37, 47, 38, 48], "changes": {}, "bonds": [[39, 42], [39, 43], [33, 43], [33, 44], [40, 44], [36, 40], [36, 45], [34, 45], [34, 46], [41, 46], [41, 57], [35, 57], [32, 35], [32, 56], [56, 61], [59, 61], [59, 62], [35, 37], [37, 47], [37, 38], [38, 48], [36, 39], [38, 41], [40, 46]]},
      "pi": {"atoms": [null, 60, null, null, null], "changes": {}, "bonds": []},
      "saicar": {"atoms": [12, 10, 29, 31, null, null, null, 30, 17, 21, 11, 20, 13, 18, null, 5, 2, 1, 3, null, null, 4, null, null, 16, 19, 15, 23, 14, 22], "changes": {"14": "formed"}, "bonds": [[10, 12], [10, 29], [29, 31], [12, 30], [17, 30], [17, 21], [11, 21], [11, 20], [13, 20], [13, 18], [2, 5], [1, 2], [1, 3], [2, 4], [13, 16], [16, 19], [15, 17], [15, 23], [14, 15], [14, 22], [12, 14], [16, 21]]},
    },
  },
  adsl1: {source: 92,
    terms: {"aicar": 1, "fum": 1, "saicar": -1},
    before: {
      "saicar": {"atoms": [5, 2, 28, 30, null, null, null, 29, 12, 17, 3, 15, 7, 11, 22, 16, null, null, null, null, null, null, null, null, 10, 14, 9, 21, 8, 20], "changes": {"15": "broken"}, "bonds": [[2, 5], [2, 28], [28, 30], [5, 29], [12, 29], [12, 17], [3, 17], [3, 15], [7, 15], [7, 11], [7, 10], [10, 14], [9, 12], [9, 21], [8, 9], [8, 20], [5, 8], [10, 17]]},
    },
    after: {
      "aicar": {"atoms": [5, 2, 28, 30, null, null, null, 29, 12, 17, 3, 15, 7, 11, 16, 22, 10, 14, 9, 21, 8, 20], "changes": {}, "bonds": [[2, 5], [2, 28], [28, 30], [5, 29], [12, 29], [12, 17], [3, 17], [3, 15], [7, 15], [7, 11], [7, 10], [10, 14], [9, 12], [9, 21], [8, 9], [8, 20], [5, 8], [10, 17]]},
      "fum": {"atoms": [null, null, null, null, null, null, null, null], "changes": {}, "bonds": []},
    },
  },
  atic1: {source: 14864,
    terms: {"aicar": -1, "faicar": 1, "fthf": -1, "thf": 1},
    before: {
      "aicar": {"atoms": [37, 35, 54, 56, null, null, null, 55, 43, 47, 36, 46, 38, 42, 45, 50, 41, 44, 40, 49, 39, 48], "changes": {}, "bonds": [[35, 37], [35, 54], [54, 56], [37, 55], [43, 55], [43, 47], [36, 47], [36, 46], [38, 46], [38, 42], [38, 41], [41, 44], [40, 43], [40, 49], [39, 40], [39, 48], [37, 39], [41, 47]]},
      "fthf": {"atoms": [null, null, null, null, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, null, null, 31, 32, null, null], "changes": {"13": "broken"}, "bonds": [[5, 6], [5, 13], [6, 14], [7, 11], [7, 22], [8, 11], [8, 27], [9, 28], [10, 17], [11, 23], [12, 27], [13, 19], [13, 24], [15, 16], [15, 18], [15, 23], [16, 22], [16, 25], [17, 24], [17, 31], [18, 26], [18, 32], [20, 21], [20, 25], [20, 26]]},
    },
    after: {
      "faicar": {"atoms": [9, 28, 44, 41, 38, 42, 45, 50, 46, 36, 47, 43, 55, 37, 35, 54, 56, null, null, null, 39, 48, 40, 49], "changes": {"1": "formed"}, "bonds": [[9, 28], [41, 44], [38, 41], [38, 42], [38, 46], [36, 46], [36, 47], [43, 47], [43, 55], [37, 55], [35, 37], [35, 54], [54, 56], [37, 39], [39, 48], [39, 40], [40, 49], [41, 47], [40, 43]]},
      "thf": {"atoms": [null, null, null, null, 5, 6, 8, 7, 10, 12, 11, 13, 14, 15, 16, 17, 18, 19, 20, 21, 27, 22, 23, 24, 25, 26, null, null, 31, 32, null, null], "changes": {}, "bonds": [[5, 6], [5, 13], [6, 14], [8, 11], [8, 27], [7, 11], [7, 22], [10, 17], [12, 27], [11, 23], [13, 19], [13, 24], [15, 16], [15, 18], [15, 23], [16, 22], [16, 25], [17, 24], [17, 31], [18, 26], [18, 32], [20, 21], [20, 25], [20, 26]]},
    },
  },
  atic2: {source: 249,
    terms: {"faicar": -1, "h2o": 1, "imp": 1},
    before: {
      "faicar": {"atoms": [2, 24, 11, 8, 5, 9, 12, 17, 13, 3, 14, 10, 22, 4, 1, 21, 23, null, null, null, 6, 15, 7, 16], "changes": {"0": "broken", "1": "order", "2": "order", "4": "order", "5": "order"}, "bonds": [[5, 8], [5, 13], [3, 13], [3, 14], [10, 14], [10, 22], [4, 22], [1, 4], [1, 21], [21, 23], [4, 6], [6, 15], [6, 7], [7, 16], [8, 14], [7, 10]]},
    },
    after: {
      "h2o": {"atoms": [24], "changes": {}, "bonds": []},
      "imp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, null, null, null, 21, 22, 23], "changes": {"2": "order", "3": "formed", "9": "order", "15": "order", "17": "order"}, "bonds": [[1, 4], [1, 21], [3, 13], [3, 14], [4, 6], [4, 22], [5, 8], [5, 13], [6, 7], [6, 15], [7, 10], [7, 16], [8, 14], [10, 14], [10, 22], [21, 23]]},
    },
  },
  adss: {source: 111,
    terms: {"adenylosuc": 1, "asp": -1, "gdp": 1, "gtp": -1, "h": 2, "imp": -1, "pi": 1},
    before: {
      "asp": {"atoms": [5, 2, 1, 3, null, null, 4, null, null], "changes": {}, "bonds": [[2, 5], [1, 2], [1, 3], [2, 4]]},
      "gtp": {"atoms": [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, null, null, null, null, null, null, null, 35, 36, null, 38, 39, 40, 41], "changes": {"30": "broken"}, "bonds": [[10, 12], [10, 35], [11, 21], [11, 24], [12, 14], [12, 36], [13, 16], [13, 17], [13, 21], [14, 15], [14, 25], [15, 18], [15, 26], [16, 22], [16, 24], [17, 23], [17, 27], [18, 24], [18, 36], [19, 20], [19, 22], [19, 23], [35, 40], [38, 40], [38, 41]]},
      "imp": {"atoms": [42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, null, null, null, null, 62, 63, 64], "changes": {"18": "broken"}, "bonds": [[42, 45], [42, 62], [43, 52], [43, 53], [44, 54], [44, 55], [45, 47], [45, 63], [46, 49], [46, 50], [46, 54], [47, 48], [47, 56], [48, 51], [48, 57], [49, 52], [49, 55], [50, 53], [51, 55], [51, 63], [62, 64]]},
    },
    after: {
      "adenylosuc": {"atoms": [null, 3, null, 1, 2, 5, 50, 53, 43, 52, 49, 46, 54, 44, 55, 51, 63, 45, 42, 62, 64, null, null, null, 47, 56, 48, 57, 4, null, null], "changes": {"5": "formed"}, "bonds": [[1, 3], [1, 2], [2, 5], [50, 53], [43, 53], [43, 52], [49, 52], [46, 49], [46, 54], [44, 54], [44, 55], [51, 55], [51, 63], [45, 63], [42, 45], [42, 62], [62, 64], [45, 47], [47, 56], [47, 48], [48, 57], [2, 4], [46, 50], [48, 51], [49, 55]]},
      "gdp": {"atoms": [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, null, null, null, null, null, 35, 36, 38, 41, 40], "changes": {}, "bonds": [[10, 12], [10, 35], [11, 21], [11, 24], [12, 14], [12, 36], [13, 16], [13, 17], [13, 21], [14, 15], [14, 25], [15, 18], [15, 26], [16, 22], [16, 24], [17, 23], [17, 27], [18, 24], [18, 36], [19, 20], [19, 22], [19, 23], [35, 40], [38, 41], [38, 40]]},
      "pi": {"atoms": [null, 39, null, null, null], "changes": {}, "bonds": []},
    },
  },
  adsl2: {source: "https://iubmb.qmul.ac.uk/enzyme/EC4/3/2/2.html",
    terms: {"adenylosuc": -1, "amp": 1, "fum": 1},
    before: {
      "adenylosuc": {"atoms": [null, null, null, null, null, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, null, null, null, 17, 18, 19, 20, null, null, null], "changes": {"4": "broken", "3": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [13, 17], [17, 18], [17, 19], [19, 20], [2, 7], [11, 19], [6, 10]]},
    },
    after: {
      "amp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, null, null, null, 17, 18, 19, 20], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [13, 17], [17, 18], [17, 19], [19, 20], [2, 7], [11, 19], [6, 10]]},
    },
  },
  impdh: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "IMPD",
    terms: {"h": 1, "h2o": -1, "imp": -1, "nad": -1, "nadh": 1, "xmp": 1},
    before: {
      "h2o": {"atoms": [1], "changes": {}, "bonds": []},
      "imp": {"atoms": [7, 21, 16, 6, 18, 13, 3, 19, 23, 4, 20, 22, 17, 15, 14, 2, 24, null, null, null, 8, 5, 9], "changes": {}, "bonds": [[6, 7], [7, 8], [20, 21], [21, 22], [16, 17], [15, 16], [6, 13], [5, 6], [18, 19], [18, 23], [17, 18], [3, 13], [13, 14], [3, 4], [2, 3], [19, 20], [15, 19], [22, 23], [23, 24], [4, 15], [4, 5], [8, 9]]},
      "nad": {"atoms": [52, 50, 51, 46, 47, 48, 49, 44, 43, 42, 41, 40, 39, 36, null, null, 35, 32, null, null, 31, 30, 29, 28, 27, 59, 60, 61, 62, 63, 68, 64, 65, 66, 67, 26, 25, 57, 58, 55, 56, 53, 54, 45], "changes": {"3": "order", "4": "order", "5": "order", "6": "order", "42": "order", "43": "order"}, "bonds": [[50, 52], [50, 51], [46, 50], [43, 44], [42, 43], [41, 42], [40, 41], [39, 40], [36, 39], [35, 36], [32, 35], [31, 32], [30, 31], [29, 30], [28, 29], [27, 28], [27, 59], [59, 60], [60, 61], [61, 62], [62, 63], [63, 68], [63, 64], [64, 65], [65, 66], [66, 67], [26, 27], [25, 26], [26, 57], [57, 58], [41, 55], [55, 56], [53, 55], [53, 54], [43, 53], [29, 57], [59, 67], [62, 67]]},
    },
    after: {
      "nadh": {"atoms": [52, 50, 51, 46, 45, 44, 43, 42, 41, 40, 39, 36, null, null, 35, 32, null, null, 31, 30, 29, 28, 27, 59, 60, 61, 62, 63, 68, 64, 65, 66, 67, 26, 25, 57, 58, 55, 56, 53, 54, 49, 48, 47], "changes": {"3": "order", "4": "order", "40": "order", "41": "order", "42": "order", "43": "order"}, "bonds": [[50, 52], [50, 51], [46, 50], [43, 44], [42, 43], [41, 42], [40, 41], [39, 40], [36, 39], [35, 36], [32, 35], [31, 32], [30, 31], [29, 30], [28, 29], [27, 28], [27, 59], [59, 60], [60, 61], [61, 62], [62, 63], [63, 68], [63, 64], [64, 65], [65, 66], [66, 67], [26, 27], [25, 26], [26, 57], [57, 58], [41, 55], [55, 56], [53, 55], [53, 54], [43, 53], [29, 57], [59, 67], [62, 67]]},
      "xmp": {"atoms": [7, 16, 6, 18, 13, 3, 19, 23, 4, 21, 17, 20, 22, 15, 14, 2, 24, 1, null, null, null, 8, 5, 9], "changes": {"21": "formed"}, "bonds": [[6, 7], [7, 8], [16, 17], [15, 16], [6, 13], [5, 6], [18, 19], [18, 23], [17, 18], [3, 13], [13, 14], [3, 4], [2, 3], [19, 20], [15, 19], [22, 23], [23, 24], [4, 15], [4, 5], [20, 21], [21, 22], [8, 9]]},
    },
  },
  gmps: {source: 124,
    terms: {"amp": 1, "atp": -1, "gln": -1, "glu": 1, "gmp": 1, "h": 2, "h2o": -1, "ppi": 1, "xmp": -1},
    before: {
      "atp": {"atoms": [45, 42, 46, 36, 47, 43, 39, 48, 37, 49, 44, 60, 38, 35, 59, 64, null, null, null, null, null, null, 61, null, null, null, null, 40, 50, 41, 51], "changes": {"18": "broken"}, "bonds": [[42, 45], [42, 46], [36, 46], [36, 47], [43, 47], [39, 43], [39, 48], [37, 48], [37, 49], [44, 49], [44, 60], [38, 60], [35, 38], [35, 59], [59, 64], [38, 40], [40, 50], [40, 41], [41, 51], [39, 42], [41, 44], [43, 49]]},
      "gln": {"atoms": [7, 4, null, 2, 1, 3, 6, 5, null, null], "changes": {"0": "broken"}, "bonds": [[2, 4], [1, 2], [1, 3], [3, 6], [3, 5]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
      "xmp": {"atoms": [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, null, null, null, null, 32, 33, 34], "changes": {"21": "broken"}, "bonds": [[11, 13], [11, 32], [12, 21], [12, 24], [13, 15], [13, 33], [14, 17], [14, 18], [14, 21], [15, 16], [15, 25], [16, 19], [16, 26], [17, 22], [17, 24], [18, 23], [18, 27], [19, 24], [19, 33], [20, 22], [20, 23], [32, 34]]},
    },
    after: {
      "amp": {"atoms": [45, 42, 46, 36, 47, 43, 39, 48, 37, 49, 44, 60, 38, 35, 59, 64, null, null, null, 40, 50, 41, 51], "changes": {}, "bonds": [[42, 45], [42, 46], [36, 46], [36, 47], [43, 47], [39, 43], [39, 48], [37, 48], [37, 49], [44, 49], [44, 60], [38, 60], [35, 38], [35, 59], [59, 64], [38, 40], [40, 50], [40, 41], [41, 51], [39, 42], [41, 44], [43, 49]]},
      "glu": {"atoms": [6, 3, 1, 2, 4, null, null, 5, null, null], "changes": {}, "bonds": [[3, 6], [1, 3], [1, 2], [2, 4], [3, 5]]},
      "gmp": {"atoms": [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 7, 21, 22, 23, 24, 25, 26, 27, null, null, null, 32, 33, 34], "changes": {"19": "formed"}, "bonds": [[11, 13], [11, 32], [12, 21], [12, 24], [13, 15], [13, 33], [14, 17], [14, 18], [14, 21], [15, 16], [15, 25], [16, 19], [16, 26], [17, 22], [17, 24], [18, 23], [18, 27], [19, 24], [19, 33], [20, 22], [20, 23], [32, 34]]},
      "ppi": {"atoms": [null, null, null, null, 61, null, null, null, null], "changes": {}, "bonds": []},
    },
  },
  gmk: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/4/8.html",
    terms: {"adp": 1, "atp": -1, "gdp": 1, "gmp": -1},
    before: {
      "gmp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, null, null, 19, 20, 21], "changes": {}, "bonds": [[1, 3], [1, 19], [2, 12], [2, 15], [3, 5], [3, 20], [4, 7], [4, 8], [4, 12], [5, 6], [5, 16], [6, 9], [6, 17], [7, 13], [7, 15], [8, 14], [8, 18], [9, 15], [9, 20], [10, 11], [10, 13], [10, 14], [19, 21]]},
    },
    after: {
      "gdp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, null, null, null, null, 19, 20, null, null, 21], "changes": {"28": "formed"}, "bonds": [[1, 3], [1, 19], [2, 12], [2, 15], [3, 5], [3, 20], [4, 7], [4, 8], [4, 12], [5, 6], [5, 16], [6, 9], [6, 17], [7, 13], [7, 15], [8, 14], [8, 18], [9, 15], [9, 20], [10, 11], [10, 13], [10, 14], [19, 21]]},
    },
  },
  ndkGTP: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/4/6.html",
    terms: {"adp": 1, "atp": -1, "gdp": -1, "gtp": 1},
    before: {
      "gdp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, null, null, null, null, 19, 20, 21, 22, 23], "changes": {}, "bonds": [[1, 3], [1, 19], [2, 12], [2, 15], [3, 5], [3, 20], [4, 7], [4, 8], [4, 12], [5, 6], [5, 16], [6, 9], [6, 17], [7, 13], [7, 15], [8, 14], [8, 18], [9, 15], [9, 20], [10, 11], [10, 13], [10, 14], [19, 23], [21, 22], [21, 23]]},
    },
    after: {
      "gtp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, null, null, null, null, null, null, 19, 20, null, 21, null, 23, 22], "changes": {"30": "formed"}, "bonds": [[1, 3], [1, 19], [2, 12], [2, 15], [3, 5], [3, 20], [4, 7], [4, 8], [4, 12], [5, 6], [5, 16], [6, 9], [6, 17], [7, 13], [7, 15], [8, 14], [8, 18], [9, 15], [9, 20], [10, 11], [10, 13], [10, 14], [19, 23], [21, 23], [21, 22]]},
    },
  },
  adk: {source: 1944,
    explicit: true,
    terms: {"adp": 2, "amp": -1, "atp": -1},
    before: {
      "atp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 29, null, null, null, 6, 16, 7, 17], "changes": {"22": "broken"}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
      "amp": {"atoms": [42, 39, 43, 33, 44, 40, 36, 45, 34, 46, 41, 53, 35, 32, 52, 54, null, null, null, 37, 47, 38, 48], "changes": {}, "bonds": [[39, 42], [39, 43], [33, 43], [33, 44], [40, 44], [36, 40], [36, 45], [34, 45], [34, 46], [41, 46], [41, 53], [35, 53], [32, 35], [32, 52], [52, 54], [35, 37], [37, 47], [37, 38], [38, 48], [36, 39], [38, 41], [40, 46]]},
    },
    after: {
      "adp": {"atoms": [42, 39, 43, 33, 44, 40, 36, 45, 34, 46, 41, 53, 35, 32, 52, 54, null, null, null, 29, null, null, null, 37, 47, 38, 48], "changes": {"18": "formed"}, "bonds": [[39, 42], [39, 43], [33, 43], [33, 44], [40, 44], [36, 40], [36, 45], [34, 45], [34, 46], [41, 46], [41, 53], [35, 53], [32, 35], [32, 52], [52, 54], [35, 37], [37, 47], [37, 38], [38, 48], [36, 39], [38, 41], [40, 46]]},
      "adp#2": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 6, 16, 7, 17], "changes": {}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]], "chemical": "adp"},
    },
  },
  pnpI: {source: 7998,
    terms: {"hypox": 1, "inosine": -1, "pi": -1, "rib1p": 1},
    before: {
      "inosine": {"atoms": [20, 6, 9, 24, 15, 19, 8, 18, 10, 14, 23, 17, 7, 16, 13, 12, 22, 11, 21], "changes": {"4": "broken"}, "bonds": [[6, 20], [6, 9], [9, 24], [15, 24], [8, 19], [8, 18], [10, 18], [10, 14], [14, 17], [7, 17], [7, 16], [13, 16], [12, 15], [12, 22], [11, 12], [11, 21], [9, 11], [13, 19], [10, 13]]},
      "pi": {"atoms": [null, 5, null, null, null], "changes": {}, "bonds": []},
    },
    after: {
      "hypox": {"atoms": [8, 7, 10, 13, 14, 18, 19, 16, 17, 23], "changes": {}, "bonds": [[8, 18], [8, 19], [7, 16], [7, 17], [10, 13], [10, 14], [10, 18], [13, 19], [13, 16], [14, 17]]},
      "rib1p": {"atoms": [null, 5, null, null, null, 15, 24, 9, 6, 20, 11, 21, 12, 22], "changes": {"4": "formed"}, "bonds": [[15, 24], [9, 24], [6, 9], [6, 20], [9, 11], [11, 21], [11, 12], [12, 22], [12, 15]]},
    },
  },
  xdh1: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/17/1/4.html",
    terms: {"h": 1, "h2o": -1, "hypox": -1, "nad": -1, "nadh": 1, "xan": 1},
    before: {
      "hypox": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], "changes": {}, "bonds": [[1, 6], [1, 7], [2, 8], [2, 9], [3, 4], [3, 5], [3, 6], [4, 7], [4, 8], [5, 9], [5, 10]]},
    },
    after: {
      "xan": {"atoms": [1, 3, 4, 5, 2, 6, 7, 8, 9, 10, null], "changes": {"11": "formed"}, "bonds": [[1, 6], [1, 7], [3, 4], [3, 5], [3, 6], [4, 7], [4, 8], [5, 9], [5, 10], [2, 8], [2, 9]]},
    },
  },
  xdh2: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/17/1/4.html",
    terms: {"h": 2, "h2o": -1, "nad": -1, "nadh": 1, "urate": 1, "xan": -1},
    before: {
      "xan": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], "changes": {}, "bonds": [[1, 6], [1, 7], [2, 3], [2, 4], [2, 6], [3, 7], [3, 8], [4, 9], [4, 10], [5, 8], [5, 9], [5, 11]]},
    },
    after: {
      "urate": {"atoms": [2, 3, 4, 1, 5, 6, 7, 8, 9, 10, null, 11], "changes": {"9": "formed"}, "bonds": [[2, 3], [2, 4], [2, 6], [3, 7], [3, 8], [4, 9], [4, 10], [1, 6], [1, 7], [5, 8], [5, 9], [5, 11]]},
    },
  },
  gmp5nt: {source: "https://iubmb.qmul.ac.uk/enzyme/EC3/1/3/5.html",
    terms: {"gmp": -1, "guanosine": 1, "h2o": -1, "pi": 1},
    before: {
      "gmp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 18, 19, null, null, null, 16, 20, null], "changes": {"25": "broken"}, "bonds": [[1, 3], [1, 16], [2, 12], [2, 15], [3, 5], [3, 20], [4, 7], [4, 8], [4, 12], [5, 6], [5, 17], [6, 9], [6, 18], [7, 13], [7, 15], [8, 14], [8, 19], [9, 15], [9, 20], [10, 11], [10, 13], [10, 14]]},
    },
    after: {
      "guanosine": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], "changes": {}, "bonds": [[1, 3], [1, 16], [2, 12], [2, 15], [3, 5], [3, 20], [4, 7], [4, 8], [4, 12], [5, 6], [5, 17], [6, 9], [6, 18], [7, 13], [7, 15], [8, 14], [8, 19], [9, 15], [9, 20], [10, 11], [10, 13], [10, 14]]},
    },
  },
  pnpG: {source: 6922,
    terms: {"guanine": 1, "guanosine": -1, "pi": -1, "rib1p": 1},
    before: {
      "guanosine": {"atoms": [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], "changes": {"17": "broken"}, "bonds": [[6, 8], [6, 21], [7, 17], [7, 20], [8, 10], [8, 25], [9, 12], [9, 13], [9, 17], [10, 11], [10, 22], [11, 14], [11, 23], [12, 18], [12, 20], [13, 19], [13, 24], [14, 25], [15, 16], [15, 18], [15, 19]]},
      "pi": {"atoms": [null, 5, null, null, null], "changes": {}, "bonds": []},
    },
    after: {
      "guanine": {"atoms": [7, 9, 12, 13, 15, 16, 17, 20, 18, 19, 24], "changes": {}, "bonds": [[7, 17], [7, 20], [9, 12], [9, 13], [9, 17], [12, 20], [12, 18], [13, 19], [13, 24], [15, 16], [15, 18], [15, 19]]},
      "rib1p": {"atoms": [null, 5, null, null, null, 14, 25, 8, 6, 21, 10, 22, 11, 23], "changes": {"4": "formed"}, "bonds": [[14, 25], [8, 25], [6, 8], [6, 21], [8, 10], [10, 22], [10, 11], [11, 23], [11, 14]]},
    },
  },
  mutR: {source: 392,
    terms: {"r5p": 1, "rib1p": -1},
    before: {
      "rib1p": {"atoms": [null, null, null, null, 13, 5, 12, 2, 1, 6, 3, 7, 4, 8], "changes": {"5": "broken"}, "bonds": [[5, 13], [2, 12], [1, 2], [1, 6], [2, 3], [3, 7], [3, 4], [4, 8], [4, 5]]},
    },
    after: {
      "r5p": {"atoms": [null, null, null, null, 13, 5, 4, 8, 1, 6, 2, 12, 3, 7], "changes": {"7": "formed"}, "bonds": [[5, 13], [4, 5], [4, 8], [1, 6], [1, 2], [2, 12], [2, 3], [3, 7], [3, 4]]},
    },
  },
  gdase: {source: 6521,
    terms: {"ammonium": 1, "guanine": -1, "h": -1, "h2o": -1, "xan": 1},
    before: {
      "guanine": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], "changes": {"9": "broken"}, "bonds": [[1, 7], [1, 8], [2, 3], [2, 4], [2, 7], [3, 8], [3, 9], [4, 10], [4, 11], [5, 9], [5, 10]]},
      "h2o": {"atoms": [12], "changes": {}, "bonds": []},
    },
    after: {
      "ammonium": {"atoms": [6], "changes": {}, "bonds": []},
      "xan": {"atoms": [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12], "changes": {"11": "formed"}, "bonds": [[1, 7], [1, 8], [2, 3], [2, 4], [2, 7], [3, 8], [3, 9], [4, 10], [4, 11], [5, 9], [5, 10]]},
    },
  },
  hgprtG: {source: 8019,
    terms: {"gmp": 1, "guanine": -1, "ppi": 1, "prpp": -1},
    before: {
      "guanine": {"atoms": [23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33], "changes": {}, "bonds": [[23, 29], [23, 30], [24, 25], [24, 26], [24, 29], [25, 30], [25, 31], [26, 32], [26, 33], [27, 28], [27, 31], [27, 32]]},
      "prpp": {"atoms": [null, 20, null, null, 16, 1, 2, 17, 5, null, null, null, null, 19, null, null, null, null, 4, 7, 3, 6], "changes": {"8": "broken"}, "bonds": [[16, 20], [1, 16], [1, 2], [2, 17], [5, 17], [4, 5], [4, 7], [3, 4], [3, 6], [2, 3]]},
    },
    after: {
      "gmp": {"atoms": [1, 23, 2, 24, 3, 4, 25, 26, 5, 27, 28, 29, 31, 32, 30, 6, 7, 33, null, null, null, 16, 17, 20], "changes": {"17": "formed"}, "bonds": [[1, 2], [1, 16], [23, 29], [23, 30], [2, 3], [2, 17], [24, 25], [24, 26], [24, 29], [3, 4], [3, 6], [4, 5], [4, 7], [25, 31], [25, 30], [26, 32], [26, 33], [5, 17], [27, 28], [27, 31], [27, 32], [16, 20]]},
      "ppi": {"atoms": [null, null, null, null, 19, null, null, null, null], "changes": {}, "bonds": []},
    },
  },
  hgprtH: {source: 6972,
    terms: {"hypox": -1, "imp": 1, "ppi": 1, "prpp": -1},
    before: {
      "hypox": {"atoms": [3, 2, 5, 8, 9, 13, 14, 11, 12, 17], "changes": {}, "bonds": [[3, 13], [3, 14], [2, 11], [2, 12], [5, 8], [5, 9], [5, 13], [8, 14], [8, 11], [9, 12]]},
      "prpp": {"atoms": [null, 23, null, null, 21, 1, 4, 22, 10, null, null, null, null, 30, null, null, null, null, 7, 16, 6, 15], "changes": {"8": "broken"}, "bonds": [[21, 23], [1, 21], [1, 4], [4, 22], [10, 22], [7, 10], [7, 16], [6, 7], [6, 15], [4, 6]]},
    },
    after: {
      "imp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, null, null, null, 21, 22, 23], "changes": {"19": "formed"}, "bonds": [[1, 4], [1, 21], [2, 11], [2, 12], [3, 13], [3, 14], [4, 6], [4, 22], [5, 8], [5, 9], [5, 13], [6, 7], [6, 15], [7, 10], [7, 16], [8, 11], [8, 14], [9, 12], [10, 22], [21, 23]]},
      "ppi": {"atoms": [null, null, null, null, 30, null, null, null, null], "changes": {}, "bonds": []},
    },
  },
  aprt: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/4/2/7.html",
    terms: {"adenine": -1, "amp": 1, "ppi": 1, "prpp": -1},
    before: {
      "adenine": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], "changes": {}, "bonds": [[1, 7], [1, 9], [2, 8], [2, 10], [3, 4], [3, 5], [3, 7], [4, 6], [4, 8], [5, 9], [5, 10]]},
      "prpp": {"atoms": [null, 11, null, null, 12, 13, 14, 15, 16, null, null, null, null, null, null, null, null, null, 17, 18, 19, 20], "changes": {"8": "broken"}, "bonds": [[11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18], [17, 19], [19, 20], [14, 19]]},
    },
    after: {
      "amp": {"atoms": [6, 4, 8, 2, 10, 5, 3, 7, 1, 9, 16, 15, 14, 13, 12, 11, null, null, null, 19, 20, 17, 18], "changes": {"9": "formed"}, "bonds": [[4, 6], [4, 8], [2, 8], [2, 10], [5, 10], [3, 5], [3, 7], [1, 7], [1, 9], [15, 16], [14, 15], [13, 14], [12, 13], [11, 12], [14, 19], [19, 20], [17, 19], [17, 18], [3, 4], [16, 17], [5, 9]]},
    },
  },
  cad1: {source: 128,
    terms: {"adp": 2, "atp": -2, "cp": 1, "gln": -1, "glu": 1, "h": 2, "h2o": -1, "hco3": -1, "pi": 1},
    before: {
      "gln": {"atoms": [7, 4, null, 2, 1, 3, 6, 5, null, null], "changes": {"0": "broken"}, "bonds": [[2, 4], [1, 2], [1, 3], [3, 6], [3, 5]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
      "hco3": {"atoms": [null, 73, null, null], "changes": {}, "bonds": []},
    },
    after: {
      "cp": {"atoms": [7, 73, null, null, null, null, null, null], "changes": {"0": "formed", "3": "formed"}, "bonds": []},
      "glu": {"atoms": [6, 3, 1, 2, 4, null, null, 5, null, null], "changes": {}, "bonds": [[3, 6], [1, 3], [1, 2], [2, 4], [3, 5]]},
      "pi": {"atoms": [null, null, null, null, null], "changes": {}, "bonds": []},
    },
  },
  cad2: {source: 1430,
    terms: {"asp": -1, "casp": 1, "cp": -1, "h": 1, "pi": 1},
    before: {
      "asp": {"atoms": [5, 2, 1, 3, null, null, 4, null, null], "changes": {}, "bonds": [[2, 5], [1, 2], [1, 3], [2, 4]]},
      "cp": {"atoms": [11, 10, 12, null, 17, null, null, null], "changes": {"2": "broken"}, "bonds": [[10, 11], [10, 12]]},
    },
    after: {
      "casp": {"atoms": [11, 10, 12, 5, 2, 1, 3, null, null, 4, null, null], "changes": {"2": "formed"}, "bonds": [[10, 11], [10, 12], [2, 5], [1, 2], [1, 3], [2, 4]]},
      "pi": {"atoms": [null, 17, null, null, null], "changes": {}, "bonds": []},
    },
  },
  dhodh: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/3/5/2.html",
    terms: {"dhor": -1, "orotate": 1, "q": -1, "qh2": 1},
    before: {
      "dhor": {"atoms": [8, 3, 1, 2, 4, null, null, 6, 5, 9, 7], "changes": {"2": "order"}, "bonds": [[3, 8], [1, 3], [2, 4], [2, 6], [5, 6], [5, 9], [5, 7], [3, 7]]},
    },
    after: {
      "orotate": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, null, null, 9], "changes": {"0": "order"}, "bonds": [[1, 3], [2, 4], [2, 6], [3, 7], [3, 8], [5, 6], [5, 7], [5, 9]]},
    },
  },
  umps1: {source: 6921,
    terms: {"omp": 1, "orotate": -1, "ppi": 1, "prpp": -1},
    before: {
      "orotate": {"atoms": [10, 12, 14, 18, 19, 21, 20, 22, null, null, 27], "changes": {}, "bonds": [[10, 12], [10, 14], [12, 18], [12, 21], [14, 20], [14, 22], [19, 21], [19, 20]]},
      "prpp": {"atoms": [null, 33, null, null, 31, 11, 13, 32, 17, null, null, null, null, 7, null, null, null, null, 16, 24, 15, 23], "changes": {"8": "broken"}, "bonds": [[31, 33], [11, 31], [11, 13], [13, 32], [17, 32], [16, 17], [16, 24], [15, 16], [15, 23], [13, 15]]},
    },
    after: {
      "omp": {"atoms": [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, null, null, 27, null, null, null, 31, 32, 33], "changes": {"14": "formed"}, "bonds": [[10, 12], [10, 14], [11, 13], [11, 31], [12, 18], [12, 21], [13, 15], [13, 32], [14, 20], [14, 22], [15, 16], [15, 23], [16, 17], [16, 24], [17, 32], [19, 20], [19, 21], [31, 33]]},
      "ppi": {"atoms": [null, null, null, null, 7, null, null, null, null], "changes": {}, "bonds": []},
    },
  },
  umps2: {source: "https://iubmb.qmul.ac.uk/enzyme/EC4/1/1/23.html",
    terms: {"co2": 1, "h": -1, "omp": -1, "ump": 1},
    before: {
      "omp": {"atoms": [1, 3, 2, 4, 5, 6, 7, 8, null, 9, 10, 11, 12, 13, 14, null, null, 15, null, null, null, 16, 17, 18], "changes": {"4": "broken"}, "bonds": [[1, 2], [1, 5], [3, 4], [3, 16], [2, 11], [4, 6], [4, 17], [5, 10], [5, 12], [6, 7], [6, 13], [7, 8], [7, 14], [8, 11], [8, 17], [9, 10], [9, 11], [9, 15], [16, 18]]},
    },
    after: {
      "ump": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, null, null, null, 16, 17, 18], "changes": {}, "bonds": [[1, 2], [1, 5], [2, 11], [3, 4], [3, 16], [4, 6], [4, 17], [5, 10], [5, 12], [6, 7], [6, 13], [7, 8], [7, 14], [8, 11], [8, 17], [9, 10], [9, 11], [9, 15], [16, 18]]},
    },
  },
  umpk: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/4/14.html",
    terms: {"adp": 1, "atp": -1, "udp": 1, "ump": -1},
    before: {
      "ump": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, null, null, null, 16, 17, 18], "changes": {}, "bonds": [[1, 2], [1, 5], [2, 11], [3, 4], [3, 16], [4, 6], [4, 17], [5, 10], [5, 12], [6, 7], [6, 13], [7, 8], [7, 14], [8, 11], [8, 17], [9, 10], [9, 11], [9, 15], [16, 18]]},
    },
    after: {
      "udp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, null, null, null, null, null, 16, 17, null, null, 18], "changes": {"24": "formed"}, "bonds": [[1, 2], [1, 5], [2, 11], [3, 4], [3, 16], [4, 6], [4, 17], [5, 10], [5, 12], [6, 7], [6, 13], [7, 8], [7, 14], [8, 11], [8, 17], [9, 10], [9, 11], [9, 15], [16, 18]]},
    },
  },
  ndkUTP: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/4/6.html",
    terms: {"adp": 1, "atp": -1, "udp": -1, "utp": 1},
    before: {
      "udp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, null, null, null, null, null, 16, 17, 18, 19, 20], "changes": {}, "bonds": [[1, 2], [1, 5], [2, 11], [3, 4], [3, 16], [4, 6], [4, 17], [5, 10], [5, 12], [6, 7], [6, 13], [7, 8], [7, 14], [8, 11], [8, 17], [9, 10], [9, 11], [9, 15], [16, 20], [18, 19], [18, 20]]},
    },
    after: {
      "utp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, null, null, null, null, null, null, null, 16, 17, null, 18, null, 20, 19], "changes": {"26": "formed"}, "bonds": [[1, 2], [1, 5], [2, 11], [3, 4], [3, 16], [4, 6], [4, 17], [5, 10], [5, 12], [6, 7], [6, 13], [7, 8], [7, 14], [8, 11], [8, 17], [9, 10], [9, 11], [9, 15], [16, 20], [18, 20], [18, 19]]},
    },
  },
  ctps: {source: 2203,
    terms: {"adp": 1, "atp": -1, "ctp": 1, "gln": -1, "glu": 1, "h": 2, "h2o": -1, "pi": 1, "utp": -1},
    before: {
      "atp": {"atoms": [21, 18, 22, 12, 23, 19, 15, 24, 13, 25, 20, 36, 14, 11, 35, 40, null, null, 38, 41, null, null, null, 39, null, null, null, 16, 26, 17, 27], "changes": {"22": "broken"}, "bonds": [[18, 21], [18, 22], [12, 22], [12, 23], [19, 23], [15, 19], [15, 24], [13, 24], [13, 25], [20, 25], [20, 36], [14, 36], [11, 14], [11, 35], [35, 40], [38, 40], [38, 41], [14, 16], [16, 26], [16, 17], [17, 27], [15, 18], [17, 20], [19, 25]]},
      "gln": {"atoms": [7, 4, null, 2, 1, 3, 6, 5, null, null], "changes": {"0": "broken"}, "bonds": [[2, 4], [1, 2], [1, 3], [3, 6], [3, 5]]},
      "utp": {"atoms": [42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, null, 54, 55, 56, null, null, null, null, null, null, null, 64, 65, 66, 67, 68, 69, 70], "changes": {"8": "broken"}, "bonds": [[42, 43], [42, 46], [43, 52], [44, 45], [44, 64], [45, 47], [45, 65], [46, 51], [47, 48], [47, 54], [48, 49], [48, 55], [49, 52], [49, 65], [50, 51], [50, 52], [50, 56], [64, 69], [66, 68], [66, 70], [67, 69], [67, 70]]},
    },
    after: {
      "adp": {"atoms": [21, 18, 22, 12, 23, 19, 15, 24, 13, 25, 20, 36, 14, 11, 35, 40, null, null, 38, 41, null, null, null, 16, 26, 17, 27], "changes": {}, "bonds": [[18, 21], [18, 22], [12, 22], [12, 23], [19, 23], [15, 19], [15, 24], [13, 24], [13, 25], [20, 25], [20, 36], [14, 36], [11, 14], [11, 35], [35, 40], [38, 40], [38, 41], [14, 16], [16, 26], [16, 17], [17, 27], [15, 18], [17, 20], [19, 25]]},
      "ctp": {"atoms": [7, 46, 42, 43, 52, 49, 65, 45, 44, 64, 69, null, null, 67, 70, null, null, 66, 68, null, null, null, 47, 54, 48, 55, 50, 56, 51], "changes": {"0": "formed"}, "bonds": [[42, 46], [42, 43], [43, 52], [49, 52], [49, 65], [45, 65], [44, 45], [44, 64], [64, 69], [67, 69], [67, 70], [66, 70], [66, 68], [45, 47], [47, 54], [47, 48], [48, 55], [50, 52], [50, 56], [50, 51], [46, 51], [48, 49]]},
      "glu": {"atoms": [6, 3, 1, 2, 4, null, null, 5, null, null], "changes": {}, "bonds": [[3, 6], [1, 3], [1, 2], [2, 4], [3, 5]]},
      "pi": {"atoms": [null, 39, null, null, null], "changes": {}, "bonds": []},
    },
  },
  cmp5nt: {source: "https://iubmb.qmul.ac.uk/enzyme/EC3/1/3/5.html",
    terms: {"cmp": -1, "cytidine": 1, "h2o": -1, "pi": 1},
    before: {
      "cmp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, null, null, null, null, 11, 12, 13, 14, 15, 16, 17], "changes": {"9": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [8, 11], [11, 12], [11, 13], [13, 14], [5, 15], [15, 16], [15, 17], [2, 17], [6, 13]]},
    },
    after: {
      "cytidine": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [8, 11], [11, 12], [11, 13], [13, 14], [5, 15], [15, 16], [15, 17], [2, 17], [6, 13]]},
    },
  },
  cytidineDeaminase: {source: 6522,
    terms: {"ammonium": 1, "cytidine": -1, "h": -1, "h2o": -1, "uridine": 1},
    before: {
      "cytidine": {"atoms": [10, 5, 1, 2, 12, 8, 17, 4, 3, 13, 6, 14, 7, 15, 9, 16, 11], "changes": {"0": "broken"}, "bonds": [[1, 5], [1, 2], [2, 12], [8, 12], [8, 17], [4, 17], [3, 4], [3, 13], [4, 6], [6, 14], [6, 7], [7, 15], [9, 12], [9, 16], [9, 11], [5, 11], [7, 8]]},
      "h2o": {"atoms": [18], "changes": {}, "bonds": []},
    },
    after: {
      "ammonium": {"atoms": [10], "changes": {}, "bonds": []},
      "uridine": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 18, 14, 15, 16, 17], "changes": {"8": "formed"}, "bonds": [[1, 2], [1, 5], [2, 12], [3, 4], [3, 13], [4, 6], [4, 17], [5, 11], [6, 7], [6, 14], [7, 8], [7, 15], [8, 12], [8, 17], [9, 11], [9, 12], [9, 16]]},
    },
  },
  ump5nt: {source: "https://iubmb.qmul.ac.uk/enzyme/EC3/1/3/5.html",
    terms: {"h2o": -1, "pi": 1, "ump": -1, "uridine": 1},
    before: {
      "ump": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14, 15, 16, null, null, null, 12, 17, null], "changes": {"21": "broken"}, "bonds": [[1, 2], [1, 5], [2, 11], [3, 4], [3, 12], [4, 6], [4, 17], [5, 10], [5, 13], [6, 7], [6, 14], [7, 8], [7, 15], [8, 11], [8, 17], [9, 10], [9, 11], [9, 16]]},
    },
    after: {
      "uridine": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17], "changes": {}, "bonds": [[1, 2], [1, 5], [2, 11], [3, 4], [3, 12], [4, 6], [4, 17], [5, 10], [5, 13], [6, 7], [6, 14], [7, 8], [7, 15], [8, 11], [8, 17], [9, 10], [9, 11], [9, 16]]},
    },
  },
  uridineKinase: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/1/48.html",
    terms: {"adp": 1, "atp": -1, "h": 1, "ump": 1, "uridine": -1},
    before: {
      "uridine": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17], "changes": {}, "bonds": [[1, 2], [1, 5], [2, 11], [3, 4], [3, 12], [4, 6], [4, 17], [5, 10], [5, 13], [6, 7], [6, 14], [7, 8], [7, 15], [8, 11], [8, 17], [9, 10], [9, 11], [9, 16]]},
    },
    after: {
      "ump": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14, 15, 16, null, null, null, 12, 17, null], "changes": {"21": "formed"}, "bonds": [[1, 2], [1, 5], [2, 11], [3, 4], [3, 12], [4, 6], [4, 17], [5, 10], [5, 13], [6, 7], [6, 14], [7, 8], [7, 15], [8, 11], [8, 17], [9, 10], [9, 11], [9, 16]]},
    },
  },
  upp: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/4/2/3.html",
    terms: {"pi": -1, "rib1p": 1, "uracil": 1, "uridine": -1},
    before: {
      "uridine": {"atoms": [1, 2, 12, 11, 3, 14, 16, 9, 4, 6, 5, 13, 7, 15, 17, 8, 10], "changes": {"13": "broken"}, "bonds": [[1, 2], [1, 3], [2, 5], [11, 12], [12, 13], [11, 14], [10, 11], [3, 6], [3, 7], [14, 16], [14, 15], [9, 16], [16, 17], [9, 10], [4, 6], [4, 5], [4, 8]]},
    },
    after: {
      "uracil": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8], "changes": {}, "bonds": [[1, 2], [1, 3], [2, 5], [3, 6], [3, 7], [4, 5], [4, 6], [4, 8]]},
      "rib1p": {"atoms": [null, null, null, null, null, 9, 10, 11, 12, 13, 14, 15, 16, 17], "changes": {"4": "formed"}, "bonds": [[9, 10], [10, 11], [11, 12], [12, 13], [11, 14], [14, 15], [14, 16], [16, 17], [9, 16]]},
    },
  },
  dpyd: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "DURAD",
    terms: {"dhuracil": 1, "h": -1, "nadp": 1, "nadph": -1, "uracil": -1},
    before: {
      "nadph": {"atoms": [24, 22, 23, 18, 17, 16, 15, 14, 13, 25, 26, 27, null, null, 30, 31, null, null, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 48, 44, 45, 46, 47, 49, 50, 51, null, null, null, 55, 56, 11, 12, 10, 9, 21, 20, 19], "changes": {"3": "order", "4": "order", "44": "order", "45": "order", "46": "order", "47": "order"}, "bonds": [[22, 24], [22, 23], [18, 22], [15, 16], [14, 15], [13, 14], [13, 25], [25, 26], [26, 27], [27, 30], [30, 31], [31, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 48], [43, 44], [44, 45], [45, 46], [46, 47], [38, 49], [49, 50], [50, 51], [49, 55], [55, 56], [11, 13], [11, 12], [10, 11], [9, 10], [10, 15], [36, 55], [39, 47], [42, 47]]},
      "uracil": {"atoms": [6, 5, 7, 2, 4, 1, 8, 3], "changes": {"0": "order", "1": "order", "2": "order", "3": "order", "5": "order", "6": "order"}, "bonds": []},
    },
    after: {
      "dhuracil": {"atoms": [8, 7, 6, 5, 4, 2, 3, 1], "changes": {"1": "order", "2": "order", "3": "order", "4": "order", "6": "order", "7": "order"}, "bonds": []},
      "nadp": {"atoms": [24, 22, 23, 18, 19, 20, 21, 16, 15, 14, 13, 25, 26, 27, null, null, 30, 31, null, null, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 48, 44, 45, 46, 47, 49, 50, 51, null, null, null, 55, 56, 11, 12, 10, 9, 17], "changes": {"3": "order", "4": "order", "5": "order", "6": "order", "46": "order", "47": "order"}, "bonds": [[22, 24], [22, 23], [18, 22], [15, 16], [14, 15], [13, 14], [13, 25], [25, 26], [26, 27], [27, 30], [30, 31], [31, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 48], [43, 44], [44, 45], [45, 46], [46, 47], [38, 49], [49, 50], [50, 51], [49, 55], [55, 56], [11, 13], [11, 12], [10, 11], [9, 10], [10, 15], [36, 55], [39, 47], [42, 47]]},
    },
  },
  balaTransaminase: {source: "https://biggdata.ucsd.edu/universal/reactions/APAT2rm",
    terms: {"akg": -1, "bala": -1, "glu": 1, "msa": 1},
    before: {
      "akg": {"atoms": [null, 5, null, 6, 7, 8, null, 9, null, null], "changes": {"5": "broken"}, "bonds": [[5, 6], [6, 7], [7, 8], [8, 9]]},
      "bala": {"atoms": [1, 2, 3, 4, null, null], "changes": {"0": "broken"}, "bonds": [[2, 3], [3, 4]]},
    },
    after: {
      "glu": {"atoms": [1, 8, 7, 6, 5, null, null, 9, null, null], "changes": {"0": "formed"}, "bonds": [[7, 8], [6, 7], [5, 6], [8, 9]]},
      "msa": {"atoms": [2, null, 3, 4, null, null], "changes": {"0": "formed"}, "bonds": [[2, 3], [3, 4]]},
    },
  },
  msaDehydrogenase: {source: "https://pubmed.ncbi.nlm.nih.gov/6418146/",
    terms: {"accoa": 1, "co2": 1, "coa": -1, "msa": -1, "nad": -1, "nadh": 1},
    before: {
      "msa": {"atoms": [1, 2, 3, null, null, null], "changes": {"2": "broken"}, "bonds": [[1, 2], [1, 3]]},
    },
    after: {
      "accoa": {"atoms": [3, 1, 2, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"2": "formed"}, "bonds": [[1, 3], [1, 2]]},
    },
  },
  rnr_udp: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/17/4/1.html",
    terms: {"dudp": 1, "h2o": 1, "trx": -1, "trxox": 1, "udp": -1},
    before: {
      "udp": {"atoms": [1, 2, 4, 6, 7, 5, 3, 8, 9, 10, 11, 13, 12, null, 14, null, null, null, null, null, 15, 16, 17, 18, 19], "changes": {"12": "broken"}, "bonds": [[1, 2], [1, 7], [2, 11], [4, 6], [4, 15], [5, 6], [6, 16], [7, 10], [7, 13], [3, 5], [5, 12], [3, 8], [8, 11], [8, 16], [9, 10], [9, 11], [9, 14], [15, 19], [17, 18], [17, 19]]},
    },
    after: {
      "dudp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, null, null, null, null, null, 15, 16, 17, 18, 19], "changes": {}, "bonds": [[1, 2], [1, 7], [2, 11], [3, 5], [3, 8], [4, 6], [4, 15], [5, 6], [5, 12], [6, 16], [7, 10], [7, 13], [8, 11], [8, 16], [9, 10], [9, 11], [9, 14], [15, 19], [17, 18], [17, 19]]},
    },
  },
  kinase_dudp: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/4/6.html",
    terms: {"adp": 1, "atp": -1, "dudp": -1, "dutp": 1},
    before: {
      "dudp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, null, null, null, null, null, 15, 16, 17, 18, 19], "changes": {}, "bonds": [[1, 2], [1, 7], [2, 11], [3, 5], [3, 8], [4, 6], [4, 15], [5, 6], [5, 12], [6, 16], [7, 10], [7, 13], [8, 11], [8, 16], [9, 10], [9, 11], [9, 14], [15, 19], [17, 18], [17, 19]]},
    },
    after: {
      "dutp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, null, null, null, null, null, null, null, 15, 16, null, 17, null, 19, 18], "changes": {"25": "formed"}, "bonds": [[1, 2], [1, 7], [2, 11], [3, 5], [3, 8], [4, 6], [4, 15], [5, 6], [5, 12], [6, 16], [7, 10], [7, 13], [8, 11], [8, 16], [9, 10], [9, 11], [9, 14], [15, 19], [17, 19], [17, 18]]},
    },
  },
  dut: {source: 366,
    terms: {"dump": 1, "dutp": -1, "h": 1, "h2o": -1, "ppi": 1},
    before: {
      "dutp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, null, null, null, null, null, null, null, 22, 23, 24, null, null, 27, null], "changes": {"27": "broken"}, "bonds": [[1, 2], [1, 7], [2, 11], [3, 5], [3, 8], [4, 6], [4, 22], [5, 6], [5, 12], [6, 23], [7, 10], [7, 13], [8, 11], [8, 23], [9, 10], [9, 11], [9, 14], [22, 27]]},
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
    },
    after: {
      "dump": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, null, null, null, 22, 23, 27], "changes": {}, "bonds": [[1, 2], [1, 7], [2, 11], [3, 5], [3, 8], [4, 6], [4, 22], [5, 6], [5, 12], [6, 23], [7, 10], [7, 13], [8, 11], [8, 23], [9, 10], [9, 11], [9, 14], [22, 27]]},
      "ppi": {"atoms": [null, null, null, null, 24, null, null, null, null], "changes": {}, "bonds": []},
    },
  },
  tyms: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/1/1/45.html",
    terms: {"dhf": 1, "dtmp": 1, "dump": -1, "mthf": -1},
    before: {
      "dump": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, null, null, null, 15, 16, 17], "changes": {}, "bonds": [[1, 2], [1, 7], [2, 11], [3, 5], [3, 8], [4, 6], [4, 15], [5, 6], [5, 12], [6, 16], [7, 10], [7, 13], [8, 11], [8, 16], [9, 10], [9, 11], [9, 14], [15, 17]]},
    },
    after: {
      "dtmp": {"atoms": [null, 3, 2, 4, 1, 5, 6, 8, 7, 9, 10, 11, 12, 13, 14, null, null, null, 15, 16, 17], "changes": {"0": "formed"}, "bonds": [[3, 5], [3, 8], [1, 2], [2, 11], [4, 6], [4, 15], [1, 7], [5, 6], [5, 12], [6, 16], [8, 11], [8, 16], [7, 10], [7, 13], [9, 10], [9, 11], [9, 14], [15, 17]]},
    },
  },
  tmpk: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/4/9.html",
    terms: {"adp": 1, "atp": -1, "dtdp": 1, "dtmp": -1},
    before: {
      "dtmp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, null, null, null, 16, 17, 18], "changes": {}, "bonds": [[1, 5], [2, 6], [2, 8], [3, 5], [3, 12], [4, 7], [4, 16], [5, 9], [6, 7], [6, 13], [7, 17], [8, 12], [8, 17], [9, 11], [9, 14], [10, 11], [10, 12], [10, 15], [16, 18]]},
    },
    after: {
      "dtdp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, null, null, null, null, null, 16, 17, null, null, 18], "changes": {"24": "formed"}, "bonds": [[1, 5], [2, 6], [2, 8], [3, 5], [3, 12], [4, 7], [4, 16], [5, 9], [6, 7], [6, 13], [7, 17], [8, 12], [8, 17], [9, 11], [9, 14], [10, 11], [10, 12], [10, 15], [16, 18]]},
    },
  },
  ndkTTP: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/4/6.html",
    terms: {"adp": 1, "atp": -1, "dtdp": -1, "dttp": 1},
    before: {
      "dtdp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, null, null, null, null, null, 16, 17, 18, 19, 20], "changes": {}, "bonds": [[1, 5], [2, 6], [2, 8], [3, 5], [3, 12], [4, 7], [4, 16], [5, 9], [6, 7], [6, 13], [7, 17], [8, 12], [8, 17], [9, 11], [9, 14], [10, 11], [10, 12], [10, 15], [16, 20], [18, 19], [18, 20]]},
    },
    after: {
      "dttp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, null, null, null, null, null, null, null, 16, 17, null, 18, null, 20, 19], "changes": {"26": "formed"}, "bonds": [[1, 5], [2, 6], [2, 8], [3, 5], [3, 12], [4, 7], [4, 16], [5, 9], [6, 7], [6, 13], [7, 17], [8, 12], [8, 17], [9, 11], [9, 14], [10, 11], [10, 12], [10, 15], [16, 20], [18, 20], [18, 19]]},
    },
  },
  dtmp5nt: {source: "https://iubmb.qmul.ac.uk/enzyme/EC3/1/3/5.html",
    terms: {"dtmp": -1, "h2o": -1, "pi": 1, "thymidine": 1},
    before: {
      "dtmp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, null, null, null, 13, 17, null], "changes": {"21": "broken"}, "bonds": [[1, 5], [2, 6], [2, 8], [3, 5], [3, 12], [4, 7], [4, 13], [5, 9], [6, 7], [6, 14], [7, 17], [8, 12], [8, 17], [9, 11], [9, 15], [10, 11], [10, 12], [10, 16]]},
    },
    after: {
      "thymidine": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17], "changes": {}, "bonds": [[1, 5], [2, 6], [2, 8], [3, 5], [3, 12], [4, 7], [4, 13], [5, 9], [6, 7], [6, 14], [7, 17], [8, 12], [8, 17], [9, 11], [9, 15], [10, 11], [10, 12], [10, 16]]},
    },
  },
  tk1Salvage: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/1/21.html",
    terms: {"adp": 1, "atp": -1, "dtmp": 1, "h": 1, "thymidine": -1},
    before: {
      "thymidine": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17], "changes": {}, "bonds": [[1, 5], [2, 6], [2, 8], [3, 5], [3, 12], [4, 7], [4, 13], [5, 9], [6, 7], [6, 14], [7, 17], [8, 12], [8, 17], [9, 11], [9, 15], [10, 11], [10, 12], [10, 16]]},
    },
    after: {
      "dtmp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, null, null, null, 13, 17, null], "changes": {"21": "formed"}, "bonds": [[1, 5], [2, 6], [2, 8], [3, 5], [3, 12], [4, 7], [4, 13], [5, 9], [6, 7], [6, 14], [7, 17], [8, 12], [8, 17], [9, 11], [9, 15], [10, 11], [10, 12], [10, 16]]},
    },
  },
  thymidinePhos: {source: "https://doi.org/10.1186/s13321-017-0223-1",
    record: "TMDPP",
    terms: {"deoxyribose1p": 1, "pi": -1, "thymidine": -1, "thymine": 1},
    before: {
      "pi": {"atoms": [null, 2, null, null, null], "changes": {}, "bonds": []},
      "thymidine": {"atoms": [19, 20, 12, 7, 13, 21, 8, 10, 14, 17, 16, 11, 6, 22, 15, 18, 9], "changes": {"11": "broken"}, "bonds": [[13, 19], [20, 21], [10, 20], [12, 13], [11, 12], [7, 8], [6, 7], [13, 14], [8, 21], [21, 22], [8, 9], [9, 10], [14, 16], [14, 15], [16, 17], [11, 17]]},
    },
    after: {
      "deoxyribose1p": {"atoms": [null, 2, null, null, null, 10, 20, 21, 22, 8, 7, 6, 9], "changes": {}, "bonds": [[10, 20], [20, 21], [21, 22], [8, 21], [7, 8], [6, 7], [8, 9], [9, 10]]},
      "thymine": {"atoms": [19, 12, 13, 14, 17, 11, 16, 15, 18], "changes": {}, "bonds": [[13, 19], [12, 13], [11, 12], [13, 14], [14, 16], [14, 15], [11, 17], [16, 17]]},
    },
  },
  deoxyPGM: {source: "https://iubmb.qmul.ac.uk/enzyme/EC5/4/2/7.html",
    terms: {"deoxyribose1p": -1, "deoxyribose5p": 1},
    before: {
      "deoxyribose1p": {"atoms": [null, null, null, null, 6, 5, 7, 8, 9, 3, 2, 1, 4], "changes": {"3": "broken"}, "bonds": [[5, 6], [5, 7], [7, 8], [8, 9], [3, 8], [2, 3], [1, 2], [3, 4], [4, 5]]},
    },
    after: {
      "deoxyribose5p": {"atoms": [null, null, null, null, 1, 2, 3, 4, 5, 6, 7, 8, 9], "changes": {"3": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [5, 7], [7, 8], [8, 9], [3, 8]]},
    },
  },
  dpydT: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/3/1/2.html",
    terms: {"dhthymine": 1, "h": -1, "nadp": 1, "nadph": -1, "thymine": -1},
    before: {
      "thymine": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9], "changes": {"1": "order"}, "bonds": [[1, 3], [2, 6], [3, 4], [4, 7], [4, 8], [5, 6], [5, 7], [5, 9]]},
    },
    after: {
      "dhthymine": {"atoms": [1, 3, 2, 6, 5, 9, 7, 4, 8], "changes": {"1": "order"}, "bonds": [[1, 3], [2, 6], [5, 6], [5, 9], [5, 7], [4, 7], [4, 8], [3, 4]]},
    },
  },
  agxt2: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/6/1/40.html",
    terms: {"ala": 1, "baib": -1, "mmsa": 1, "pyr": -1},
    before: {
      "baib": {"atoms": [2, 3, 4, 1, 5, null, null], "changes": {"2": "broken"}, "bonds": [[2, 3], [3, 4], [3, 5]]},
      "pyr": {"atoms": [6, 7, null, 8, null, null], "changes": {"1": "broken"}, "bonds": [[6, 7], [7, 8]]},
    },
    after: {
      "ala": {"atoms": [6, 7, 1, 8, null, null], "changes": {"1": "formed"}, "bonds": [[6, 7], [7, 8]]},
      "mmsa": {"atoms": [2, 3, 4, null, 5, null, null], "changes": {"2": "formed"}, "bonds": [[2, 3], [3, 4], [3, 5]]},
    },
  },
  rnr_gdp: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/17/4/1.html",
    terms: {"dgdp": 1, "gdp": -1, "h2o": 1, "trx": -1, "trxox": 1},
    before: {
      "gdp": {"atoms": [2, 3, 5, 7, 4, 1, 8, 9, 6, 10, 11, 12, 13, 14, 15, 16, null, 17, null, null, null, null, null, 18, 19, 20, 21, 22], "changes": {"12": "broken"}, "bonds": [[2, 5], [2, 18], [3, 12], [3, 15], [4, 5], [5, 19], [7, 8], [7, 9], [7, 12], [1, 4], [4, 16], [1, 6], [8, 13], [8, 15], [9, 14], [9, 17], [6, 15], [6, 19], [10, 11], [10, 13], [10, 14], [18, 22], [20, 21], [20, 22]]},
    },
    after: {
      "dgdp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, null, null, null, null, null, 18, 19, 20, 21, 22], "changes": {}, "bonds": [[1, 4], [1, 6], [2, 5], [2, 18], [3, 12], [3, 15], [4, 5], [4, 16], [5, 19], [6, 15], [6, 19], [7, 8], [7, 9], [7, 12], [8, 13], [8, 15], [9, 14], [9, 17], [10, 11], [10, 13], [10, 14], [18, 22], [20, 21], [20, 22]]},
    },
  },
  kinase_dgdp: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/4/6.html",
    terms: {"adp": 1, "atp": -1, "dgdp": -1, "dgtp": 1},
    before: {
      "dgdp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, null, null, null, null, null, 18, 19, 20, 21, 22], "changes": {}, "bonds": [[1, 4], [1, 6], [2, 5], [2, 18], [3, 12], [3, 15], [4, 5], [4, 16], [5, 19], [6, 15], [6, 19], [7, 8], [7, 9], [7, 12], [8, 13], [8, 15], [9, 14], [9, 17], [10, 11], [10, 13], [10, 14], [18, 22], [20, 21], [20, 22]]},
    },
    after: {
      "dgtp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, null, null, null, null, null, null, null, 18, 19, null, 20, null, 22, 21], "changes": {"29": "formed"}, "bonds": [[1, 4], [1, 6], [2, 5], [2, 18], [3, 12], [3, 15], [4, 5], [4, 16], [5, 19], [6, 15], [6, 19], [7, 8], [7, 9], [7, 12], [8, 13], [8, 15], [9, 14], [9, 17], [10, 11], [10, 13], [10, 14], [18, 22], [20, 22], [20, 21]]},
    },
  },
  rnr_adp: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/17/4/1.html",
    terms: {"adp": -1, "dadp": 1, "h2o": 1, "trx": -1, "trxox": 1},
    before: {
      "adp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 21, 15, 16, 17, 18, null, null, 19, 20, null, null, null, 13, 14, 12, null], "changes": {"25": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 21], [15, 21], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [13, 15], [13, 14], [12, 13], [2, 7], [11, 12], [6, 10]]},
    },
    after: {
      "dadp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, null, 19, 20, null, null, null, 21], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [13, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [15, 21], [2, 7], [11, 21], [6, 10]]},
    },
  },
  rnr_cdp: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/17/4/1.html",
    terms: {"cdp": -1, "dcdp": 1, "h2o": 1, "trx": -1, "trxox": 1},
    before: {
      "cdp": {"atoms": [13, 12, 11, 10, 9, 8, 7, 1, 2, 3, 4, null, null, 5, 6, null, null, null, 18, 19, 17, null, 15, 16, 14], "changes": {"20": "broken"}, "bonds": [[12, 13], [11, 12], [10, 11], [9, 10], [8, 9], [7, 8], [1, 7], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [1, 18], [18, 19], [17, 18], [9, 15], [15, 16], [14, 15], [12, 14], [8, 17]]},
    },
    after: {
      "dcdp": {"atoms": [1, 2, 3, 4, null, null, 5, 6, null, null, null, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [1, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [12, 14], [14, 15], [15, 16], [8, 17], [17, 18], [18, 19], [1, 18], [9, 15]]},
    },
  },
  psat: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/6/1/52.html",
    terms: {"akg": 1, "glu": -1, "phosphohydroxypyruvate": -1, "phosphoserine": 1},
    before: {
      "glu": {"atoms": [1, 5, 4, 3, 2, null, null, 6, null, null], "changes": {"0": "broken"}, "bonds": [[4, 5], [3, 4], [2, 3], [5, 6]]},
      "phosphohydroxypyruvate": {"atoms": [null, 7, null, 8, null, 9, 10, 11, null, null, null], "changes": {"3": "broken"}, "bonds": [[7, 8], [8, 9], [9, 10], [10, 11]]},
    },
    after: {
      "akg": {"atoms": [null, 2, null, 3, 4, 5, null, 6, null, null], "changes": {"5": "formed"}, "bonds": [[2, 3], [3, 4], [4, 5], [5, 6]]},
      "phosphoserine": {"atoms": [1, 8, 9, 10, 11, null, null, null, 7, null, null], "changes": {"0": "formed"}, "bonds": [[8, 9], [9, 10], [10, 11], [7, 8]]},
    },
  },
  shmt: {source: 15021,
    terms: {"gly": 1, "h2o": 1, "mthf": 1, "ser": -1, "thf": -1},
    before: {
      "ser": {"atoms": [36, 34, 33, 37, 35, null, null], "changes": {"1": "broken", "2": "broken"}, "bonds": [[34, 36], [34, 35]]},
      "thf": {"atoms": [null, null, null, null, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, null, null, 29, 30, null, null], "changes": {}, "bonds": [[5, 6], [5, 12], [6, 13], [7, 11], [7, 21], [8, 11], [8, 22], [9, 16], [10, 21], [11, 23], [12, 18], [12, 24], [14, 15], [14, 17], [14, 23], [15, 22], [15, 25], [16, 24], [16, 29], [17, 26], [17, 30], [19, 20], [19, 25], [19, 26]]},
    },
    after: {
      "gly": {"atoms": [36, 34, 35, null, null], "changes": {}, "bonds": [[34, 36], [34, 35]]},
      "h2o": {"atoms": [37], "changes": {}, "bonds": []},
      "mthf": {"atoms": [null, null, null, null, 5, 6, 8, 7, 33, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22, 24, 25, 26, 21, 23, null, null, 29, 30, null, null], "changes": {"13": "formed", "14": "formed"}, "bonds": [[5, 6], [5, 12], [6, 13], [8, 11], [8, 22], [7, 11], [7, 21], [9, 16], [10, 21], [11, 23], [12, 18], [12, 24], [14, 15], [14, 17], [14, 23], [15, 22], [15, 25], [16, 24], [16, 29], [17, 26], [17, 30], [19, 20], [19, 25], [19, 26]]},
    },
  },
  mthfr: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/5/1/20.html",
    terms: {"h": -1, "methylTHF": 1, "mthf": -1, "nadp": 1, "nadph": -1},
    before: {
      "mthf": {"atoms": [null, null, null, null, 2, 3, 5, 4, 1, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 19, 20, 21, 22, 18, 23, null, null, 24, 25, 26, 27], "changes": {"13": "broken"}, "bonds": [[2, 3], [2, 9], [3, 10], [5, 8], [5, 19], [4, 8], [4, 18], [1, 23], [6, 13], [7, 18], [8, 23], [9, 15], [9, 20], [11, 12], [11, 14], [11, 23], [12, 19], [12, 21], [13, 20], [13, 24], [14, 22], [14, 25], [15, 26], [15, 27], [16, 17], [16, 21], [16, 22]]},
    },
    after: {
      "methylTHF": {"atoms": [1, null, null, null, null, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, null, null, 24, 25, 26, 27], "changes": {}, "bonds": [[1, 23], [2, 3], [2, 9], [3, 10], [4, 8], [4, 18], [5, 8], [5, 19], [6, 13], [7, 18], [8, 23], [9, 15], [9, 20], [11, 12], [11, 14], [11, 23], [12, 19], [12, 21], [13, 20], [13, 24], [14, 22], [14, 25], [15, 26], [15, 27], [16, 17], [16, 21], [16, 22]]},
    },
  },
  mthfd: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/5/1/5.html",
    terms: {"fthf": 1, "h": 1, "h2o": -1, "mthf": -1, "nadp": -1, "nadph": 1},
    before: {
      "mthf": {"atoms": [null, null, null, null, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, null, null, 24, 25, 26, 27], "changes": {"14": "broken"}, "bonds": [[1, 2], [1, 9], [2, 10], [3, 8], [3, 18], [4, 8], [4, 22], [5, 22], [6, 13], [7, 22], [8, 23], [9, 15], [9, 19], [11, 12], [11, 14], [11, 23], [12, 18], [12, 20], [13, 19], [13, 24], [14, 21], [14, 25], [15, 26], [15, 27], [16, 17], [16, 20], [16, 21]]},
    },
    after: {
      "fthf": {"atoms": [null, null, null, null, 1, 2, 3, 4, 5, 6, 8, 7, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 23, 19, 20, 21, 22, null, null, null, 24, 25, 26, 27], "changes": {"14": "formed"}, "bonds": [[1, 2], [1, 9], [2, 10], [3, 8], [3, 18], [4, 8], [4, 22], [5, 22], [6, 13], [8, 23], [7, 22], [9, 15], [9, 19], [11, 12], [11, 14], [11, 23], [12, 18], [12, 20], [13, 19], [13, 24], [14, 21], [14, 25], [15, 26], [15, 27], [16, 17], [16, 20], [16, 21]]},
    },
  },
  dhfr: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/5/1/3.html",
    terms: {"dhf": -1, "h": -1, "nadp": 1, "nadph": -1, "thf": 1},
    before: {
      "dhf": {"atoms": [null, null, null, null, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, null, null, 23, 24, 25, 26], "changes": {"15": "order"}, "bonds": [[1, 2], [1, 8], [2, 9], [3, 7], [3, 17], [4, 7], [4, 18], [5, 12], [6, 17], [8, 14], [8, 20], [10, 11], [10, 13], [10, 19], [11, 18], [11, 21], [12, 20], [12, 23], [13, 22], [13, 24], [14, 25], [14, 26], [15, 16], [15, 21], [15, 22]]},
    },
    after: {
      "thf": {"atoms": [null, null, null, null, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, null, null, 23, 24, 25, 26], "changes": {"15": "order"}, "bonds": [[1, 2], [1, 8], [2, 9], [3, 7], [3, 17], [4, 7], [4, 18], [5, 12], [6, 17], [8, 14], [8, 20], [10, 11], [10, 13], [10, 19], [11, 18], [11, 21], [12, 20], [12, 23], [13, 22], [13, 24], [14, 25], [14, 26], [15, 16], [15, 21], [15, 22]]},
    },
  },
  astm: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/6/1/1.html",
    terms: {"akg": 1, "asp": 1, "glu": -1, "oaa": -1},
    before: {
      "glu": {"atoms": [1, 5, 4, 3, 2, null, null, 6, null, null], "changes": {"0": "broken"}, "bonds": [[4, 5], [3, 4], [2, 3], [5, 6]]},
      "oaa": {"atoms": [null, 7, null, 8, 9, null, 10, null, null], "changes": {"4": "broken"}, "bonds": [[7, 8], [8, 9], [9, 10]]},
    },
    after: {
      "akg": {"atoms": [null, 2, null, 3, 4, 5, null, 6, null, null], "changes": {"5": "formed"}, "bonds": [[2, 3], [3, 4], [4, 5], [5, 6]]},
      "asp": {"atoms": [1, 9, 8, 7, null, null, 10, null, null], "changes": {"0": "formed"}, "bonds": [[8, 9], [7, 8], [9, 10]]},
    },
  },
  astc: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/6/1/1.html",
    terms: {"akg": -1, "asp": -1, "glu": 1, "oaa": 1},
    before: {
      "akg": {"atoms": [null, 6, null, 7, 8, 9, null, 10, null, null], "changes": {"5": "broken"}, "bonds": [[6, 7], [7, 8], [8, 9], [9, 10]]},
      "asp": {"atoms": [1, 4, 3, 2, null, null, 5, null, null], "changes": {"0": "broken"}, "bonds": [[3, 4], [2, 3], [4, 5]]},
    },
    after: {
      "glu": {"atoms": [1, 9, 8, 7, 6, null, null, 10, null, null], "changes": {"0": "formed"}, "bonds": [[8, 9], [7, 8], [6, 7], [9, 10]]},
      "oaa": {"atoms": [null, 2, null, 3, 4, null, 5, null, null], "changes": {"4": "formed"}, "bonds": [[2, 3], [3, 4], [4, 5]]},
    },
  },
  gdh: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/4/1/3.html",
    terms: {"akg": 1, "ammonium": 1, "glu": -1, "h": 1, "h2o": -1, "nad": -1, "nadh": 1},
    before: {
      "glu": {"atoms": [1, 5, 4, 3, 2, null, null, 6, null, null], "changes": {"0": "broken"}, "bonds": [[4, 5], [3, 4], [2, 3], [5, 6]]},
    },
    after: {
      "akg": {"atoms": [null, 2, null, 3, 4, 5, null, 6, null, null], "changes": {"5": "formed"}, "bonds": [[2, 3], [3, 4], [4, 5], [5, 6]]},
      "ammonium": {"atoms": [1], "changes": {}, "bonds": []},
    },
  },
  asns: {source: "https://iubmb.qmul.ac.uk/enzyme/EC6/3/5/4.html",
    terms: {"amp": 1, "asn": 1, "asp": -1, "atp": -1, "gln": -1, "glu": 1, "h": 1, "h2o": -1, "ppi": 1},
    before: {
      "gln": {"atoms": [1, 6, null, 5, 4, 3, 2, 7, null, null], "changes": {"0": "broken"}, "bonds": [[5, 6], [4, 5], [3, 4], [2, 3], [3, 7]]},
      "asp": {"atoms": [8, 9, 10, 11, null, null, 12, null, null], "changes": {}, "bonds": [[8, 9], [9, 10], [10, 11], [9, 12]]},
    },
    after: {
      "glu": {"atoms": [2, 3, 4, 5, 6, null, null, 7, null, null], "changes": {}, "bonds": [[2, 3], [3, 4], [4, 5], [5, 6], [3, 7]]},
      "asn": {"atoms": [1, 11, null, 10, 9, 8, 12, null, null], "changes": {"0": "formed"}, "bonds": [[10, 11], [9, 10], [8, 9], [9, 12]]},
    },
  },
  histidineAmmoniaLyase: {source: "https://iubmb.qmul.ac.uk/enzyme/EC4/3/1/3.html",
    terms: {"ammonium": 1, "histidine": -1, "urocanate": 1},
    before: {
      "histidine": {"atoms": [1, 3, 4, 5, 2, 6, null, 7, 8, null, null], "changes": {"8": "broken", "1": "order"}, "bonds": [[1, 5], [3, 5], [3, 7], [4, 7], [4, 8], [5, 8], [2, 6]]},
    },
    after: {
      "urocanate": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, null, null], "changes": {"0": "order"}, "bonds": [[1, 5], [2, 6], [3, 5], [3, 7], [4, 7], [4, 8], [5, 8]]},
    },
  },
  urocanase: {source: "https://pubmed.ncbi.nlm.nih.gov/6110440/",
    terms: {"h2o": -1, "imidazoloneProp": 1, "urocanate": -1},
    before: {
      "urocanate": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, null, null], "changes": {"0": "order", "3": "order"}, "bonds": [[1, 5], [2, 6], [3, 7], [4, 7], [4, 8], [5, 8]]},
    },
    after: {
      "imidazoloneProp": {"atoms": [null, 6, null, 2, 1, 5, 8, 4, 7, 3, null], "changes": {"9": "formed", "3": "order", "10": "order"}, "bonds": [[2, 6], [1, 5], [5, 8], [4, 8], [4, 7], [3, 7]]},
    },
  },
  imidazoloneHydrolase: {source: "https://www.rhea-db.org/rhea/23660",
    terms: {"figlu": 1, "h": 1, "h2o": -1, "imidazoloneProp": -1},
    before: {
      "imidazoloneProp": {"atoms": [null, 1, null, 2, 3, 4, 5, 6, 7, 8, null], "changes": {"7": "order", "6": "order", "8": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [4, 8]]},
    },
    after: {
      "figlu": {"atoms": [6, 7, 5, 4, 3, 2, 1, null, null, 8, null, null], "changes": {"10": "formed", "0": "order", "1": "order"}, "bonds": [[4, 5], [3, 4], [2, 3], [1, 2], [4, 8]]},
    },
  },
  ftcdTransfer: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/1/2/5.html",
    terms: {"figlu": -1, "formiminoTHF": 1, "glu": 1, "h": -1, "thf": -1},
    before: {
      "figlu": {"atoms": [33, 34, 1, 2, 3, 4, 5, null, null, 6, null, null], "changes": {"1": "broken"}, "bonds": [[33, 34], [1, 2], [2, 3], [3, 4], [4, 5], [2, 6]]},
      "thf": {"atoms": [null, null, null, null, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 28, 25, 26, 27, null, null, 29, 30, 31, 32], "changes": {}, "bonds": [[7, 8], [7, 14], [8, 15], [9, 13], [9, 23], [10, 13], [10, 24], [11, 18], [12, 23], [13, 28], [14, 20], [14, 25], [16, 17], [16, 19], [16, 28], [17, 24], [17, 26], [18, 25], [18, 29], [19, 27], [19, 30], [20, 31], [20, 32], [21, 22], [21, 26], [21, 27]]},
    },
    after: {
      "glu": {"atoms": [1, 2, 3, 4, 5, null, null, 6, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [2, 6]]},
      "formiminoTHF": {"atoms": [null, null, null, null, 7, 8, 9, 10, 33, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 34, 22, 23, 24, 25, 26, 27, 28, null, null, 29, 30, 31, 32], "changes": {"14": "formed"}, "bonds": [[7, 8], [7, 14], [8, 15], [9, 13], [9, 23], [10, 13], [10, 24], [33, 34], [11, 18], [12, 23], [13, 28], [14, 20], [14, 25], [16, 17], [16, 19], [16, 28], [17, 24], [17, 26], [18, 25], [18, 29], [19, 27], [19, 30], [20, 31], [20, 32], [21, 22], [21, 26], [21, 27]]},
    },
  },
  ftcdCyclase: {source: "https://iubmb.qmul.ac.uk/enzyme/EC4/3/1/4.html",
    terms: {"ammonium": 1, "formiminoTHF": -1, "h": -2, "methenylTHF": 1},
    before: {
      "formiminoTHF": {"atoms": [null, null, null, null, 1, 2, 4, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, null, 17, 22, 18, 19, 20, 21, 23, null, null, 24, 25, null, null], "changes": {"13": "broken"}, "bonds": [[1, 2], [1, 9], [2, 10], [4, 8], [4, 22], [3, 8], [3, 18], [5, 23], [6, 13], [7, 22], [8, 23], [9, 15], [9, 19], [11, 12], [11, 14], [11, 23], [12, 18], [12, 20], [13, 19], [13, 24], [14, 21], [14, 25], [16, 17], [16, 20], [16, 21]]},
    },
    after: {
      "methenylTHF": {"atoms": [null, null, null, null, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, null, null, 24, 25, null, null], "changes": {"13": "formed"}, "bonds": [[1, 2], [1, 9], [2, 10], [3, 8], [3, 18], [4, 8], [4, 22], [5, 23], [6, 13], [7, 22], [8, 23], [9, 15], [9, 19], [11, 12], [11, 14], [11, 23], [12, 18], [12, 20], [13, 19], [13, 24], [14, 21], [14, 25], [16, 17], [16, 20], [16, 21]]},
    },
  },
  methenylCyclohydrolase: {source: "https://iubmb.qmul.ac.uk/enzyme/EC3/5/4/9.html",
    terms: {"fthf": 1, "h": 1, "h2o": -1, "methenylTHF": -1},
    before: {
      "methenylTHF": {"atoms": [null, null, null, null, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, null, null, 24, 25, null, null], "changes": {"13": "order", "14": "broken"}, "bonds": [[1, 2], [1, 9], [2, 10], [3, 8], [3, 18], [4, 8], [4, 22], [6, 13], [7, 22], [8, 23], [9, 15], [9, 19], [11, 12], [11, 14], [11, 23], [12, 18], [12, 20], [13, 19], [13, 24], [14, 21], [14, 25], [16, 17], [16, 20], [16, 21]]},
    },
    after: {
      "fthf": {"atoms": [null, null, null, null, 1, 2, 3, 4, 5, 6, 8, 7, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 23, 19, 20, 21, 22, null, null, null, 24, 25, null, null], "changes": {"14": "formed", "13": "order"}, "bonds": [[1, 2], [1, 9], [2, 10], [3, 8], [3, 18], [4, 8], [4, 22], [6, 13], [8, 23], [7, 22], [9, 15], [9, 19], [11, 12], [11, 14], [11, 23], [12, 18], [12, 20], [13, 19], [13, 24], [14, 21], [14, 25], [16, 17], [16, 20], [16, 21]]},
    },
  },
  mtr: {source: 15031,
    terms: {"homocys": -1, "methionine": 1, "methylTHF": -1, "thf": 1},
    before: {
      "homocys": {"atoms": [38, 36, 34, 35, 41, 37, null, null], "changes": {}, "bonds": [[36, 38], [34, 36], [34, 35], [35, 41], [36, 37]]},
      "methylTHF": {"atoms": [1, null, null, null, null, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, null, null, 30, 31, null, null], "changes": {"0": "broken"}, "bonds": [[6, 7], [6, 13], [7, 14], [8, 12], [8, 22], [9, 12], [9, 23], [10, 17], [11, 22], [12, 27], [13, 19], [13, 24], [15, 16], [15, 18], [15, 27], [16, 23], [16, 25], [17, 24], [17, 30], [18, 26], [18, 31], [20, 21], [20, 25], [20, 26]]},
    },
    after: {
      "methionine": {"atoms": [1, 41, 35, 34, 36, 38, 37, null, null], "changes": {"0": "formed"}, "bonds": [[35, 41], [34, 35], [34, 36], [36, 38], [36, 37]]},
      "thf": {"atoms": [null, null, null, null, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 27, 24, 25, 26, null, null, 30, 31, null, null], "changes": {}, "bonds": [[6, 7], [6, 13], [7, 14], [8, 12], [8, 22], [9, 12], [9, 23], [10, 17], [11, 22], [12, 27], [13, 19], [13, 24], [15, 16], [15, 18], [15, 27], [16, 23], [16, 25], [17, 24], [17, 30], [18, 26], [18, 31], [20, 21], [20, 25], [20, 26]]},
    },
  },
  cysteineCarbon: {source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9615310/",
    terms: {"akg": -1, "cysteineSulfin": -1, "glu": 1, "h": 1, "h2o": -1, "pyr": 1, "sulfite": 1},
    before: {
      "akg": {"atoms": [null, 5, null, 6, 7, 8, null, 9, null, null], "changes": {"5": "broken"}, "bonds": [[5, 6], [6, 7], [7, 8], [8, 9]]},
      "cysteineSulfin": {"atoms": [1, 3, 2, 10, null, null, 4, null, null], "changes": {"2": "broken", "0": "broken"}, "bonds": [[2, 3], [3, 4]]},
    },
    after: {
      "pyr": {"atoms": [2, 3, null, 4, null, null], "changes": {"1": "formed"}, "bonds": [[2, 3], [3, 4]]},
      "glu": {"atoms": [1, 8, 7, 6, 5, null, null, 9, null, null], "changes": {"0": "formed"}, "bonds": [[7, 8], [6, 7], [5, 6], [8, 9]]},
      "sulfite": {"atoms": [null, 10, null, null], "changes": {}, "bonds": []},
    },
  },
  csad: {source: "https://iubmb.qmul.ac.uk/enzyme/EC4/1/1/29.html",
    terms: {"co2": 1, "cysteineSulfin": -1, "h": -1, "hypotaurine": 1},
    before: {
      "cysteineSulfin": {"atoms": [1, 2, 3, 4, 5, 6, null, null, null], "changes": {"5": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [4, 6]]},
    },
    after: {
      "hypotaurine": {"atoms": [1, 2, 3, 4, 5, 6], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [4, 6]]},
    },
  },
  hypotaurineOx: {source: "https://pubmed.ncbi.nlm.nih.gov/32156684/",
    terms: {"h": -1, "h2o": 1, "hypotaurine": -1, "nadp": 1, "nadph": -1, "o2": -1, "taurine": 1},
    before: {
      "hypotaurine": {"atoms": [1, 2, 3, 4, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4]]},
    },
    after: {
      "taurine": {"atoms": [1, 2, 3, 4, null, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4]]},
    },
  },
  me1: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/1/1/40.html",
    terms: {"co2": 1, "mal": -1, "nadp": -1, "nadph": 1, "pyr": 1},
    before: {
      "mal": {"atoms": [null, null, null, 1, 2, 3, 4, null, null], "changes": {"2": "broken", "4": "order"}, "bonds": [[1, 2], [2, 4]]},
    },
    after: {
      "pyr": {"atoms": [1, 2, 3, 4, null, null], "changes": {"1": "order"}, "bonds": [[1, 2], [2, 4]]},
    },
  },
  pah: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/14/16/1.html",
    terms: {"bh2": 1, "bh4": -1, "h2o": 1, "o2": -1, "phe": -1, "tyr": 1},
    before: {
      "phe": {"atoms": [1, 2, 3, 4, null, null, 5, null, null, 6, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [2, 6]]},
    },
    after: {
      "tyr": {"atoms": [1, 2, 3, 4, null, null, 5, null, null, null, 6, null, null], "changes": {"6": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4], [2, 6]]},
    },
  },
  hpdd: {source: "https://pubmed.ncbi.nlm.nih.gov/23941465/",
    terms: {"co2": 1, "hga": 1, "hpp": -1, "o2": -1},
    before: {
      "hpp": {"atoms": [null, null, null, 1, null, 2, 3, null, null, 4, 5, null, null], "changes": {"5": "broken"}, "bonds": [[1, 2], [4, 5]]},
    },
    after: {
      "hga": {"atoms": [null, 1, null, 2, null, null, 4, 5, null, null, 3, null], "changes": {"3": "formed", "10": "formed"}, "bonds": [[1, 2], [4, 5]]},
    },
  },
  tdo2: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/13/11/11.html",
    terms: {"kynFormyl": 1, "o2": -1, "trp": -1},
    before: {
      "trp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, null, null], "changes": {"7": "broken"}, "bonds": [[1, 2], [1, 3], [2, 4], [3, 8], [4, 10], [5, 7], [5, 9], [6, 13], [7, 8], [8, 10], [9, 11], [9, 12], [10, 13]]},
    },
    after: {
      "kynFormyl": {"atoms": [12, 9, 5, 7, null, 8, 3, 1, 2, 4, 10, 13, 6, null, 11, null, null], "changes": {"12": "formed", "3": "formed"}, "bonds": [[9, 12], [5, 9], [5, 7], [7, 8], [3, 8], [1, 3], [1, 2], [2, 4], [4, 10], [10, 13], [6, 13], [9, 11], [8, 10]]},
    },
  },
  afmid: {source: "https://iubmb.qmul.ac.uk/enzyme/EC3/5/1/9.html",
    terms: {"formate": 1, "h": 1, "h2o": -1, "kyn": 1, "kynFormyl": -1},
    before: {
      "kynFormyl": {"atoms": [12, 11, 10, 8, 9, 7, 6, 5, 4, 3, 2, 1, null, null, 13, null, null], "changes": {"11": "broken"}, "bonds": [[11, 12], [10, 11], [8, 10], [8, 9], [7, 8], [6, 7], [5, 6], [4, 5], [3, 4], [2, 3], [1, 2], [11, 13], [2, 7]]},
    },
    after: {
      "kyn": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [8, 10], [10, 11], [11, 12], [11, 13], [2, 7]]},
    },
  },
  haao: {source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7443976/",
    terms: {"acms": 1, "anthran3": -1, "h": 1, "o2": -1},
    before: {
      "anthran3": {"atoms": [1, 2, 3, null, 4, 5, 6, 7, 8, null, null], "changes": {"10": "order", "1": "order", "2": "order", "6": "order", "5": "order", "4": "order", "3": "broken"}, "bonds": [[1, 2], [7, 8]]},
    },
    after: {
      "acms": {"atoms": [1, 2, 3, null, null, 7, 6, 5, 4, null, 8, null, null], "changes": {"8": "formed", "3": "formed", "4": "order", "1": "order", "2": "order", "5": "order", "6": "order", "7": "order"}, "bonds": [[1, 2], [7, 8]]},
    },
  },
  acmsd: {source: "https://iubmb.qmul.ac.uk/enzyme/EC4/1/1/45.html",
    terms: {"acms": -1, "ams": 1, "co2": 1, "h": -1},
    before: {
      "acms": {"atoms": [7, 6, 8, null, null, 5, 4, 3, 1, 2, null, null, null], "changes": {"9": "broken"}, "bonds": [[6, 7], [6, 8], [5, 6], [4, 5], [3, 4], [1, 3], [1, 2]]},
    },
    after: {
      "ams": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, null, null], "changes": {}, "bonds": [[1, 2], [1, 3], [3, 4], [4, 5], [5, 6], [6, 7], [6, 8]]},
    },
  },
  amsDH: {source: "https://pubmed.ncbi.nlm.nih.gov/29703752/",
    terms: {"aminomuconate": 1, "ams": -1, "h": 2, "h2o": -1, "nad": -1, "nadh": 1},
    before: {
      "ams": {"atoms": [1, null, 2, 3, 4, 5, 6, 7, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [5, 7]]},
    },
    after: {
      "aminomuconate": {"atoms": [2, 3, 4, 5, 6, 7, null, null, 1, null, null], "changes": {"9": "formed"}, "bonds": [[2, 3], [3, 4], [4, 5], [5, 6], [5, 7], [1, 2]]},
    },
  },
  acmsCyclization: {source: "https://pubmed.ncbi.nlm.nih.gov/15656614/",
    terms: {"acms": -1, "h2o": 1, "quinolinate": 1},
    before: {
      "acms": {"atoms": [6, 7, 8, null, null, 2, 3, 4, 5, null, 1, null, null], "changes": {"8": "broken"}, "bonds": [[6, 7], [7, 8], [2, 7], [2, 3], [3, 4], [4, 5], [1, 2]]},
    },
    after: {
      "quinolinate": {"atoms": [null, 1, null, 2, 3, 4, 5, 6, 7, 8, null, null], "changes": {"6": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [6, 7], [7, 8], [2, 7]]},
    },
  },
  qprt: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/4/2/19.html",
    terms: {"co2": 1, "h": -2, "namn": 1, "ppi": 1, "prpp": -1, "quinolinate": -1},
    before: {
      "quinolinate": {"atoms": [null, 1, null, 2, 3, 4, 5, 6, 7, null, null, null], "changes": {"8": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [2, 7]]},
      "prpp": {"atoms": [null, 8, null, null, 9, 10, 11, 12, 13, null, null, null, null, null, null, null, null, null, 14, 15, 16, 17], "changes": {"8": "broken"}, "bonds": [[8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [14, 16], [16, 17], [11, 16]]},
    },
    after: {
      "namn": {"atoms": [null, 1, null, 2, 3, 4, 5, 6, 13, 12, 11, 10, 9, 8, null, null, null, 16, 17, 14, 15, 7], "changes": {"7": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [12, 13], [11, 12], [10, 11], [9, 10], [8, 9], [11, 16], [16, 17], [14, 16], [14, 15], [6, 7], [2, 7], [13, 14]]},
    },
  },
  nmnat: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/7/18.html",
    terms: {"atp": -1, "h": -1, "naad": 1, "namn": -1, "ppi": 1},
    before: {
      "atp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, null, null, null, null, null, null, null, null, null, null, null, 17, 18, 19, 20], "changes": {"17": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [13, 17], [17, 18], [17, 19], [19, 20], [2, 7], [11, 19], [6, 10]]},
      "namn": {"atoms": [null, 21, null, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, null, null, null, 33, 34, 35, 36, 37], "changes": {}, "bonds": [[21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [29, 33], [33, 34], [33, 35], [35, 36], [26, 37], [22, 37], [27, 35]]},
    },
    after: {
      "naad": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, null, null, null, 32, null, null, 31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, null, null, 37, 35, 36, 33, 34, 17, 18, 19, 20], "changes": {"17": "formed"}, "bonds": [[31, 32], [30, 31], [29, 30], [28, 29], [27, 28], [26, 27], [25, 26], [24, 25], [23, 24], [22, 23], [21, 22], [22, 37], [27, 35], [35, 36], [33, 35], [33, 34], [29, 33], [26, 37], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [13, 17], [17, 18], [17, 19], [19, 20], [2, 7], [11, 19], [6, 10]]},
    },
  },
  nadsyn: {source: "https://iubmb.qmul.ac.uk/enzyme/EC6/3/5/1.html",
    terms: {"amp": 1, "atp": -1, "gln": -1, "glu": 1, "h": 1, "h2o": -1, "naad": -1, "nad": 1, "ppi": 1},
    before: {
      "gln": {"atoms": [1, 6, null, 5, 4, 3, 2, 7, null, null], "changes": {"0": "broken"}, "bonds": [[5, 6], [4, 5], [3, 4], [2, 3], [3, 7]]},
      "naad": {"atoms": [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, null, null, 24, 25, null, null, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, null, null, 37, 38, 39, 40, 41, 42, 43, 44, 45], "changes": {}, "bonds": [[8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [35, 37], [30, 38], [38, 39], [38, 40], [40, 41], [20, 42], [42, 43], [42, 44], [44, 45], [9, 14], [18, 44], [13, 17], [28, 40], [31, 37]]},
    },
    after: {
      "glu": {"atoms": [2, 3, 4, 5, 6, null, null, 7, null, null], "changes": {}, "bonds": [[2, 3], [3, 4], [4, 5], [5, 6], [3, 7]]},
      "nad": {"atoms": [1, 36, null, 35, 34, 33, 32, 31, 30, 29, 28, 27, 26, 25, null, null, 24, 23, null, null, 22, 21, 20, 19, 18, 17, 16, 15, 14, 9, 8, 10, 11, 12, 13, 44, 45, 42, 43, 40, 41, 38, 39, 37], "changes": {"0": "formed"}, "bonds": [[35, 36], [34, 35], [33, 34], [32, 33], [31, 32], [30, 31], [29, 30], [28, 29], [27, 28], [26, 27], [25, 26], [24, 25], [23, 24], [22, 23], [21, 22], [20, 21], [19, 20], [18, 19], [17, 18], [16, 17], [15, 16], [14, 15], [9, 14], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [18, 44], [44, 45], [42, 44], [42, 43], [28, 40], [40, 41], [38, 40], [38, 39], [31, 37], [35, 37], [30, 38], [20, 42], [13, 17], [13, 14]]},
    },
  },
  aass1: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/5/1/8.html",
    terms: {"akg": -1, "h": -1, "h2o": 1, "lys": -1, "nadp": 1, "nadph": -1, "saccharopine": 1},
    before: {
      "lys": {"atoms": [7, 6, 5, 4, 3, 2, 1, 8, null, null], "changes": {}, "bonds": [[6, 7], [5, 6], [4, 5], [3, 4], [2, 3], [1, 2], [2, 8]]},
      "akg": {"atoms": [null, 12, null, 11, 10, 9, null, 13, null, null], "changes": {"5": "broken"}, "bonds": [[11, 12], [10, 11], [9, 10], [9, 13]]},
    },
    after: {
      "saccharopine": {"atoms": [1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, null, null, 13, null, null, 8, null, null], "changes": {"6": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [9, 10], [10, 11], [11, 12], [9, 13], [2, 8]]},
    },
  },
  aass2: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/5/1/9.html",
    terms: {"aasa": 1, "glu": 1, "h": 1, "h2o": -1, "nad": -1, "nadh": 1, "saccharopine": -1},
    before: {
      "saccharopine": {"atoms": [7, 8, 9, 10, 11, 12, 1, 2, 3, 4, 5, null, null, 6, null, null, 13, null, null], "changes": {"5": "broken"}, "bonds": [[7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [1, 2], [2, 3], [3, 4], [4, 5], [2, 6], [8, 13]]},
    },
    after: {
      "glu": {"atoms": [1, 2, 3, 4, 5, null, null, 6, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [2, 6]]},
      "aasa": {"atoms": [12, null, 11, 10, 9, 8, 7, 13, null, null], "changes": {"0": "formed"}, "bonds": [[11, 12], [10, 11], [9, 10], [8, 9], [7, 8], [8, 13]]},
    },
  },
  aadat: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/6/1/39.html",
    terms: {"akg": -1, "aminoadipate": -1, "glu": 1, "oxoadipate": 1},
    before: {
      "akg": {"atoms": [null, 8, null, 9, 10, 11, null, 12, null, null], "changes": {"5": "broken"}, "bonds": [[8, 9], [9, 10], [10, 11], [11, 12]]},
      "aminoadipate": {"atoms": [1, 6, 5, 4, 3, 2, null, null, 7, null, null], "changes": {"0": "broken"}, "bonds": [[5, 6], [4, 5], [3, 4], [2, 3], [6, 7]]},
    },
    after: {
      "glu": {"atoms": [1, 11, 10, 9, 8, null, null, 12, null, null], "changes": {"0": "formed"}, "bonds": [[10, 11], [9, 10], [8, 9], [11, 12]]},
      "oxoadipate": {"atoms": [null, 2, null, 3, 4, 5, 6, null, 7, null, null], "changes": {"6": "formed"}, "bonds": [[2, 3], [3, 4], [4, 5], [5, 6], [6, 7]]},
    },
  },
  dhtkd1: {source: "https://www.uniprot.org/uniprotkb/Q96HY7/entry",
    terms: {"co2": 1, "coa": -1, "glutarylcoa": 1, "nad": -1, "nadh": 1, "oxoadipate": -1},
    before: {
      "oxoadipate": {"atoms": [null, 1, null, 2, 3, 4, 5, 6, null, null, null], "changes": {"7": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6]]},
    },
    after: {
      "glutarylcoa": {"atoms": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 5, 6, 4, 3, 2, 1, null, null], "changes": {"47": "formed"}, "bonds": [[5, 6], [4, 5], [3, 4], [2, 3], [1, 2]]},
    },
  },
  gcdh: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/3/8/6.html",
    terms: {"co2": 1, "crotonylCoa": 1, "etf": -1, "etfh2": 1, "glutarylcoa": -1, "h": -1},
    before: {
      "glutarylcoa": {"atoms": [null, 19, null, 20, 21, 22, null, null, 23, 24, null, null, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, null, null, null, 17, 18, 15, 16, 14, 13, 12, 10, 11, 9, 8, 7, 6, 4, 5, 3, 2, 1, null, null, null], "changes": {"52": "broken", "50": "order"}, "bonds": [[19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [34, 36], [36, 37], [37, 38], [38, 39], [29, 40], [40, 41], [40, 42], [42, 43], [43, 44], [17, 19], [17, 18], [15, 17], [15, 16], [14, 15], [13, 14], [12, 13], [10, 12], [10, 11], [9, 10], [8, 9], [7, 8], [6, 7], [4, 6], [4, 5], [3, 4], [1, 2], [27, 42], [30, 39], [33, 39]]},
    },
    after: {
      "crotonylCoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, null, null, 20, 21, 22, null, null, 23, 24, null, null, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, null, null, null], "changes": {"1": "order"}, "bonds": [[1, 2], [3, 4], [4, 5], [4, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [10, 12], [12, 13], [13, 14], [14, 15], [15, 16], [15, 17], [17, 18], [17, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [34, 36], [36, 37], [37, 38], [38, 39], [29, 40], [40, 41], [40, 42], [42, 43], [43, 44], [27, 42], [30, 39], [33, 39]]},
    },
  },
  bckdh_ile: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/2/1/25.html",
    terms: {"co2": 1, "coa": -1, "kmv": -1, "mbcoa": 1, "nad": -1, "nadh": 1},
    before: {
      "kmv": {"atoms": [1, 2, 3, 4, 5, 6, null, null, null], "changes": {"5": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6]]},
    },
    after: {
      "mbcoa": {"atoms": [1, 2, 3, 4, 5, 6, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"5": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6]]},
    },
  },
  acadsbIle: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/3/8/5.html",
    terms: {"etf": -1, "etfh2": 1, "mbcoa": -1, "tigcoa": 1},
    before: {
      "mbcoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, null, null, 21, 22, 23, null, null, 24, 25, null, null, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, null, null, null], "changes": {"1": "order"}, "bonds": [[1, 2], [3, 4], [3, 5], [5, 6], [5, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [11, 13], [13, 14], [14, 15], [15, 16], [16, 17], [16, 18], [18, 19], [18, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [35, 37], [37, 38], [38, 39], [39, 40], [30, 41], [41, 42], [41, 43], [43, 44], [44, 45], [28, 43], [31, 40], [34, 40]]},
    },
    after: {
      "tigcoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, null, null, 21, 22, 23, null, null, 24, 25, null, null, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, null, null, null], "changes": {"1": "order"}, "bonds": [[1, 2], [3, 4], [3, 5], [5, 6], [5, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [11, 13], [13, 14], [14, 15], [15, 16], [16, 17], [16, 18], [18, 19], [18, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [35, 37], [37, 38], [38, 39], [39, 40], [30, 41], [41, 42], [41, 43], [43, 44], [44, 45], [28, 43], [31, 40], [34, 40]]},
    },
  },
  hsdIle: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/1/1/178.html",
    terms: {"h": 1, "kembcoa": 1, "nad": -1, "nadh": 1, "ohmbcoa": -1},
    before: {
      "ohmbcoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, null, null, 22, 23, 24, null, null, 25, 26, null, null, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, null, null, null], "changes": {"1": "order"}, "bonds": [[1, 2], [2, 4], [4, 5], [4, 6], [6, 7], [6, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [12, 14], [14, 15], [15, 16], [16, 17], [17, 18], [17, 19], [19, 20], [19, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [36, 38], [38, 39], [39, 40], [40, 41], [31, 42], [42, 43], [42, 44], [44, 45], [45, 46], [29, 44], [32, 41], [35, 41]]},
    },
    after: {
      "kembcoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, null, null, 22, 23, 24, null, null, 25, 26, null, null, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, null, null, null], "changes": {"1": "order"}, "bonds": [[1, 2], [2, 4], [4, 5], [4, 6], [6, 7], [6, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [12, 14], [14, 15], [15, 16], [16, 17], [17, 18], [17, 19], [19, 20], [19, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [36, 38], [38, 39], [39, 40], [40, 41], [31, 42], [42, 43], [42, 44], [44, 45], [45, 46], [29, 44], [32, 41], [35, 41]]},
    },
  },
  bckdh_val: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/2/1/25.html",
    terms: {"co2": 1, "coa": -1, "isobcoa": 1, "kiv": -1, "nad": -1, "nadh": 1},
    before: {
      "kiv": {"atoms": [null, 1, null, 2, 3, null, null, null], "changes": {"4": "broken"}, "bonds": [[1, 2], [2, 3]]},
    },
    after: {
      "isobcoa": {"atoms": [null, 1, null, 2, 3, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"4": "formed"}, "bonds": [[1, 2], [2, 3]]},
    },
  },
  acadsbVal: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/3/8/5.html",
    terms: {"etf": -1, "etfh2": 1, "isobcoa": -1, "methacoa": 1},
    before: {
      "isobcoa": {"atoms": [null, 1, null, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, null, null, 18, 19, 20, null, null, 21, 22, null, null, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, null, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [2, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [8, 10], [10, 11], [11, 12], [12, 13], [13, 14], [13, 15], [15, 16], [15, 17], [17, 18], [18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [32, 34], [34, 35], [35, 36], [36, 37], [27, 38], [38, 39], [38, 40], [40, 41], [41, 42], [25, 40], [28, 37], [31, 37]]},
    },
    after: {
      "methacoa": {"atoms": [null, 1, null, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, null, null, 18, 19, 20, null, null, 21, 22, null, null, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, null, null, null], "changes": {"0": "order"}, "bonds": [[1, 2], [2, 3], [2, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [8, 10], [10, 11], [11, 12], [12, 13], [13, 14], [13, 15], [15, 16], [15, 17], [17, 18], [18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [32, 34], [34, 35], [35, 36], [36, 37], [27, 38], [38, 39], [38, 40], [40, 41], [41, 42], [25, 40], [28, 37], [31, 37]]},
    },
  },
  hibadh: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/1/1/31.html",
    terms: {"h": 1, "hiba": -1, "mmsaS": 1, "nad": -1, "nadh": 1},
    before: {
      "hiba": {"atoms": [1, 2, 3, 4, 5, null, null], "changes": {"2": "order"}, "bonds": [[1, 2], [2, 3], [2, 5]]},
    },
    after: {
      "mmsaS": {"atoms": [1, 2, 3, 4, 5, null, null], "changes": {"2": "order"}, "bonds": [[1, 2], [2, 3], [2, 5]]},
    },
  },
  mmsaInterconversion: {source: "https://pubmed.ncbi.nlm.nih.gov/4062908/",
    terms: {"mmsa": 1, "mmsaS": -1},
    before: {
      "mmsaS": {"atoms": [1, 2, 3, 4, 5, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [2, 5]]},
    },
    after: {
      "mmsa": {"atoms": [1, 2, 3, 4, 5, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [2, 5]]},
    },
  },
  mmsaHep: {source: "https://pubmed.ncbi.nlm.nih.gov/6418146/",
    terms: {"co2": 1, "coa": -1, "mmsa": -1, "nad": -1, "nadh": 1, "prcoa": 1},
    before: {
      "mmsa": {"atoms": [1, 2, 3, 4, null, null, null], "changes": {"3": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4]]},
    },
    after: {
      "prcoa": {"atoms": [1, 2, 3, 4, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"3": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4]]},
    },
  },
  kbBckdh: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/2/1/25.html",
    terms: {"co2": 1, "coa": -1, "kb": -1, "nad": -1, "nadh": 1, "prcoa": 1},
    before: {
      "kb": {"atoms": [1, 2, 3, 4, null, null, null], "changes": {"3": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4]]},
    },
    after: {
      "prcoa": {"atoms": [1, 2, 3, 4, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"3": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4]]},
    },
  },
  bckdh_leu: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/2/1/25.html",
    terms: {"co2": 1, "coa": -1, "isovcoa": 1, "kic": -1, "nad": -1, "nadh": 1},
    before: {
      "kic": {"atoms": [null, 1, null, 2, 3, 4, null, null, null], "changes": {"5": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4]]},
    },
    after: {
      "isovcoa": {"atoms": [null, 1, null, 2, 3, 4, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"5": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4]]},
    },
  },
  ivd: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/3/8/4.html",
    terms: {"etf": -1, "etfh2": 1, "isovcoa": -1, "mcro": 1},
    before: {
      "isovcoa": {"atoms": [null, 1, null, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, null, 19, 20, 21, null, null, 22, 23, null, null, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, null, null, null], "changes": {"2": "order"}, "bonds": [[2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [9, 11], [11, 12], [12, 13], [13, 14], [14, 15], [14, 16], [16, 17], [16, 18], [18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [33, 35], [35, 36], [36, 37], [37, 38], [28, 39], [39, 40], [39, 41], [41, 42], [42, 43], [26, 41], [29, 38], [32, 38]]},
    },
    after: {
      "mcro": {"atoms": [null, 1, null, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, null, 19, 20, 21, null, null, 22, 23, null, null, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, null, null, null], "changes": {"2": "order"}, "bonds": [[2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [9, 11], [11, 12], [12, 13], [13, 14], [14, 15], [14, 16], [16, 17], [16, 18], [18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [33, 35], [35, 36], [36, 37], [37, 38], [28, 39], [39, 40], [39, 41], [41, 42], [42, 43], [26, 41], [29, 38], [32, 38]]},
    },
  },
  mccc: {source: "https://iubmb.qmul.ac.uk/enzyme/EC6/4/1/4.html",
    terms: {"adp": 1, "atp": -1, "h": 1, "hco3": -1, "mcro": -1, "mgca": 1, "pi": 1},
    before: {
      "mcro": {"atoms": [null, 1, null, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, null, 19, 20, 21, null, null, 22, 23, null, null, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, null, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [9, 11], [11, 12], [12, 13], [13, 14], [14, 15], [14, 16], [16, 17], [16, 18], [18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [33, 35], [35, 36], [36, 37], [37, 38], [28, 39], [39, 40], [39, 41], [41, 42], [42, 43], [26, 41], [29, 38], [32, 38]]},
    },
    after: {
      "mgca": {"atoms": [null, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, null, 19, 20, 21, null, null, 22, 23, null, null, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, null, null, null, null, null, null, null], "changes": {"53": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [9, 11], [11, 12], [12, 13], [13, 14], [14, 15], [14, 16], [16, 17], [16, 18], [18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [33, 35], [35, 36], [36, 37], [37, 38], [28, 39], [39, 40], [39, 41], [41, 42], [42, 43], [26, 41], [29, 38], [32, 38]]},
    },
  },
  auh: {source: "https://iubmb.qmul.ac.uk/enzyme/EC4/2/1/18.html",
    terms: {"h2o": -1, "hmgcoa": 1, "mgca": -1},
    before: {
      "mgca": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, null, null, 20, 21, 22, null, null, 23, 24, null, null, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, null, null, null, 45, 46, null, null], "changes": {"1": "order"}, "bonds": [[1, 2], [3, 4], [4, 5], [4, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [10, 12], [12, 13], [13, 14], [14, 15], [15, 16], [15, 17], [17, 18], [17, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [34, 36], [36, 37], [37, 38], [38, 39], [29, 40], [40, 41], [40, 42], [42, 43], [43, 44], [2, 45], [45, 46], [27, 42], [30, 39], [33, 39]]},
    },
    after: {
      "hmgcoa": {"atoms": [null, 19, null, 20, 21, 22, null, null, 23, 24, null, null, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, null, null, null, 17, 18, 15, 16, 14, 13, 12, 10, 11, 9, 8, 7, 6, 4, 5, 3, 2, 1, null, 45, 46, null, null], "changes": {"52": "formed", "50": "order"}, "bonds": [[19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [34, 36], [36, 37], [37, 38], [38, 39], [29, 40], [40, 41], [40, 42], [42, 43], [43, 44], [17, 19], [17, 18], [15, 17], [15, 16], [14, 15], [13, 14], [12, 13], [10, 12], [10, 11], [9, 10], [8, 9], [7, 8], [6, 7], [4, 6], [4, 5], [3, 4], [1, 2], [2, 45], [45, 46], [27, 42], [30, 39], [33, 39]]},
    },
  },
  bdh: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/1/1/30.html",
    terms: {"acac": -1, "bhb": 1, "h": -1, "nad": 1, "nadh": -1},
    before: {
      "acac": {"atoms": [1, 2, 3, 4, 5, null, null], "changes": {"1": "order"}, "bonds": [[1, 2], [2, 4], [4, 5]]},
    },
    after: {
      "bhb": {"atoms": [1, 2, 3, 4, 5, null, null], "changes": {"1": "order"}, "bonds": [[1, 2], [2, 4], [4, 5]]},
    },
  },
  p5cs: {source: "https://www.uniprot.org/uniprotkb/P54886/entry",
    terms: {"adp": 1, "atp": -1, "glu": -1, "gsa": 1, "h": -1, "nadp": 1, "nadph": -1, "pi": 1},
    before: {
      "glu": {"atoms": [5, 4, 3, 2, 1, null, null, 6, null, null], "changes": {"5": "broken"}, "bonds": [[4, 5], [3, 4], [2, 3], [1, 2], [4, 6]]},
    },
    after: {
      "gsa": {"atoms": [1, null, 2, 3, 4, 5, 6, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [4, 6]]},
    },
  },
  gsaDH: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/2/1/88.html",
    terms: {"glu": 1, "gsa": -1, "h": 2, "h2o": -1, "nad": -1, "nadh": 1},
    before: {
      "gsa": {"atoms": [1, null, 2, 3, 4, 5, 6, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [4, 6]]},
    },
    after: {
      "glu": {"atoms": [5, 4, 3, 2, 1, null, null, 6, null, null], "changes": {"5": "formed"}, "bonds": [[4, 5], [3, 4], [2, 3], [1, 2], [4, 6]]},
    },
  },
  pycr: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/5/1/2.html",
    terms: {"h": -2, "nad": 1, "nadh": -1, "p5c": -1, "pro": 1},
    before: {
      "p5c": {"atoms": [2, 1, null, null, 3, 4, 5, 6], "changes": {"6": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [2, 6]]},
    },
    after: {
      "pro": {"atoms": [null, 1, null, 2, 3, 4, 5, 6], "changes": {"6": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [2, 6]]},
    },
  },
  prolineDH: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/5/5/2.html",
    terms: {"h": 1, "p5c": 1, "pro": -1, "q": -1, "qh2": 1},
    before: {
      "pro": {"atoms": [null, 1, null, 2, 3, 4, 5, 6], "changes": {"6": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [2, 6]]},
    },
    after: {
      "p5c": {"atoms": [2, 1, null, null, 3, 4, 5, 6], "changes": {"6": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [2, 6]]},
    },
  },
  ornTransaminase: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/6/1/13.html",
    terms: {"akg": -1, "glu": 1, "gsa": 1, "orn": -1},
    before: {
      "akg": {"atoms": [null, 8, null, 9, 10, 11, null, 12, null, null], "changes": {"5": "broken"}, "bonds": [[8, 9], [9, 10], [10, 11], [11, 12]]},
      "orn": {"atoms": [1, 2, 3, 4, 5, 6, 7, null, null], "changes": {"0": "broken"}, "bonds": [[2, 3], [3, 4], [4, 5], [5, 6], [5, 7]]},
    },
    after: {
      "glu": {"atoms": [1, 11, 10, 9, 8, null, null, 12, null, null], "changes": {"0": "formed"}, "bonds": [[10, 11], [9, 10], [8, 9], [11, 12]]},
      "gsa": {"atoms": [2, null, 3, 4, 5, 6, 7, null, null], "changes": {"0": "formed"}, "bonds": [[2, 3], [3, 4], [4, 5], [5, 6], [5, 7]]},
    },
  },
  glyk: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/1/30.html",
    terms: {"adp": 1, "atp": -1, "glycerol": -1, "glycerol3p": 1, "h": 1},
    before: {
      "glycerol": {"atoms": [null, null, 1, 2, null, null], "changes": {}, "bonds": [[1, 2]]},
    },
    after: {
      "glycerol3p": {"atoms": [null, null, null, null, null, null, 1, 2, null, null], "changes": {"3": "formed"}, "bonds": [[1, 2]]},
    },
  },
  gpat: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/3/1/15.html",
    terms: {"coa": 1, "glycerol3p": -1, "lpa": 1, "palmcoa": -1},
    before: {
      "palmcoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"16": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
      "glycerol3p": {"atoms": [null, 18, null, null, 19, 20, 21, 22, 23, 24], "changes": {}, "bonds": [[18, 19], [19, 20], [20, 21], [21, 22], [21, 23], [23, 24]]},
    },
    after: {
      "lpa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 24, 23, 21, 22, 20, 19, 18, null, null, null], "changes": {"16": "formed"}, "bonds": [[23, 24], [21, 23], [21, 22], [20, 21], [19, 20], [18, 19], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
  },
  agpat: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/3/1/51.html",
    terms: {"coa": 1, "lpa": -1, "pa": 1, "palmcoa": -1},
    before: {
      "palmcoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"16": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
      "lpa": {"atoms": [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, null, null, null], "changes": {}, "bonds": [[18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [33, 35], [35, 36], [36, 37], [37, 38], [37, 39], [39, 40], [40, 41]]},
    },
    after: {
      "pa": {"atoms": [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 39, 40, 41, null, null, null, 38, 16, 17, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1], "changes": {"26": "formed"}, "bonds": [[18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [33, 35], [35, 36], [36, 37], [37, 39], [39, 40], [40, 41], [37, 38], [16, 17], [15, 16], [14, 15], [13, 14], [12, 13], [11, 12], [10, 11], [9, 10], [8, 9], [7, 8], [6, 7], [5, 6], [4, 5], [3, 4], [2, 3], [1, 2]]},
    },
  },
  pap: {source: "https://iubmb.qmul.ac.uk/enzyme/EC3/1/3/4.html",
    terms: {"dag": 1, "h2o": -1, "pa": -1, "pi": 1},
    before: {
      "pa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, null, null, null, null, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40], "changes": {"21": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [16, 18], [18, 19], [19, 20], [20, 21], [21, 22], [20, 23], [23, 24], [24, 25], [24, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40]]},
    },
    after: {
      "dag": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [16, 18], [18, 19], [19, 20], [20, 21], [21, 22], [20, 23], [23, 24], [24, 25], [24, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40]]},
    },
  },
  dgat: {source: "https://www.aocs.org/resource/mammalian-diacylglycerol-acyltransferases-dgat/",
    terms: {"coa": 1, "dag": -1, "palmcoa": -1, "tag": 1},
    before: {
      "palmcoa": {"atoms": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 39, 38, 37, 36, 34, 35, 33, 32, 31, 29, 30, 27, 28, 1, null, null, 2, 3, 4, null, null, 5, 6, null, null, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, null, null, null], "changes": {"16": "broken"}, "bonds": [[38, 39], [37, 38], [36, 37], [34, 36], [34, 35], [33, 34], [32, 33], [31, 32], [29, 31], [29, 30], [27, 29], [27, 28], [1, 27], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [16, 18], [18, 19], [19, 20], [20, 21], [11, 22], [22, 23], [22, 24], [24, 25], [25, 26], [9, 24], [12, 21], [15, 21]]},
      "dag": {"atoms": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 40, null, null, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58], "changes": {}, "bonds": [[40, 41], [41, 42], [42, 43], [42, 44], [44, 45], [45, 46], [46, 47], [47, 48], [48, 49], [49, 50], [50, 51], [51, 52], [52, 53], [53, 54], [54, 55], [55, 56], [56, 57], [57, 58]]},
    },
    after: {
      "coa": {"atoms": [null, 1, null, 2, 3, 4, null, null, 5, 6, null, null, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, null, null, null, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [16, 18], [18, 19], [19, 20], [20, 21], [11, 22], [22, 23], [22, 24], [24, 25], [25, 26], [1, 27], [27, 28], [27, 29], [29, 30], [29, 31], [31, 32], [32, 33], [33, 34], [34, 35], [34, 36], [36, 37], [37, 38], [38, 39], [9, 24], [12, 21], [15, 21]]},
      "tag": {"atoms": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 40, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58], "changes": {}, "bonds": [[40, 41], [41, 42], [42, 43], [42, 44], [44, 45], [45, 46], [46, 47], [47, 48], [48, 49], [49, 50], [50, 51], [51, 52], [52, 53], [53, 54], [54, 55], [55, 56], [56, 57], [57, 58]]},
    },
  },
  atgl: {source: "https://pubmed.ncbi.nlm.nih.gov/23066022/",
    explicit: true,
    terms: {"dag": 1, "fatty": 1, "h": 1, "h2o": -1, "tag": -1},
    before: {
      "tag": {"atoms": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 1, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 2, 3, null, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18], "changes": {"39": "broken"}, "bonds": [[1, 2], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18]]},
    },
    after: {
      "dag": {"atoms": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 1, 2, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {}, "bonds": [[1, 2]], "structure": "example:dag13", "example": "1,3-dipalmitoylglycerol example"},
      "fatty": {"atoms": [18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, null, null], "changes": {}, "bonds": [[17, 18], [16, 17], [15, 16], [14, 15], [13, 14], [12, 13], [11, 12], [10, 11], [9, 10], [8, 9], [7, 8], [6, 7], [5, 6], [4, 5], [3, 4]]},
    },
  },
  hsl: {source: "https://www.jlr.org/content/57/1/131.full",
    explicit: true,
    terms: {"dag": -1, "fatty": 1, "h": 1, "h2o": -1, "mag": 1},
    before: {
      "dag": {"atoms": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 1, 2, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {}, "bonds": [[1, 2]], "structure": "example:dag13", "example": "1,3-dipalmitoylglycerol example"},
    },
    after: {
      "mag": {"atoms": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 1, 2, null, null], "changes": {}, "bonds": [[1, 2]], "structure": "example:mag3", "example": "3-palmitoyl-sn-glycerol example"},
      "fatty": {"atoms": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {}, "bonds": []},
    },
  },
  mgl: {source: "https://www.jlr.org/content/57/1/131.full",
    explicit: true,
    terms: {"fatty": 1, "glycerol": 1, "h": 1, "h2o": -1, "mag": -1},
    before: {
      "mag": {"atoms": [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, null, null, 1, 2, null, null], "changes": {"16": "broken"}, "bonds": [[3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18], [1, 2]], "structure": "example:mag3", "example": "3-palmitoyl-sn-glycerol example"},
    },
    after: {
      "glycerol": {"atoms": [null, null, 1, 2, null, null], "changes": {}, "bonds": [[1, 2]]},
      "fatty": {"atoms": [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, null], "changes": {}, "bonds": [[3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18]]},
    },
  },
  pcyt1: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/7/15.html",
    terms: {"cdpcholine": 1, "ctp": -1, "h": -1, "phosphocholine": -1, "ppi": 1},
    before: {
      "ctp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, null, null, null, null, null, null, null, null, null, null, null, 12, 13, 14, 15, 16, 17, 18], "changes": {"12": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [8, 12], [12, 13], [12, 14], [14, 15], [5, 16], [16, 17], [16, 18], [2, 18], [6, 14]]},
      "phosphocholine": {"atoms": [null, 19, null, null, 20, 21, 22, 23, null, null, null], "changes": {}, "bonds": [[19, 20], [20, 21], [21, 22], [22, 23]]},
    },
    after: {
      "cdpcholine": {"atoms": [null, 19, null, null, 20, 21, 22, 23, null, null, null, 11, null, null, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 18, 16, 17, 14, 15, 12, 13], "changes": {"10": "formed"}, "bonds": [[19, 20], [20, 21], [21, 22], [22, 23], [10, 11], [9, 10], [8, 9], [7, 8], [6, 7], [5, 6], [4, 5], [3, 4], [2, 3], [1, 2], [2, 18], [16, 18], [16, 17], [6, 14], [14, 15], [12, 14], [12, 13], [8, 12], [5, 16]]},
    },
  },
  ethanolamineKinase: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/1/82.html",
    terms: {"adp": 1, "atp": -1, "ethanolamine": -1, "h": 1, "peth": 1},
    before: {
      "ethanolamine": {"atoms": [1, 2, 3, 4], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4]]},
    },
    after: {
      "peth": {"atoms": [1, 2, 3, 4, null, null, null, null], "changes": {"3": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4]]},
    },
  },
  pcyt2: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/7/14.html",
    terms: {"cdpeth": 1, "ctp": -1, "h": -1, "peth": -1, "ppi": 1},
    before: {
      "ctp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, null, null, null, null, null, null, null, null, null, null, null, 12, 13, 14, 15, 16, 17, 18], "changes": {"12": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [8, 12], [12, 13], [12, 14], [14, 15], [5, 16], [16, 17], [16, 18], [2, 18], [6, 14]]},
      "peth": {"atoms": [19, 20, 21, 22, 23, null, null, null], "changes": {}, "bonds": [[19, 20], [20, 21], [21, 22], [22, 23]]},
    },
    after: {
      "cdpeth": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, null, null, null, 23, null, null, 22, 21, 20, 19, 12, 13, 14, 15, 16, 17, 18], "changes": {"12": "formed"}, "bonds": [[22, 23], [21, 22], [20, 21], [19, 20], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [8, 12], [12, 13], [12, 14], [14, 15], [5, 16], [16, 17], [16, 18], [2, 18], [6, 14]]},
    },
  },
  chpt: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/8/2.html",
    terms: {"cdpcholine": -1, "cmp": 1, "dag": -1, "h": 1, "pc16": 1},
    before: {
      "cdpcholine": {"atoms": [null, 23, null, null, 22, 21, 20, 19, null, null, null, 11, null, null, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 18, 16, 17, 14, 15, 12, 13], "changes": {"9": "broken"}, "bonds": [[22, 23], [21, 22], [20, 21], [19, 20], [10, 11], [9, 10], [8, 9], [7, 8], [6, 7], [5, 6], [4, 5], [3, 4], [2, 3], [1, 2], [2, 18], [16, 18], [16, 17], [6, 14], [14, 15], [12, 14], [12, 13], [8, 12], [5, 16]]},
      "dag": {"atoms": [24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63], "changes": {}, "bonds": [[24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [39, 41], [41, 42], [42, 43], [43, 44], [44, 45], [43, 46], [46, 47], [47, 48], [47, 49], [49, 50], [50, 51], [51, 52], [52, 53], [53, 54], [54, 55], [55, 56], [56, 57], [57, 58], [58, 59], [59, 60], [60, 61], [61, 62], [62, 63]]},
    },
    after: {
      "cmp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, null, null, null, 12, 13, 14, 15, 16, 17, 18], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [8, 12], [12, 13], [12, 14], [14, 15], [5, 16], [16, 17], [16, 18], [2, 18], [6, 14]]},
      "pc16": {"atoms": [24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 19, null, null, 20, 21, 22, 23, null, null, null, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63], "changes": {"21": "formed"}, "bonds": [[24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [39, 41], [41, 42], [42, 43], [43, 44], [44, 45], [19, 20], [20, 21], [21, 22], [22, 23], [43, 46], [46, 47], [47, 48], [47, 49], [49, 50], [50, 51], [51, 52], [52, 53], [53, 54], [54, 55], [55, 56], [56, 57], [57, 58], [58, 59], [59, 60], [60, 61], [61, 62], [62, 63]]},
    },
  },
  ept: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/8/1.html",
    terms: {"cdpeth": -1, "cmp": 1, "dag": -1, "h": 1, "pe16": 1},
    before: {
      "cdpeth": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, null, null, null, 19, null, null, 20, 21, 22, 23, 12, 13, 14, 15, 16, 17, 18], "changes": {"13": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [19, 20], [20, 21], [21, 22], [22, 23], [8, 12], [12, 13], [12, 14], [14, 15], [5, 16], [16, 17], [16, 18], [2, 18], [6, 14]]},
      "dag": {"atoms": [43, 42, 41, 40, 39, 38, 37, 36, 35, 34, 33, 32, 31, 30, 29, 27, 28, 26, 25, 24, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63], "changes": {}, "bonds": [[42, 43], [41, 42], [40, 41], [39, 40], [38, 39], [37, 38], [36, 37], [35, 36], [34, 35], [33, 34], [32, 33], [31, 32], [30, 31], [29, 30], [27, 29], [27, 28], [26, 27], [25, 26], [24, 25], [24, 44], [44, 45], [24, 46], [46, 47], [47, 48], [47, 49], [49, 50], [50, 51], [51, 52], [52, 53], [53, 54], [54, 55], [55, 56], [56, 57], [57, 58], [58, 59], [59, 60], [60, 61], [61, 62], [62, 63]]},
    },
    after: {
      "cmp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, null, null, null, 12, 13, 14, 15, 16, 17, 18], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [8, 12], [12, 13], [12, 14], [14, 15], [5, 16], [16, 17], [16, 18], [2, 18], [6, 14]]},
      "pe16": {"atoms": [24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 19, null, null, 20, 21, 22, 23, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63], "changes": {"21": "formed"}, "bonds": [[24, 25], [25, 26], [26, 27], [27, 28], [27, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [24, 44], [44, 45], [19, 20], [20, 21], [21, 22], [22, 23], [24, 46], [46, 47], [47, 48], [47, 49], [49, 50], [50, 51], [51, 52], [52, 53], [53, 54], [54, 55], [55, 56], [56, 57], [57, 58], [58, 59], [59, 60], [60, 61], [61, 62], [62, 63]]},
    },
  },
  pemt: {source: "https://www.uniprot.org/uniprotkb/Q9UBM1/entry",
    terms: {"h": 3, "pc16": 1, "pe16": -1, "sah": 3, "sam": -3},
    before: {
      "pe16": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, null, null, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [4, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [1, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [1, 28], [28, 29], [29, 30], [29, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45]]},
    },
    after: {
      "pc16": {"atoms": [20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 4, 5, 3, 2, 1, 21, 22, 23, null, null, 24, 25, 26, 27, null, null, null, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45], "changes": {"28": "formed", "29": "formed", "30": "formed"}, "bonds": [[19, 20], [18, 19], [17, 18], [16, 17], [15, 16], [14, 15], [13, 14], [12, 13], [11, 12], [10, 11], [9, 10], [8, 9], [7, 8], [6, 7], [4, 6], [4, 5], [3, 4], [2, 3], [1, 2], [1, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [1, 28], [28, 29], [29, 30], [29, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45]]},
    },
  },
  ptdss1: {source: "https://www.uniprot.org/uniprotkb/P48651/entry",
    terms: {"choline": 1, "pc16": -1, "ps16": 1, "ser": -1},
    before: {
      "pc16": {"atoms": [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, null, null, 4, 3, 2, 1, null, null, null, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45], "changes": {"24": "broken"}, "bonds": [[5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [20, 21], [20, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [3, 4], [2, 3], [1, 2], [24, 28], [28, 29], [29, 30], [29, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45]]},
      "ser": {"atoms": [49, 48, 47, 46, 50, null, null], "changes": {}, "bonds": [[48, 49], [47, 48], [46, 47], [48, 50]]},
    },
    after: {
      "choline": {"atoms": [null, 1, null, null, 2, 3, 4], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4]]},
      "ps16": {"atoms": [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, null, null, 46, 47, 48, 49, 50, null, null, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45], "changes": {"24": "formed"}, "bonds": [[5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [20, 21], [20, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [46, 47], [47, 48], [48, 49], [48, 50], [24, 28], [28, 29], [29, 30], [29, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45]]},
    },
  },
  ptdss2: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/8/29.html",
    terms: {"ethanolamine": 1, "pe16": -1, "ps16": 1, "ser": -1},
    before: {
      "pe16": {"atoms": [24, 23, 22, 20, 21, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 25, 26, 27, null, null, 4, 3, 2, 1, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45], "changes": {"24": "broken"}, "bonds": [[23, 24], [22, 23], [20, 22], [20, 21], [19, 20], [18, 19], [17, 18], [16, 17], [15, 16], [14, 15], [13, 14], [12, 13], [11, 12], [10, 11], [9, 10], [8, 9], [7, 8], [6, 7], [5, 6], [24, 25], [25, 26], [26, 27], [3, 4], [2, 3], [1, 2], [24, 28], [28, 29], [29, 30], [29, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45]]},
      "ser": {"atoms": [49, 48, 47, 46, 50, null, null], "changes": {}, "bonds": [[48, 49], [47, 48], [46, 47], [48, 50]]},
    },
    after: {
      "ethanolamine": {"atoms": [1, 2, 3, 4], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4]]},
      "ps16": {"atoms": [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, null, null, 46, 47, 48, 49, 50, null, null, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45], "changes": {"24": "formed"}, "bonds": [[5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [20, 21], [20, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [46, 47], [47, 48], [48, 49], [48, 50], [24, 28], [28, 29], [29, 30], [29, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45]]},
    },
  },
  cds: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/7/41.html",
    terms: {"cdpdag16": 1, "ctp": -1, "pa": -1, "ppi": 1},
    before: {
      "ctp": {"atoms": [12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, null, null, null, null, null, null, 1, null, null, null, null, 18, 19, 16, 17, 14, 15, 13], "changes": {"12": "broken"}, "bonds": [[11, 12], [10, 11], [9, 10], [8, 9], [7, 8], [6, 7], [5, 6], [4, 5], [3, 4], [2, 3], [5, 18], [18, 19], [16, 18], [16, 17], [8, 14], [14, 15], [13, 14], [11, 13], [7, 16]]},
      "pa": {"atoms": [20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, null, null, null, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60], "changes": {}, "bonds": [[20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [35, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [39, 43], [43, 44], [44, 45], [44, 46], [46, 47], [47, 48], [48, 49], [49, 50], [50, 51], [51, 52], [52, 53], [53, 54], [54, 55], [55, 56], [56, 57], [57, 58], [58, 59], [59, 60]]},
    },
    after: {
      "ppi": {"atoms": [null, null, null, null, 1, null, null, null, null], "changes": {}, "bonds": []},
      "cdpdag16": {"atoms": [20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, null, null, null, 2, null, null, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60], "changes": {"25": "formed"}, "bonds": [[20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [35, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [11, 13], [13, 14], [14, 15], [7, 16], [16, 17], [16, 18], [18, 19], [39, 43], [43, 44], [44, 45], [44, 46], [46, 47], [47, 48], [48, 49], [49, 50], [50, 51], [51, 52], [52, 53], [53, 54], [54, 55], [55, 56], [56, 57], [57, 58], [58, 59], [59, 60], [5, 18], [8, 14]]},
    },
  },
  pis: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/8/11.html",
    terms: {"cdpdag16": -1, "cmp": 1, "inositol": -1, "pi16": 1},
    before: {
      "cdpdag16": {"atoms": [19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, null, null, null, 11, null, null, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 18, 16, 17, 14, 15, 12, 13, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59], "changes": {"24": "broken"}, "bonds": [[19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [34, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [10, 11], [9, 10], [8, 9], [7, 8], [6, 7], [5, 6], [4, 5], [3, 4], [2, 3], [1, 2], [2, 18], [16, 18], [16, 17], [6, 14], [14, 15], [12, 14], [12, 13], [38, 42], [42, 43], [43, 44], [43, 45], [45, 46], [46, 47], [47, 48], [48, 49], [49, 50], [50, 51], [51, 52], [52, 53], [53, 54], [54, 55], [55, 56], [56, 57], [57, 58], [58, 59], [8, 12], [5, 16]]},
      "inositol": {"atoms": [60, 61, 70, 71, 68, 69, 66, 67, 64, 65, 62, 63], "changes": {}, "bonds": [[60, 61], [61, 70], [70, 71], [68, 70], [68, 69], [66, 68], [66, 67], [64, 66], [64, 65], [62, 64], [62, 63], [61, 62]]},
    },
    after: {
      "cmp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, null, null, null, 12, 13, 14, 15, 16, 17, 18], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [8, 12], [12, 13], [12, 14], [14, 15], [5, 16], [16, 17], [16, 18], [2, 18], [6, 14]]},
      "pi16": {"atoms": [19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, null, null, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59], "changes": {"24": "formed"}, "bonds": [[19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [34, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [60, 61], [61, 62], [62, 63], [62, 64], [64, 65], [64, 66], [66, 67], [66, 68], [68, 69], [68, 70], [70, 71], [38, 42], [42, 43], [43, 44], [43, 45], [45, 46], [46, 47], [47, 48], [48, 49], [49, 50], [50, 51], [51, 52], [52, 53], [53, 54], [54, 55], [55, 56], [56, 57], [57, 58], [58, 59], [61, 70]]},
    },
  },
  tamm41: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/7/41.html",
    terms: {"cdpdag16": 1, "ctp": -1, "pa": -1, "ppi": 1},
    before: {
      "ctp": {"atoms": [12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, null, null, null, null, null, null, 1, null, null, null, null, 18, 19, 16, 17, 14, 15, 13], "changes": {"12": "broken"}, "bonds": [[11, 12], [10, 11], [9, 10], [8, 9], [7, 8], [6, 7], [5, 6], [4, 5], [3, 4], [2, 3], [5, 18], [18, 19], [16, 18], [16, 17], [8, 14], [14, 15], [13, 14], [11, 13], [7, 16]]},
      "pa": {"atoms": [20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, null, null, null, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60], "changes": {}, "bonds": [[20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [35, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [39, 43], [43, 44], [44, 45], [44, 46], [46, 47], [47, 48], [48, 49], [49, 50], [50, 51], [51, 52], [52, 53], [53, 54], [54, 55], [55, 56], [56, 57], [57, 58], [58, 59], [59, 60]]},
    },
    after: {
      "ppi": {"atoms": [null, null, null, null, 1, null, null, null, null], "changes": {}, "bonds": []},
      "cdpdag16": {"atoms": [20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, null, null, null, 2, null, null, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60], "changes": {"25": "formed"}, "bonds": [[20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [35, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [11, 13], [13, 14], [14, 15], [7, 16], [16, 17], [16, 18], [18, 19], [39, 43], [43, 44], [44, 45], [44, 46], [46, 47], [47, 48], [48, 49], [49, 50], [50, 51], [51, 52], [52, 53], [53, 54], [54, 55], [55, 56], [56, 57], [57, 58], [58, 59], [59, 60], [5, 18], [8, 14]]},
    },
  },
  pgs1: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/8/5.html",
    terms: {"cdpdag16": -1, "cmp": 1, "glycerol3p": -1, "pgp16": 1},
    before: {
      "cdpdag16": {"atoms": [44, 43, 42, 41, 40, 39, 38, 37, 36, 35, 34, 33, 32, 31, 30, 19, 20, 21, 22, 23, 24, 25, 26, null, null, null, 11, null, null, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 18, 16, 17, 14, 15, 12, 13, 27, 28, 29, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59], "changes": {"24": "broken"}, "bonds": [[43, 44], [42, 43], [41, 42], [40, 41], [39, 40], [38, 39], [37, 38], [36, 37], [35, 36], [34, 35], [33, 34], [32, 33], [31, 32], [30, 31], [19, 30], [19, 20], [19, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [10, 11], [9, 10], [8, 9], [7, 8], [6, 7], [5, 6], [4, 5], [3, 4], [2, 3], [1, 2], [2, 18], [16, 18], [16, 17], [6, 14], [14, 15], [12, 14], [12, 13], [23, 27], [27, 28], [28, 29], [28, 45], [45, 46], [46, 47], [47, 48], [48, 49], [49, 50], [50, 51], [51, 52], [52, 53], [53, 54], [54, 55], [55, 56], [56, 57], [57, 58], [58, 59], [8, 12], [5, 16]]},
      "glycerol3p": {"atoms": [null, 66, null, null, 65, 64, 62, 63, 61, 60], "changes": {}, "bonds": [[65, 66], [64, 65], [62, 64], [62, 63], [61, 62], [60, 61]]},
    },
    after: {
      "cmp": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, null, null, null, 12, 13, 14, 15, 16, 17, 18], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [8, 12], [12, 13], [12, 14], [14, 15], [5, 16], [16, 17], [16, 18], [2, 18], [6, 14]]},
      "pgp16": {"atoms": [19, 20, 21, 22, 23, 24, 25, 26, null, null, 60, 61, 62, 63, 64, 65, 66, null, null, null, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59], "changes": {"9": "formed"}, "bonds": [[19, 20], [19, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [60, 61], [61, 62], [62, 63], [62, 64], [64, 65], [65, 66], [23, 27], [27, 28], [28, 29], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [19, 30], [45, 46], [46, 47], [47, 48], [48, 49], [49, 50], [50, 51], [51, 52], [52, 53], [53, 54], [54, 55], [55, 56], [56, 57], [57, 58], [58, 59], [28, 45]]},
    },
  },
  ptpmt1: {source: "https://iubmb.qmul.ac.uk/enzyme/EC3/1/3/27.html",
    terms: {"h2o": -1, "pg16": 1, "pgp16": -1, "pi": 1},
    before: {
      "pgp16": {"atoms": [16, 17, 18, 19, 20, 21, 22, 23, null, null, 24, 25, 26, 27, 28, 29, null, null, null, null, 30, 31, 32, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47], "changes": {"15": "broken"}, "bonds": [[16, 17], [16, 18], [18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [26, 28], [28, 29], [20, 30], [30, 31], [31, 32], [14, 15], [13, 14], [12, 13], [11, 12], [10, 11], [9, 10], [8, 9], [7, 8], [6, 7], [5, 6], [4, 5], [3, 4], [2, 3], [1, 2], [15, 16], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45], [45, 46], [46, 47], [31, 33]]},
    },
    after: {
      "pg16": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, null, null, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [16, 18], [18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [26, 28], [28, 29], [20, 30], [30, 31], [31, 32], [31, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45], [45, 46], [46, 47]]},
    },
  },
  crls1: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/8/41.html",
    terms: {"cdpdag16": -1, "cl16": 1, "cmp": 1, "pg16": -1},
    before: {
      "cdpdag16": {"atoms": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 1, null, null, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"24": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [10, 12], [12, 13], [13, 14], [6, 15], [15, 16], [15, 17], [17, 18], [4, 17], [7, 13]]},
      "pg16": {"atoms": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 19, 20, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {}, "bonds": [[19, 20]]},
    },
    after: {
      "cmp": {"atoms": [11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, null, null, null, 17, 18, 15, 16, 13, 14, 12], "changes": {}, "bonds": [[10, 11], [9, 10], [8, 9], [7, 8], [6, 7], [5, 6], [4, 5], [3, 4], [2, 3], [1, 2], [4, 17], [17, 18], [15, 17], [15, 16], [7, 13], [13, 14], [12, 13], [10, 12], [6, 15]]},
      "cl16": {"atoms": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 19, 20, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {}, "bonds": [[19, 20]]},
    },
  },
  pisd: {source: "https://iubmb.qmul.ac.uk/enzyme/EC4/1/1/65.html",
    terms: {"co2": 1, "h": -1, "pe16": 1, "ps16": -1},
    before: {
      "ps16": {"atoms": [20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 4, 5, 3, 2, 1, 21, 22, 23, null, null, 24, 25, 26, 27, null, null, null, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45], "changes": {"28": "broken"}, "bonds": [[19, 20], [18, 19], [17, 18], [16, 17], [15, 16], [14, 15], [13, 14], [12, 13], [11, 12], [10, 11], [9, 10], [8, 9], [7, 8], [6, 7], [4, 6], [4, 5], [3, 4], [2, 3], [1, 2], [1, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [1, 28], [28, 29], [29, 30], [29, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45]]},
    },
    after: {
      "pe16": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, null, null, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [4, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [1, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [1, 28], [28, 29], [29, 30], [29, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45]]},
    },
  },
  kdsr: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/1/1/102.html",
    terms: {"h": -1, "ketosphinganine": -1, "nadp": 1, "nadph": -1, "sphinganine": 1},
    before: {
      "ketosphinganine": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21], "changes": {"15": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 18], [18, 19], [18, 20], [20, 21]]},
    },
    after: {
      "sphinganine": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21], "changes": {"15": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 18], [18, 19], [18, 20], [20, 21]]},
    },
  },
  cers: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/3/1/24.html",
    terms: {"coa": 1, "dhcer16": 1, "h": 1, "palmcoa": -1, "sphinganine": -1},
    before: {
      "palmcoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"16": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
      "sphinganine": {"atoms": [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38], "changes": {}, "bonds": [[18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [33, 35], [35, 36], [35, 37], [37, 38]]},
    },
    after: {
      "dhcer16": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 36, 35, 37, 38, 33, 34, 32, 31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18], "changes": {"16": "formed"}, "bonds": [[35, 36], [35, 37], [37, 38], [33, 35], [33, 34], [32, 33], [31, 32], [30, 31], [29, 30], [28, 29], [27, 28], [26, 27], [25, 26], [24, 25], [23, 24], [22, 23], [21, 22], [20, 21], [19, 20], [18, 19], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
  },
  degs: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/14/19/17.html",
    terms: {"cer16": 1, "dhcer16": -1, "h": -1, "h2o": 2, "nad": 1, "nadh": -1, "o2": -1},
    before: {
      "dhcer16": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38], "changes": {"23": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [16, 18], [18, 19], [19, 20], [20, 21], [19, 22], [22, 23], [22, 24], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38]]},
    },
    after: {
      "cer16": {"atoms": [38, 37, 36, 35, 34, 33, 32, 31, 30, 29, 28, 27, 26, 25, 24, 22, 23, 19, 20, 21, 18, 16, 17, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1], "changes": {"13": "order"}, "bonds": [[37, 38], [36, 37], [35, 36], [34, 35], [33, 34], [32, 33], [31, 32], [30, 31], [29, 30], [28, 29], [27, 28], [26, 27], [25, 26], [22, 24], [22, 23], [19, 22], [19, 20], [20, 21], [18, 19], [16, 18], [16, 17], [15, 16], [14, 15], [13, 14], [12, 13], [11, 12], [10, 11], [9, 10], [8, 9], [7, 8], [6, 7], [5, 6], [4, 5], [3, 4], [2, 3], [1, 2]]},
    },
  },
  sgms: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/8/27.html",
    terms: {"cer16": -1, "dag": 1, "pc16": -1, "sm16": 1},
    before: {
      "pc16": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 41, null, null, 42, 43, 44, 45, null, null, null, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40], "changes": {"21": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [16, 18], [18, 19], [19, 20], [20, 21], [21, 22], [41, 42], [42, 43], [43, 44], [44, 45], [20, 23], [23, 24], [24, 25], [24, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40]]},
      "cer16": {"atoms": [46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83], "changes": {}, "bonds": [[46, 47], [47, 48], [48, 49], [49, 50], [50, 51], [51, 52], [52, 53], [53, 54], [54, 55], [55, 56], [56, 57], [57, 58], [58, 59], [59, 60], [60, 61], [61, 62], [61, 63], [63, 64], [64, 65], [63, 66], [66, 67], [67, 68], [67, 69], [69, 70], [70, 71], [71, 72], [72, 73], [73, 74], [74, 75], [75, 76], [76, 77], [77, 78], [78, 79], [79, 80], [80, 81], [81, 82], [82, 83]]},
    },
    after: {
      "dag": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [16, 18], [18, 19], [19, 20], [20, 21], [21, 22], [20, 23], [23, 24], [24, 25], [24, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40]]},
      "sm16": {"atoms": [46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 41, null, null, 42, 43, 44, 45, null, null, null, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83], "changes": {"19": "formed"}, "bonds": [[46, 47], [47, 48], [48, 49], [49, 50], [50, 51], [51, 52], [52, 53], [53, 54], [54, 55], [55, 56], [56, 57], [57, 58], [58, 59], [59, 60], [60, 61], [61, 62], [61, 63], [63, 64], [64, 65], [41, 42], [42, 43], [43, 44], [44, 45], [63, 66], [66, 67], [67, 68], [67, 69], [69, 70], [70, 71], [71, 72], [72, 73], [73, 74], [74, 75], [75, 76], [76, 77], [77, 78], [78, 79], [79, 80], [80, 81], [81, 82], [82, 83]]},
    },
  },
  elovl: {source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3975470/",
    terms: {"co2": 1, "coa": 1, "h": -3, "h2o": 1, "malcoa": -1, "nadp": 2, "nadph": -2, "palmcoa": -1, "stearcoa": 1},
    before: {
      "palmcoa": {"atoms": [8, 7, 6, 5, 4, 3, 2, 16, 15, 14, 13, 12, 11, 10, 9, 1, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"16": "broken", "15": "broken"}, "bonds": [[1, 9], [2, 3], [2, 16], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
      "malcoa": {"atoms": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 20, 17, 19, 18, null, null, null], "changes": {"50": "broken"}, "bonds": [[17, 18], [17, 19], [17, 20]]},
    },
    after: {
      "stearcoa": {"atoms": [8, 7, 6, 5, 4, 3, 2, 16, 15, 14, 13, 12, 11, 10, 9, 1, 18, 17, 19, 20, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"15": "formed"}, "bonds": [[1, 9], [2, 3], [2, 16], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [17, 18], [17, 19], [17, 20]]},
    },
  },
  scd: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/14/19/1.html",
    terms: {"h": -1, "h2o": 2, "nad": 1, "nadh": -1, "o2": -1, "oleoylcoa": 1, "stearcoa": -1},
    before: {
      "stearcoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, null, null, 34, 35, 36, null, null, 37, 38, null, null, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, null, null, null], "changes": {"8": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 19], [18, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [24, 26], [26, 27], [27, 28], [28, 29], [29, 30], [29, 31], [31, 32], [31, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45], [45, 46], [46, 47], [47, 48], [48, 49], [48, 50], [50, 51], [51, 52], [52, 53], [43, 54], [54, 55], [54, 56], [56, 57], [57, 58], [41, 56], [44, 53], [47, 53]]},
    },
    after: {
      "oleoylcoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, null, null, 34, 35, 36, null, null, 37, 38, null, null, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, null, null, null], "changes": {"8": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 19], [18, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [24, 26], [26, 27], [27, 28], [28, 29], [29, 30], [29, 31], [31, 32], [31, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45], [45, 46], [46, 47], [47, 48], [48, 49], [48, 50], [50, 51], [51, 52], [52, 53], [43, 54], [54, 55], [54, 56], [56, 57], [57, 58], [41, 56], [44, 53], [47, 53]]},
    },
  },
  fasProp: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/3/1/85.html",
    terms: {"acp": -1, "coa": 1, "prcoa": -1, "propACP": 1},
    before: {
      "prcoa": {"atoms": [1, 2, 3, 4, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"3": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4]]},
    },
    after: {
      "propACP": {"atoms": [1, 2, 3, 4, null, null], "changes": {"3": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4]]},
    },
  },
  fasAc: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/3/1/85.html",
    terms: {"acacp": 1, "accoa": -1, "acp": -1, "coa": 1},
    before: {
      "accoa": {"atoms": [1, 2, 3, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"2": "broken"}, "bonds": [[1, 2], [2, 3]]},
    },
    after: {
      "acacp": {"atoms": [null, 2, 1, 3, null], "changes": {"0": "formed"}, "bonds": [[1, 2], [2, 3]]},
    },
  },
  fasMal: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/3/1/85.html",
    terms: {"acp": -1, "coa": 1, "malacp": 1, "malcoa": -1},
    before: {
      "malcoa": {"atoms": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 1, 2, 3, 4, null, null], "changes": {"47": "broken"}, "bonds": [[1, 2], [1, 3], [3, 4]]},
    },
    after: {
      "malacp": {"atoms": [null, 1, 2, 3, 4, null, null, null], "changes": {"0": "formed"}, "bonds": [[1, 2], [1, 3], [3, 4]]},
    },
  },
  fasOddRelease15: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/3/1/85.html",
    terms: {"acp": 1, "c15ACP": -1, "h": 1, "h2o": -1, "pentadecanoate": 1},
    before: {
      "c15ACP": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, null, null, null], "changes": {"15": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15]]},
    },
    after: {
      "pentadecanoate": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15]]},
    },
  },
  fasOddRelease17: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/3/1/85.html",
    terms: {"acp": 1, "c17ACP": -1, "h": 1, "h2o": -1, "heptadecanoate": 1},
    before: {
      "c17ACP": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, null, null, null], "changes": {"17": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
    after: {
      "heptadecanoate": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
  },
  fasTE: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/3/1/85.html",
    terms: {"acp": 1, "fatty": 1, "h": 1, "h2o": -1, "palacp": -1},
    before: {
      "palacp": {"atoms": [null, 1, null, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, null], "changes": {"0": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
    },
    after: {
      "fatty": {"atoms": [16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, null, null], "changes": {}, "bonds": [[15, 16], [14, 15], [13, 14], [12, 13], [11, 12], [10, 11], [9, 10], [8, 9], [7, 8], [6, 7], [5, 6], [4, 5], [3, 4], [2, 3], [1, 2]]},
    },
  },
  cpt1: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/3/1/21.html",
    terms: {"carnitine": -1, "coa": 1, "palmcar": 1, "palmcoa": -1},
    before: {
      "palmcoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"16": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
    after: {
      "palmcar": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, null, null, null, null, null, null, null, null, null, null, null], "changes": {"16": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
  },
  cpt2: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/3/1/21.html",
    terms: {"carnitine": 1, "coa": -1, "palmcar": -1, "palmcoa": 1},
    before: {
      "palmcar": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, null, null, null, null, null, null, null, null, null, null, null], "changes": {"16": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
    after: {
      "palmcoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"16": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
  },
  odd15Activation: {source: "https://iubmb.qmul.ac.uk/enzyme/EC6/2/1/3.html",
    terms: {"amp": 1, "atp": -1, "c15Coa": 1, "coa": -1, "pentadecanoate": -1, "ppi": 1},
    before: {
      "pentadecanoate": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15]]},
    },
    after: {
      "c15Coa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"15": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15]]},
    },
  },
  odd15CPT1: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/3/1/21.html",
    terms: {"c15Coa": -1, "carnitine": -1, "coa": 1, "odd15Car": 1},
    before: {
      "c15Coa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"15": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
    },
    after: {
      "odd15Car": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, null, null, null, null, null, null, null, null, null, null, null], "changes": {"15": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
    },
  },
  odd15CPT2: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/3/1/21.html",
    terms: {"c15Coa": 1, "carnitine": 1, "coa": -1, "odd15Car": -1},
    before: {
      "odd15Car": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, null, null, null, null, null, null, null, null, null, null, null], "changes": {"15": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
    },
    after: {
      "c15Coa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"15": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
    },
  },
  odd17Activation: {source: "https://iubmb.qmul.ac.uk/enzyme/EC6/2/1/3.html",
    terms: {"amp": 1, "atp": -1, "c17Coa": 1, "coa": -1, "heptadecanoate": -1, "ppi": 1},
    before: {
      "heptadecanoate": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
    after: {
      "c17Coa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"17": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
    },
  },
  odd17CPT1: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/3/1/21.html",
    terms: {"c17Coa": -1, "carnitine": -1, "coa": 1, "odd17Car": 1},
    before: {
      "c17Coa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"17": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18]]},
    },
    after: {
      "odd17Car": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, null, null, null, null, null, null, null, null, null, null], "changes": {"17": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18]]},
    },
  },
  odd17CPT2: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/3/1/21.html",
    terms: {"c17Coa": 1, "carnitine": 1, "coa": -1, "odd17Car": -1},
    before: {
      "odd17Car": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, null, null, null, null, null, null, null, null, null, null], "changes": {"17": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18]]},
    },
    after: {
      "c17Coa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"17": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18]]},
    },
  },
  pcc: {source: 130,
    terms: {"adp": 1, "atp": -1, "dmmcoa": 1, "h": 1, "hco3": -1, "pi": 1, "prcoa": -1},
    before: {
      "atp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 29, null, null, null, 6, 16, 7, 17], "changes": {"22": "broken"}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
      "hco3": {"atoms": [null, 32, null, null], "changes": {}, "bonds": []},
      "prcoa": {"atoms": [37, 40, 51, 69, 88, 44, 43, 62, 50, 68, 41, 42, 63, 58, 72, 55, 71, 60, null, null, 46, 81, 87, null, null, 84, 86, null, null, 80, 45, 49, 82, 59, 67, 48, 66, 52, 56, 61, 64, 47, 65, 57, 53, 70, 54, 83, 85, null, null, null], "changes": {}, "bonds": [[37, 40], [40, 51], [51, 69], [51, 88], [44, 88], [43, 44], [43, 62], [50, 62], [50, 68], [41, 50], [41, 42], [42, 63], [58, 63], [58, 72], [55, 58], [55, 71], [55, 60], [46, 60], [46, 81], [81, 87], [84, 87], [84, 86], [80, 86], [45, 80], [45, 49], [49, 82], [59, 82], [59, 67], [48, 67], [48, 66], [52, 66], [52, 56], [56, 61], [56, 64], [47, 64], [47, 65], [57, 65], [53, 59], [53, 70], [53, 54], [54, 83], [83, 85], [49, 54], [57, 67], [52, 57]]},
    },
    after: {
      "adp": {"atoms": [11, 8, 12, 2, 13, 9, 5, 14, 3, 15, 10, 26, 4, 1, 25, 30, null, null, 28, 31, null, null, null, 6, 16, 7, 17], "changes": {}, "bonds": [[8, 11], [8, 12], [2, 12], [2, 13], [9, 13], [5, 9], [5, 14], [3, 14], [3, 15], [10, 15], [10, 26], [4, 26], [1, 4], [1, 25], [25, 30], [28, 30], [28, 31], [4, 6], [6, 16], [6, 7], [7, 17], [5, 8], [7, 10], [9, 15]]},
      "dmmcoa": {"atoms": [37, 40, 32, null, null, 51, 69, 88, 44, 43, 62, 50, 68, 41, 42, 63, 58, 72, 55, 71, 60, null, null, 46, 81, 87, null, null, 84, 86, null, null, 80, 45, 49, 82, 59, 67, 48, 66, 52, 56, 61, 64, 47, 65, 57, 53, 70, 54, 83, 85, null, null, null], "changes": {"1": "formed"}, "bonds": [[37, 40], [40, 51], [51, 69], [51, 88], [44, 88], [43, 44], [43, 62], [50, 62], [50, 68], [41, 50], [41, 42], [42, 63], [58, 63], [58, 72], [55, 58], [55, 71], [55, 60], [46, 60], [46, 81], [81, 87], [84, 87], [84, 86], [80, 86], [45, 80], [45, 49], [49, 82], [59, 82], [59, 67], [48, 67], [48, 66], [52, 66], [52, 56], [56, 61], [56, 64], [47, 64], [47, 65], [57, 65], [53, 59], [53, 70], [53, 54], [54, 83], [83, 85], [49, 54], [57, 67], [52, 57]]},
      "pi": {"atoms": [null, 29, null, null, null], "changes": {}, "bonds": []},
    },
  },
  peroxDehydrogenase: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/3/3/6.html",
    terms: {"enoyl16": 1, "o2": -1, "palmcoa": -1, "peroxide": 1},
    before: {
      "palmcoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, null, null, 32, 33, 34, null, null, 35, 36, null, null, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, null, null, null], "changes": {"13": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [15, 16], [16, 17], [16, 18], [18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [22, 24], [24, 25], [25, 26], [26, 27], [27, 28], [27, 29], [29, 30], [29, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45], [45, 46], [46, 47], [46, 48], [48, 49], [49, 50], [50, 51], [41, 52], [52, 53], [52, 54], [54, 55], [55, 56], [39, 54], [42, 51], [45, 51]]},
    },
    after: {
      "enoyl16": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, null, null, 32, 33, 34, null, null, 35, 36, null, null, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, null, null, null], "changes": {"13": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [15, 16], [16, 17], [16, 18], [18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [22, 24], [24, 25], [25, 26], [26, 27], [27, 28], [27, 29], [29, 30], [29, 31], [31, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45], [45, 46], [46, 47], [46, 48], [48, 49], [49, 50], [50, 51], [41, 52], [52, 53], [52, 54], [54, 55], [55, 56], [39, 54], [42, 51], [45, 51]]},
    },
  },
  peroxCatalase: {source: "https://www.ebi.ac.uk/thornton-srv/m-csa/entry/573/",
    explicit: true,
    bondOnly: true,
    terms: {"h2o": 2, "o2": 1, "peroxide": -2},
    before: {
      "peroxide": {"atoms": [null, null], "changes": {"0": "broken"}, "bonds": []},
      "peroxide#2": {"atoms": [null, null], "changes": {"0": "order"}, "bonds": [], "chemical": "peroxide"},
    },
    after: {
      "h2o": {"atoms": [null], "changes": {}, "bonds": []},
      "h2o#2": {"atoms": [null], "changes": {}, "bonds": [], "chemical": "h2o"},
      "o2": {"atoms": [null, null], "changes": {"0": "order"}, "bonds": []},
    },
  },
  peroxHydroxy: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/1/1/35.html",
    terms: {"h": 1, "ketoacyl16": 1, "nad": -1, "nadh": 1, "ohacyl16": -1},
    before: {
      "ohacyl16": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, null, null, 33, 34, 35, null, null, 36, 37, null, null, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, null, null, null], "changes": {"13": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 16], [16, 17], [17, 18], [17, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [23, 25], [25, 26], [26, 27], [27, 28], [28, 29], [28, 30], [30, 31], [30, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45], [45, 46], [46, 47], [47, 48], [47, 49], [49, 50], [50, 51], [51, 52], [42, 53], [53, 54], [53, 55], [55, 56], [56, 57], [40, 55], [43, 52], [46, 52]]},
    },
    after: {
      "ketoacyl16": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, null, null, 33, 34, 35, null, null, 36, 37, null, null, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, null, null, null], "changes": {"13": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 16], [16, 17], [17, 18], [17, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [23, 25], [25, 26], [26, 27], [27, 28], [28, 29], [28, 30], [30, 31], [30, 32], [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45], [45, 46], [46, 47], [47, 48], [47, 49], [49, 50], [50, 51], [51, 52], [42, 53], [53, 54], [53, 55], [55, 56], [56, 57], [40, 55], [43, 52], [46, 52]]},
    },
  },
  peroxMyristateRelease: {source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7829553/",
    terms: {"coa": 1, "h": 1, "h2o": -1, "myrcoa": -1, "myristate": 1},
    before: {
      "myrcoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"14": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14]]},
    },
    after: {
      "myristate": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14]]},
    },
  },
  peroxAcetylRelease: {source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7829553/",
    terms: {"accoa": -1, "acetate": 1, "coa": 1, "h": 1, "h2o": -1},
    before: {
      "accoa": {"atoms": [1, 2, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"2": "broken"}, "bonds": [[1, 2]]},
    },
    after: {
      "acetate": {"atoms": [1, 2, null, null], "changes": {}, "bonds": [[1, 2]]},
    },
  },
  thioSterol: {source: 1535,
    explicit: true,
    terms: {"aacoa": 1, "accoa": -2, "coa": 1},
    before: {
      "accoa": {"atoms": [1, 12, 31, 51, 7, 6, 25, 14, 32, 4, 5, 26, 21, 35, 18, 34, 23, null, null, 9, 44, 50, null, null, 47, 49, null, null, 43, 8, 13, 45, 22, 30, 11, 29, 15, 19, 24, 27, 10, 28, 20, 16, 33, 17, 46, 48, null, null, null], "changes": {"2": "broken"}, "bonds": [[1, 12], [12, 31], [7, 51], [6, 7], [6, 25], [14, 25], [14, 32], [4, 14], [4, 5], [5, 26], [21, 26], [21, 35], [18, 21], [18, 34], [18, 23], [9, 23], [9, 44], [44, 50], [47, 50], [47, 49], [43, 49], [8, 43], [8, 13], [13, 45], [22, 45], [22, 30], [11, 30], [11, 29], [15, 29], [15, 19], [19, 24], [19, 27], [10, 27], [10, 28], [20, 28], [16, 22], [16, 33], [16, 17], [17, 46], [46, 48], [13, 17], [20, 30], [15, 20]]},
      "accoa#2": {"atoms": [52, 63, 82, 102, 58, 57, 76, 65, 83, 55, 56, 77, 72, 86, 69, 85, 74, null, null, 60, 95, 101, null, null, 98, 100, null, null, 94, 59, 64, 96, 73, 81, 62, 80, 66, 70, 75, 78, 61, 79, 71, 67, 84, 68, 97, 99, null, null, null], "changes": {}, "bonds": [[52, 63], [63, 82], [63, 102], [58, 102], [57, 58], [57, 76], [65, 76], [65, 83], [55, 65], [55, 56], [56, 77], [72, 77], [72, 86], [69, 72], [69, 85], [69, 74], [60, 74], [60, 95], [95, 101], [98, 101], [98, 100], [94, 100], [59, 94], [59, 64], [64, 96], [73, 96], [73, 81], [62, 81], [62, 80], [66, 80], [66, 70], [70, 75], [70, 78], [61, 78], [61, 79], [71, 79], [67, 73], [67, 84], [67, 68], [68, 97], [97, 99], [64, 68], [71, 81], [66, 71]], "chemical": "accoa"},
    },
    after: {
      "aacoa": {"atoms": [1, 12, 31, 52, 63, 82, 102, 58, 57, 76, 65, 83, 55, 56, 77, 72, 86, 69, 85, 74, null, null, 60, 95, 101, null, null, 98, 100, null, null, 94, 59, 64, 96, 73, 81, 62, 80, 66, 70, 75, 78, 61, 79, 71, 67, 84, 68, 97, 99, null, null, null], "changes": {"2": "formed"}, "bonds": [[1, 12], [12, 31], [52, 63], [63, 82], [63, 102], [58, 102], [57, 58], [57, 76], [65, 76], [65, 83], [55, 65], [55, 56], [56, 77], [72, 77], [72, 86], [69, 72], [69, 85], [69, 74], [60, 74], [60, 95], [95, 101], [98, 101], [98, 100], [94, 100], [59, 94], [59, 64], [64, 96], [73, 96], [73, 81], [62, 81], [62, 80], [66, 80], [66, 70], [70, 75], [70, 78], [61, 78], [61, 79], [71, 79], [67, 73], [67, 84], [67, 68], [68, 97], [97, 99], [64, 68], [71, 81], [66, 71]]},
      "coa": {"atoms": [null, 23, null, 9, 44, 50, null, null, 47, 49, null, null, 43, 8, 13, 45, 22, 30, 11, 29, 15, 19, 24, 27, 10, 28, 20, 16, 33, 17, 46, 48, null, null, null, 18, 34, 21, 35, 26, 5, 4, 14, 32, 25, 6, 7, 51], "changes": {}, "bonds": [[9, 23], [9, 44], [44, 50], [47, 50], [47, 49], [43, 49], [8, 43], [8, 13], [13, 45], [22, 45], [22, 30], [11, 30], [11, 29], [15, 29], [15, 19], [19, 24], [19, 27], [10, 27], [10, 28], [20, 28], [16, 22], [16, 33], [16, 17], [17, 46], [46, 48], [18, 23], [18, 34], [18, 21], [21, 35], [21, 26], [5, 26], [4, 5], [4, 14], [14, 32], [14, 25], [6, 25], [6, 7], [7, 51], [13, 17], [20, 30], [15, 20]]},
    },
  },
  hmgcr: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/1/1/34.html",
    terms: {"coa": 1, "h": -2, "hmgcoa": -1, "mevalonate": 1, "nadp": 2, "nadph": -2},
    before: {
      "hmgcoa": {"atoms": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 5, 6, 4, 2, 1, 3, 7, 8, null, null], "changes": {"47": "broken", "48": "order"}, "bonds": [[4, 5], [2, 4], [1, 2], [2, 3], [2, 7], [7, 8]]},
    },
    after: {
      "mevalonate": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, null, null], "changes": {"4": "order"}, "bonds": [[1, 2], [2, 3], [2, 4], [4, 5], [2, 7], [7, 8]]},
    },
  },
  mvk: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/1/36.html",
    terms: {"adp": 1, "atp": -1, "h": 1, "mevalonate": -1, "mv5p": 1},
    before: {
      "mevalonate": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [2, 4], [4, 5], [5, 6], [2, 7], [7, 8]]},
    },
    after: {
      "mv5p": {"atoms": [1, 2, 3, 4, 5, 6, null, null, null, null, 7, 8, null, null], "changes": {"5": "formed"}, "bonds": [[1, 2], [2, 3], [2, 4], [4, 5], [5, 6], [2, 7], [7, 8]]},
    },
  },
  pmvk: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/7/4/2.html",
    terms: {"adp": 1, "atp": -1, "mv5p": -1, "mv5pp": 1},
    before: {
      "mv5p": {"atoms": [1, 2, 3, 4, 5, 6, 7, null, null, null, 8, 9, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [2, 4], [4, 5], [5, 6], [6, 7], [2, 8], [8, 9]]},
    },
    after: {
      "mv5pp": {"atoms": [1, 2, 3, 4, 5, 6, 7, null, null, null, null, null, null, null, 8, 9, null, null], "changes": {"9": "formed"}, "bonds": [[1, 2], [2, 3], [2, 4], [4, 5], [5, 6], [6, 7], [2, 8], [8, 9]]},
    },
  },
  mvd: {source: "https://iubmb.qmul.ac.uk/enzyme/EC4/1/1/33.html",
    terms: {"adp": 1, "atp": -1, "co2": 1, "ipp": 1, "mv5pp": -1, "pi": 1},
    before: {
      "mv5pp": {"atoms": [3, 2, null, 4, 5, 6, 7, null, null, 8, 9, null, null, null, 1, null, null, null], "changes": {"1": "broken", "14": "broken", "13": "order"}, "bonds": [[2, 3], [2, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]]},
    },
    after: {
      "ipp": {"atoms": [1, 2, 3, 4, 5, 6, 7, null, null, 8, 9, null, null, null], "changes": {"0": "order"}, "bonds": [[2, 3], [2, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]]},
    },
  },
  gpps: {source: 1762,
    terms: {"dmapp": -1, "gpp": 1, "ipp": -1, "ppi": 1},
    before: {
      "dmapp": {"atoms": [null, 5, null, 3, 4, null, null, null, null, 12, null, null, null, null], "changes": {"4": "broken"}, "bonds": [[3, 5], [3, 4]]},
      "ipp": {"atoms": [15, 19, 16, 17, 18, 25, 28, null, null, 26, 27, null, null, null], "changes": {"0": "order", "2": "order"}, "bonds": [[16, 19], [17, 18], [18, 25], [25, 28], [26, 28], [26, 27]]},
    },
    after: {
      "gpp": {"atoms": [null, 5, null, 3, 4, 15, 19, 16, 17, 18, 25, 28, null, null, 26, 27, null, null, null], "changes": {"4": "formed", "5": "order", "7": "order"}, "bonds": [[3, 5], [3, 4], [16, 19], [17, 18], [18, 25], [25, 28], [26, 28], [26, 27]]},
      "ppi": {"atoms": [null, null, null, null, 12, null, null, null, null], "changes": {}, "bonds": []},
    },
  },
  fpps: {source: 1761,
    terms: {"fpp": 1, "gpp": -1, "ipp": -1, "ppi": 1},
    before: {
      "gpp": {"atoms": [null, 9, null, 5, 4, 6, 10, 3, 7, 8, 16, 19, null, null, 17, 18, null, null, null], "changes": {}, "bonds": [[5, 9], [4, 5], [4, 6], [6, 10], [3, 10], [7, 10], [7, 8], [8, 16], [16, 19], [17, 19], [17, 18]]},
      "ipp": {"atoms": [null, 24, null, 22, 23, null, null, null, null, 31, null, null, null, null], "changes": {"2": "order", "4": "broken"}, "bonds": [[22, 23]]},
    },
    after: {
      "fpp": {"atoms": [null, 24, null, 22, 23, null, 9, null, 5, 4, 6, 10, 3, 7, 8, 16, 19, null, null, 17, 18, null, null, null], "changes": {"2": "order", "4": "formed"}, "bonds": [[22, 23], [5, 9], [4, 5], [4, 6], [6, 10], [3, 10], [7, 10], [7, 8], [8, 16], [16, 19], [17, 19], [17, 18]]},
      "ppi": {"atoms": [null, null, null, null, 31, null, null, null, null], "changes": {}, "bonds": []},
    },
  },
  sqs: {source: "https://www.ebi.ac.uk/thornton-srv/m-csa/entry/264/",
    explicit: true,
    terms: {"fpp": -2, "h": -1, "nadp": 1, "nadph": -1, "ppi": 2, "squalene": 1},
    before: {
      "fpp": {"atoms": [null, 11, null, 6, 4, 8, 13, 2, 10, 5, 9, 12, 1, 7, 3, null, null, null, null, null, null, null, null, null], "changes": {"14": "broken"}, "bonds": [[6, 11], [4, 6], [4, 8], [8, 13], [2, 13], [10, 13], [5, 10], [5, 9], [9, 12], [1, 12], [7, 12], [3, 7]]},
      "fpp#2": {"atoms": [null, 24, null, 19, 17, 21, 26, 15, 23, 18, 22, 25, 14, 20, 16, null, null, null, null, null, null, null, null, null], "changes": {"14": "broken"}, "bonds": [[19, 24], [17, 19], [17, 21], [21, 26], [15, 26], [23, 26], [18, 23], [18, 22], [22, 25], [14, 25], [20, 25], [16, 20]], "chemical": "fpp"},
    },
    after: {
      "squalene": {"atoms": [null, null, null, null, 1, 14, 2, 15, 3, 16, 4, 17, 5, 18, 6, 19, 7, 20, 8, 21, 9, 22, 10, 23, 11, 24, 12, 25, 13, 26], "changes": {"8": "formed"}, "bonds": [[1, 12], [14, 25], [2, 13], [15, 26], [3, 7], [16, 20], [4, 6], [4, 8], [17, 19], [17, 21], [5, 9], [5, 10], [18, 22], [18, 23], [6, 11], [19, 24], [7, 12], [20, 25], [8, 13], [21, 26], [9, 12], [22, 25], [10, 13], [23, 26]]},
    },
  },
  sqle: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/14/14/17.html",
    bondOnly: true,
    terms: {"h": -1, "h2o": 1, "nadp": 1, "nadph": -1, "o2": -1, "oxidosqualene": 1, "squalene": -1},
    before: {
      "squalene": {"atoms": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {}, "bonds": []},
    },
    after: {
      "oxidosqualene": {"atoms": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"28": "order", "29": "formed", "30": "formed"}, "bonds": []},
    },
  },
  lss: {source: "https://www.nature.com/articles/nature02993",
    terms: {"lanosterol": 1, "oxidosqualene": -1},
    before: {
      "oxidosqualene": {"atoms": [null, null, 1, 2, 3, 4, null, null, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27], "changes": {"30": "broken", "2": "broken", "3": "broken", "24": "order", "18": "order", "23": "order"}, "bonds": [[3, 23], [4, 24], [5, 6], [5, 11], [6, 12], [7, 10], [7, 13], [8, 14], [8, 16], [9, 15], [9, 17], [10, 20], [12, 22], [13, 23], [14, 21], [15, 22], [18, 19], [18, 24], [19, 25], [25, 26], [25, 27]]},
    },
    after: {
      "lanosterol": {"atoms": [17, 9, 15, 22, 12, 6, 5, 11, 1, 21, 2, 14, 8, 16, 23, 3, 13, 7, 10, 20, null, null, 24, 4, 18, 19, 25, 27, 26, null, null], "changes": {"31": "formed", "21": "formed", "32": "formed", "33": "formed", "7": "formed", "9": "formed", "30": "order", "8": "order", "13": "order"}, "bonds": [[9, 17], [9, 15], [15, 22], [12, 22], [6, 12], [5, 6], [5, 11], [14, 21], [8, 14], [8, 16], [3, 23], [13, 23], [7, 13], [7, 10], [10, 20], [4, 24], [18, 24], [18, 19], [19, 25], [25, 27], [25, 26]]},
    },
  },
  cyp51: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/14/14/154.html",
    terms: {"formate": 1, "h": -2, "h2o": 4, "lanosterol": -1, "nadp": 3, "nadph": -3, "o2": -3, "sterol29triene": 1},
    before: {
      "lanosterol": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, null, 11, 12, 13, 14, 15, 16, 17, 18, 19, null, null, 20, 21, 22, 23, 24, 25, 26, null, null], "changes": {"9": "broken", "10": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [8, 10], [11, 12], [12, 13], [13, 14], [14, 15], [14, 16], [16, 17], [17, 18], [18, 19], [5, 20], [20, 21], [20, 22], [22, 23], [23, 24], [24, 25], [24, 26], [1, 20], [1, 26], [4, 10], [8, 13]]},
    },
    after: {
      "sterol29triene": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, null, null, 20, 21, 22, 23, 24, 25, 26, null, null], "changes": {"9": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [8, 10], [11, 12], [12, 13], [13, 14], [14, 15], [14, 16], [16, 17], [17, 18], [18, 19], [5, 20], [20, 21], [20, 22], [22, 23], [23, 24], [24, 25], [24, 26], [1, 20], [1, 26], [4, 10], [8, 13]]},
    },
  },
  tm7sf2: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/3/1/70.html",
    terms: {"demethyllanosterol": 1, "h": -1, "nadp": 1, "nadph": -1, "sterol29triene": -1},
    before: {
      "sterol29triene": {"atoms": [19, 18, 17, 16, 15, 14, 13, 11, 12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, null, null, 25, 26, 24, 23, 21, 22, 20, null, null], "changes": {"9": "order"}, "bonds": [[18, 19], [17, 18], [16, 17], [15, 16], [14, 15], [13, 14], [11, 13], [11, 12], [1, 11], [2, 3], [3, 4], [4, 5], [5, 6], [5, 7], [7, 8], [8, 9], [9, 10], [15, 25], [25, 26], [24, 25], [23, 24], [21, 23], [21, 22], [20, 21], [19, 25], [19, 20], [1, 16], [4, 11]]},
    },
    after: {
      "demethyllanosterol": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, null, null, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, null, null, 21, 22, 23, 24, 25, 26], "changes": {"0": "order"}, "bonds": [[2, 3], [3, 4], [4, 5], [5, 6], [5, 7], [7, 8], [8, 9], [9, 10], [4, 11], [11, 12], [11, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [20, 21], [21, 22], [21, 23], [23, 24], [24, 25], [25, 26], [1, 11], [15, 25], [1, 16], [19, 25]]},
    },
  },
  c4demethyl1: {source: "https://iubmb.qmul.ac.uk/enzyme/reaction/terp/ringA.html",
    terms: {"co2": 1, "demethyllanosterol": -1, "h": -3, "h2o": 4, "methylzymosterol": 1, "nad": -1, "nadh": 1, "nadp": 4, "nadph": -4, "o2": -3},
    before: {
      "demethyllanosterol": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, null, null, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, null, null, 21, 22, 23, 24, 25, 26], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [5, 7], [7, 8], [8, 9], [9, 10], [4, 11], [11, 12], [11, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [20, 21], [21, 22], [21, 23], [23, 24], [24, 25], [25, 26], [1, 11], [15, 25], [1, 16], [19, 25]]},
    },
    after: {
      "methylzymosterol": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, null, null, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, null, 21, 22, 23, 24, 25, 26], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [5, 7], [7, 8], [8, 9], [9, 10], [4, 11], [11, 12], [11, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [20, 21], [21, 22], [21, 23], [23, 24], [24, 25], [25, 26], [1, 11], [15, 25], [1, 16], [19, 25]]},
    },
  },
  c4demethyl2: {source: "https://iubmb.qmul.ac.uk/enzyme/reaction/terp/ringA.html",
    terms: {"co2": 1, "h": -3, "h2o": 4, "methylzymosterol": -1, "nad": -1, "nadh": 1, "nadp": 4, "nadph": -4, "o2": -3, "zymosterol": 1},
    before: {
      "methylzymosterol": {"atoms": [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, null, null, 8, 9, 7, 6, 5, 4, 3, 2, 1, 26, null, 24, 25, 23, 22, 20, 21], "changes": {"21": "broken"}, "bonds": [[10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [14, 16], [16, 17], [17, 18], [18, 19], [8, 13], [8, 9], [7, 8], [6, 7], [5, 6], [4, 5], [3, 4], [2, 3], [1, 2], [1, 26], [24, 26], [24, 25], [23, 24], [22, 23], [20, 22], [20, 21], [8, 10], [5, 20], [4, 10], [1, 20]]},
    },
    after: {
      "zymosterol": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, null, null, 20, 21, 22, 23, 24, 25, 26], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [8, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [14, 16], [16, 17], [17, 18], [18, 19], [5, 20], [20, 21], [20, 22], [22, 23], [23, 24], [24, 25], [24, 26], [1, 20], [1, 26], [4, 10], [8, 13]]},
    },
  },
  ebp: {source: "https://iubmb.qmul.ac.uk/enzyme/EC5/3/3/5.html",
    terms: {"dehydrolathosterol": 1, "zymosterol": -1},
    before: {
      "zymosterol": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, null, null, 20, 21, 22, 23, 24, 25, 26], "changes": {"3": "order", "2": "order"}, "bonds": [[1, 2], [2, 3], [5, 6], [6, 7], [7, 8], [8, 9], [8, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [14, 16], [16, 17], [17, 18], [18, 19], [5, 20], [20, 21], [20, 22], [22, 23], [23, 24], [24, 25], [24, 26], [1, 20], [1, 26], [4, 10], [8, 13]]},
    },
    after: {
      "dehydrolathosterol": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, null, null, 20, 21, 22, 23, 24, 25, 26], "changes": {"3": "order", "2": "order"}, "bonds": [[1, 2], [2, 3], [5, 6], [6, 7], [7, 8], [8, 9], [8, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [14, 16], [16, 17], [17, 18], [18, 19], [5, 20], [20, 21], [20, 22], [22, 23], [23, 24], [24, 25], [24, 26], [1, 20], [1, 26], [4, 10], [8, 13]]},
    },
  },
  sc5d: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/14/19/20.html",
    terms: {"dehydrodesmosterol": 1, "dehydrolathosterol": -1, "h": -1, "h2o": 2, "nad": 1, "nadh": -1, "o2": -1},
    before: {
      "dehydrolathosterol": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, null, null, 20, 21, 22, 23, 24, 25, 26], "changes": {"0": "order"}, "bonds": [[2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [8, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [14, 16], [16, 17], [17, 18], [18, 19], [5, 20], [20, 21], [20, 22], [22, 23], [23, 24], [24, 25], [24, 26], [1, 20], [1, 26], [4, 10], [8, 13]]},
    },
    after: {
      "dehydrodesmosterol": {"atoms": [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, null, null, 8, 9, 7, 6, 5, 4, 3, 2, 1, 26, 24, 25, 23, 22, 20, 21], "changes": {"19": "order"}, "bonds": [[10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [14, 16], [16, 17], [17, 18], [18, 19], [8, 13], [8, 9], [7, 8], [6, 7], [5, 6], [4, 5], [3, 4], [2, 3], [1, 26], [24, 26], [24, 25], [23, 24], [22, 23], [20, 22], [20, 21], [8, 10], [5, 20], [4, 10], [1, 20]]},
    },
  },
  dhcr7: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/3/1/21.html",
    terms: {"dehydrodesmosterol": -1, "desmosterol": 1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "dehydrodesmosterol": {"atoms": [17, 18, 19, 20, 21, 22, 23, 24, 25, 26, null, null, 15, 16, 14, 13, 12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], "changes": {"17": "order"}, "bonds": [[17, 18], [18, 19], [19, 20], [20, 21], [21, 22], [21, 23], [23, 24], [24, 25], [25, 26], [15, 20], [15, 16], [14, 15], [13, 14], [12, 13], [1, 12], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [6, 8], [8, 9], [9, 10], [10, 11], [15, 17], [10, 12], [1, 17], [4, 10]]},
    },
    after: {
      "desmosterol": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, null, null], "changes": {"0": "order"}, "bonds": [[2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [6, 8], [8, 9], [9, 10], [10, 11], [10, 12], [12, 13], [13, 14], [14, 15], [15, 16], [15, 17], [17, 18], [18, 19], [19, 20], [20, 21], [21, 22], [21, 23], [23, 24], [24, 25], [25, 26], [1, 12], [15, 20], [1, 17], [4, 10]]},
    },
  },
  dhcr24: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/3/1/72.html",
    terms: {"cholesterol": 1, "desmosterol": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "desmosterol": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, null, null], "changes": {"24": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [6, 8], [8, 9], [9, 10], [10, 11], [10, 12], [12, 13], [13, 14], [14, 15], [15, 16], [15, 17], [17, 18], [18, 19], [19, 20], [20, 21], [21, 22], [21, 23], [23, 24], [24, 25], [1, 12], [15, 20], [1, 17], [4, 10]]},
    },
    after: {
      "cholesterol": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, null, null], "changes": {"24": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [6, 8], [8, 9], [9, 10], [10, 11], [10, 12], [12, 13], [13, 14], [14, 15], [15, 16], [15, 17], [17, 18], [18, 19], [19, 20], [20, 21], [21, 22], [21, 23], [23, 24], [24, 25], [1, 12], [15, 20], [1, 17], [4, 10]]},
    },
  },
  lipa: {source: "https://iubmb.qmul.ac.uk/enzyme/EC3/1/1/13.html",
    terms: {"cholesterol": 1, "cholesterylPalm": -1, "fatty": 1, "h": 1, "h2o": -1},
    before: {
      "cholesterylPalm": {"atoms": [17, 18, 19, 20, 21, 22, 23, 16, null, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, null, null], "changes": {"6": "broken"}, "bonds": [[17, 18], [18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [22, 24], [24, 25], [25, 26], [26, 27], [26, 28], [28, 29], [29, 30], [30, 31], [31, 32], [31, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [37, 39], [39, 40], [40, 41], [41, 42], [17, 28], [31, 36], [17, 33], [20, 26], [15, 16], [14, 15], [13, 14], [12, 13], [11, 12], [10, 11], [9, 10], [8, 9], [7, 8], [6, 7], [5, 6], [4, 5], [3, 4], [2, 3], [1, 2]]},
    },
    after: {
      "fatty": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
      "cholesterol": {"atoms": [17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, null, null], "changes": {}, "bonds": [[17, 18], [18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [22, 24], [24, 25], [25, 26], [26, 27], [26, 28], [28, 29], [29, 30], [30, 31], [31, 32], [31, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [37, 39], [39, 40], [40, 41], [41, 42], [17, 28], [31, 36], [17, 33], [20, 26]]},
    },
  },
  soat: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/3/1/26.html",
    terms: {"cholesterol": -1, "cholesterylPalm": 1, "coa": 1, "palmcoa": -1},
    before: {
      "palmcoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], "changes": {"16": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17]]},
      "cholesterol": {"atoms": [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, null, null], "changes": {}, "bonds": [[18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [23, 25], [25, 26], [26, 27], [27, 28], [27, 29], [29, 30], [30, 31], [31, 32], [32, 33], [32, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [38, 40], [40, 41], [41, 42], [42, 43], [18, 29], [32, 37], [18, 34], [21, 27]]},
    },
    after: {
      "cholesterylPalm": {"atoms": [18, 19, 20, 21, 22, 23, 24, 16, 17, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, null, null], "changes": {"6": "formed"}, "bonds": [[18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [23, 25], [25, 26], [26, 27], [27, 28], [27, 29], [29, 30], [30, 31], [31, 32], [32, 33], [32, 34], [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [38, 40], [40, 41], [41, 42], [42, 43], [18, 29], [32, 37], [18, 34], [21, 27], [16, 17], [15, 16], [14, 15], [13, 14], [12, 13], [11, 12], [10, 11], [9, 10], [8, 9], [7, 8], [6, 7], [5, 6], [4, 5], [3, 4], [2, 3], [1, 2]]},
    },
  },
  ceh: {source: "https://iubmb.qmul.ac.uk/enzyme/EC3/1/1/13.html",
    terms: {"cholesterol": 1, "cholesterylPalm": -1, "fatty": 1, "h": 1, "h2o": -1},
    before: {
      "cholesterylPalm": {"atoms": [17, 18, 19, 20, 21, 22, 23, 16, null, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, null, null], "changes": {"6": "broken"}, "bonds": [[17, 18], [18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [22, 24], [24, 25], [25, 26], [26, 27], [26, 28], [28, 29], [29, 30], [30, 31], [31, 32], [31, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [37, 39], [39, 40], [40, 41], [41, 42], [17, 28], [31, 36], [17, 33], [20, 26], [15, 16], [14, 15], [13, 14], [12, 13], [11, 12], [10, 11], [9, 10], [8, 9], [7, 8], [6, 7], [5, 6], [4, 5], [3, 4], [2, 3], [1, 2]]},
    },
    after: {
      "fatty": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16]]},
      "cholesterol": {"atoms": [17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, null, null], "changes": {}, "bonds": [[17, 18], [18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [22, 24], [24, 25], [25, 26], [26, 27], [26, 28], [28, 29], [29, 30], [30, 31], [31, 32], [31, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 38], [37, 39], [39, 40], [40, 41], [41, 42], [17, 28], [31, 36], [17, 33], [20, 26]]},
    },
  },
  cyp7a1: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/14/14/23.html",
    terms: {"cholesterol": -1, "h": -1, "h2o": 1, "hydroxycholesterol": 1, "nadp": 1, "nadph": -1, "o2": -1},
    before: {
      "cholesterol": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [6, 8], [8, 9], [9, 10], [10, 11], [10, 12], [12, 13], [13, 14], [14, 15], [15, 16], [15, 17], [17, 18], [18, 19], [19, 20], [20, 21], [21, 22], [21, 23], [23, 24], [24, 25], [25, 26], [1, 12], [15, 20], [1, 17], [4, 10]]},
    },
    after: {
      "hydroxycholesterol": {"atoms": [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, null, null, 1, 2, null, 3, 4, 5, 6, 7, 8, 9, 10, 11], "changes": {"18": "formed"}, "bonds": [[12, 13], [13, 14], [14, 15], [15, 16], [15, 17], [17, 18], [18, 19], [19, 20], [20, 21], [21, 22], [21, 23], [23, 24], [24, 25], [25, 26], [1, 17], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [6, 8], [8, 9], [9, 10], [10, 11], [1, 12], [4, 10], [10, 12], [15, 20]]},
    },
  },
  hsd3b7: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/1/1/181.html",
    terms: {"chol7one": 1, "h": 1, "hydroxycholesterol": -1, "nad": -1, "nadh": 1},
    before: {
      "hydroxycholesterol": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, null, null, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27], "changes": {"23": "order", "21": "order", "20": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [4, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [10, 12], [12, 13], [13, 14], [14, 15], [6, 16], [16, 17], [17, 18], [17, 19], [21, 22], [22, 24], [24, 25], [25, 26], [26, 27], [1, 16], [20, 26], [1, 26], [4, 9]]},
    },
    after: {
      "chol7one": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, null, null, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27], "changes": {"23": "order", "21": "order", "20": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [4, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [10, 12], [12, 13], [13, 14], [14, 15], [6, 16], [16, 17], [17, 18], [17, 19], [21, 22], [22, 24], [24, 25], [25, 26], [26, 27], [1, 16], [20, 26], [1, 26], [4, 9]]},
    },
  },
  cyp8b1: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/14/14/139.html",
    terms: {"chol712one": 1, "chol7one": -1, "h": -1, "h2o": 1, "nadp": 1, "nadph": -1, "o2": -1},
    before: {
      "chol7one": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, null, null, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [4, 5], [4, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [10, 12], [12, 13], [13, 14], [14, 15], [6, 16], [16, 17], [17, 18], [17, 19], [19, 20], [20, 21], [21, 22], [22, 23], [22, 24], [24, 25], [25, 26], [26, 27], [1, 16], [20, 26], [1, 26], [4, 9]]},
    },
    after: {
      "chol712one": {"atoms": [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, null, null, 4, 5, 3, null, 2, 1, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27], "changes": {"14": "formed"}, "bonds": [[6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [10, 12], [12, 13], [13, 14], [14, 15], [4, 9], [4, 5], [3, 4], [2, 3], [1, 2], [1, 16], [16, 17], [17, 18], [17, 19], [19, 20], [20, 21], [21, 22], [22, 23], [22, 24], [24, 25], [25, 26], [26, 27], [4, 6], [1, 26], [6, 16], [20, 26]]},
    },
  },
  cholater1: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/3/1/3.html",
    terms: {"bile712ketone": 1, "chol712one": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "chol712one": {"atoms": [15, 16, 17, 18, 19, 20, 21, 22, 23, 24, null, null, 13, 14, 11, 12, 10, 9, 25, 26, 27, 28, 1, 2, 3, 4, 5, 6, 7, 8], "changes": {"22": "order"}, "bonds": [[15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [19, 21], [21, 22], [22, 23], [23, 24], [13, 18], [13, 14], [11, 13], [11, 12], [10, 11], [9, 10], [9, 25], [25, 26], [26, 27], [26, 28], [1, 28], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [13, 15], [7, 9], [15, 25], [1, 7]]},
    },
    after: {
      "bile712ketone": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, null, null, 25, 26, 27, 28], "changes": {"0": "order"}, "bonds": [[2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [11, 13], [13, 14], [13, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [19, 21], [21, 22], [22, 23], [23, 24], [15, 25], [25, 26], [26, 27], [26, 28], [1, 7], [9, 25], [1, 28], [13, 18]]},
    },
  },
  cholater2: {source: "https://reactome.org/content/detail/R-HSA-192036",
    terms: {"bile712ketone": -1, "bile712triol": 1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "bile712ketone": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, null, null, 25, 26, 27, 28], "changes": {"2": "order"}, "bonds": [[1, 2], [2, 3], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [11, 13], [13, 14], [13, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [19, 21], [21, 22], [22, 23], [23, 24], [15, 25], [25, 26], [26, 27], [26, 28], [1, 7], [9, 25], [1, 28], [13, 18]]},
    },
    after: {
      "bile712triol": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, null, null, 25, 26, 27, 28], "changes": {"2": "order"}, "bonds": [[1, 2], [2, 3], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [11, 13], [13, 14], [13, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [19, 21], [21, 22], [22, 23], [23, 24], [15, 25], [25, 26], [26, 27], [26, 28], [1, 7], [9, 25], [1, 28], [13, 18]]},
    },
  },
  cholatecyp27: {source: "https://pubmed.ncbi.nlm.nih.gov/1708392/",
    terms: {"bile712triol": -1, "h": -2, "h2o": 4, "nadp": 3, "nadph": -3, "o2": -3, "thca": 1},
    before: {
      "bile712triol": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, null, null, 25, 26, 27, 28], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [11, 13], [13, 14], [13, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [19, 21], [21, 22], [22, 23], [23, 24], [15, 25], [25, 26], [26, 27], [26, 28], [1, 7], [9, 25], [1, 28], [13, 18]]},
    },
    after: {
      "thca": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, null, null, null, null, 25, 26, 27, 28], "changes": {"25": "formed", "26": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [11, 13], [13, 14], [13, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [19, 21], [21, 22], [22, 23], [23, 24], [15, 25], [25, 26], [26, 27], [26, 28], [1, 7], [9, 25], [1, 28], [13, 18]]},
    },
  },
  cholateactivate: {source: "https://iubmb.qmul.ac.uk/enzyme/EC6/2/1/7.html",
    terms: {"amp": 1, "atp": -1, "coa": -1, "ppi": 1, "thca": -1, "thcaCoa": 1},
    before: {
      "thca": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, null, null, 27, 28, 29, 30], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [11, 13], [13, 14], [13, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [19, 21], [21, 22], [22, 23], [23, 24], [24, 25], [24, 26], [15, 27], [27, 28], [28, 29], [28, 30], [1, 7], [9, 27], [1, 30], [13, 18]]},
    },
    after: {
      "thcaCoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 27, 28, 29, 30], "changes": {"26": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [11, 13], [13, 14], [13, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [19, 21], [21, 22], [22, 23], [23, 24], [24, 25], [24, 26], [15, 27], [27, 28], [28, 29], [28, 30], [1, 7], [9, 27], [1, 30], [13, 18]]},
    },
  },
  cholateacox: {source: "https://reactome.org/content/detail/R-HSA-193368",
    terms: {"o2": -1, "peroxide": 1, "thcaCoa": -1, "thcaEnoyl": 1},
    before: {
      "thcaCoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, null, null, 42, 43, 44, null, null, 45, 46, null, null, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, null, null, null, 67, 68, 69, 70], "changes": {"22": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [11, 13], [13, 14], [13, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [19, 21], [21, 22], [22, 23], [24, 25], [24, 26], [26, 27], [26, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [32, 34], [34, 35], [35, 36], [36, 37], [37, 38], [37, 39], [39, 40], [39, 41], [41, 42], [42, 43], [43, 44], [44, 45], [45, 46], [46, 47], [47, 48], [48, 49], [49, 50], [50, 51], [51, 52], [52, 53], [53, 54], [54, 55], [55, 56], [56, 57], [56, 58], [58, 59], [59, 60], [60, 61], [51, 62], [62, 63], [62, 64], [64, 65], [65, 66], [15, 67], [67, 68], [68, 69], [68, 70], [1, 7], [9, 67], [1, 70], [13, 18], [49, 64], [52, 61], [55, 61]]},
    },
    after: {
      "thcaEnoyl": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, null, null, 42, 43, 44, null, null, 45, 46, null, null, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, null, null, null, 67, 68, 69, 70], "changes": {"22": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [11, 13], [13, 14], [13, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [19, 21], [21, 22], [22, 23], [24, 25], [24, 26], [26, 27], [26, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [32, 34], [34, 35], [35, 36], [36, 37], [37, 38], [37, 39], [39, 40], [39, 41], [41, 42], [42, 43], [43, 44], [44, 45], [45, 46], [46, 47], [47, 48], [48, 49], [49, 50], [50, 51], [51, 52], [52, 53], [53, 54], [54, 55], [55, 56], [56, 57], [56, 58], [58, 59], [59, 60], [60, 61], [51, 62], [62, 63], [62, 64], [64, 65], [65, 66], [15, 67], [67, 68], [68, 69], [68, 70], [1, 7], [9, 67], [1, 70], [13, 18], [49, 64], [52, 61], [55, 61]]},
    },
  },
  cholateshorten: {source: "https://reactome.org/content/detail/R-HSA-193368",
    terms: {"cholateCoa": 1, "coa": -1, "h": 1, "h2o": -1, "nad": -1, "nadh": 1, "prcoa": 1, "thcaEnoyl": -1},
    before: {
      "thcaEnoyl": {"atoms": [44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 2, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, null, 19, 20, 21, null, null, 22, 23, null, null, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, null, null, null, 67, 68, 69, 70], "changes": {"22": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [9, 11], [11, 12], [12, 13], [13, 14], [14, 15], [14, 16], [16, 17], [16, 18], [18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [33, 35], [35, 36], [36, 37], [37, 38], [28, 39], [39, 40], [39, 41], [41, 42], [42, 43], [26, 41], [29, 38], [32, 38], [44, 45], [45, 46], [46, 47], [46, 48], [48, 49], [49, 50], [50, 51], [50, 52], [52, 53], [53, 54], [54, 55], [54, 56], [56, 57], [56, 58], [58, 59], [59, 60], [60, 61], [61, 62], [62, 63], [62, 64], [64, 65], [65, 66], [58, 67], [67, 68], [68, 69], [68, 70], [44, 50], [52, 67], [44, 70], [56, 61]]},
    },
    after: {
      "cholateCoa": {"atoms": [44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 67, 68, 69, 70], "changes": {"23": "formed", "22": "formed"}, "bonds": [[44, 45], [45, 46], [46, 47], [46, 48], [48, 49], [49, 50], [50, 51], [50, 52], [52, 53], [53, 54], [54, 55], [54, 56], [56, 57], [56, 58], [58, 59], [59, 60], [60, 61], [61, 62], [62, 63], [62, 64], [64, 65], [65, 66], [58, 67], [67, 68], [68, 69], [68, 70], [44, 50], [52, 67], [44, 70], [56, 61]]},
      "prcoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, null, 19, 20, 21, null, null, 22, 23, null, null, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, null, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [9, 11], [11, 12], [12, 13], [13, 14], [14, 15], [14, 16], [16, 17], [16, 18], [18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [33, 35], [35, 36], [36, 37], [37, 38], [28, 39], [39, 40], [39, 41], [41, 42], [42, 43], [26, 41], [29, 38], [32, 38]]},
    },
  },
  cholategly: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/3/1/65.html",
    terms: {"cholateCoa": -1, "coa": 1, "gly": -1, "glycholate": 1, "h": 1},
    before: {
      "cholateCoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 25, 26, 27, 28], "changes": {"23": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [11, 13], [13, 14], [13, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [19, 21], [21, 22], [22, 23], [23, 24], [15, 25], [25, 26], [26, 27], [26, 28], [1, 7], [9, 25], [1, 28], [13, 18]]},
      "gly": {"atoms": [29, 30, 31, null, null], "changes": {}, "bonds": [[29, 30], [30, 31]]},
    },
    after: {
      "glycholate": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 29, 30, 31, null, null, 25, 26, 27, 28], "changes": {"23": "formed"}, "bonds": [[29, 30], [30, 31], [1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [11, 13], [13, 14], [13, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [19, 21], [21, 22], [22, 23], [23, 24], [15, 25], [25, 26], [26, 27], [26, 28], [1, 7], [9, 25], [1, 28], [13, 18]]},
    },
  },
  cholatetau: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/3/1/65.html",
    terms: {"cholateCoa": -1, "coa": 1, "h": 1, "taucholate": 1, "taurine": -1},
    before: {
      "cholateCoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 25, 26, 27, 28], "changes": {"23": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [11, 13], [13, 14], [13, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [19, 21], [21, 22], [22, 23], [23, 24], [15, 25], [25, 26], [26, 27], [26, 28], [1, 7], [9, 25], [1, 28], [13, 18]]},
      "taurine": {"atoms": [29, 30, 31, 32, null, null, 33], "changes": {}, "bonds": [[29, 30], [30, 31], [31, 32], [32, 33]]},
    },
    after: {
      "taucholate": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 29, 30, 31, 32, null, null, 33, 25, 26, 27, 28], "changes": {"23": "formed"}, "bonds": [[29, 30], [30, 31], [31, 32], [32, 33], [1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [11, 13], [13, 14], [13, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [19, 21], [21, 22], [22, 23], [23, 24], [15, 25], [25, 26], [26, 27], [26, 28], [1, 7], [9, 25], [1, 28], [13, 18]]},
    },
  },
  cdcar1: {source: "https://iubmb.qmul.ac.uk/enzyme/EC1/3/1/3.html",
    terms: {"bile7ketone": 1, "chol7one": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "chol7one": {"atoms": [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, null, null, 24, 25, 26, 27, 1, 2, 3, 4, 5, 6, 7, 8], "changes": {"21": "order"}, "bonds": [[9, 10], [10, 11], [11, 12], [12, 13], [12, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 19], [18, 20], [20, 21], [21, 22], [22, 23], [14, 24], [24, 25], [25, 26], [25, 27], [1, 27], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [9, 24], [1, 7], [7, 9], [12, 17]]},
    },
    after: {
      "bile7ketone": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, null, null, 24, 25, 26, 27], "changes": {"0": "order"}, "bonds": [[2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [12, 13], [12, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 19], [18, 20], [20, 21], [21, 22], [22, 23], [14, 24], [24, 25], [25, 26], [25, 27], [1, 7], [9, 24], [1, 27], [12, 17]]},
    },
  },
  cdcar2: {source: "https://reactome.org/content/detail/R-HSA-192160",
    terms: {"bile7diol": 1, "bile7ketone": -1, "h": -1, "nadp": 1, "nadph": -1},
    before: {
      "bile7ketone": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, null, null, 24, 25, 26, 27], "changes": {"2": "order"}, "bonds": [[1, 2], [2, 3], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [12, 13], [12, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 19], [18, 20], [20, 21], [21, 22], [22, 23], [14, 24], [24, 25], [25, 26], [25, 27], [1, 7], [9, 24], [1, 27], [12, 17]]},
    },
    after: {
      "bile7diol": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, null, null, 24, 25, 26, 27], "changes": {"2": "order"}, "bonds": [[1, 2], [2, 3], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [12, 13], [12, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 19], [18, 20], [20, 21], [21, 22], [22, 23], [14, 24], [24, 25], [25, 26], [25, 27], [1, 7], [9, 24], [1, 27], [12, 17]]},
    },
  },
  cdcacyp27: {source: "https://pubmed.ncbi.nlm.nih.gov/1708392/",
    terms: {"bile7diol": -1, "dhca": 1, "h": -2, "h2o": 4, "nadp": 3, "nadph": -3, "o2": -3},
    before: {
      "bile7diol": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, null, null, 24, 25, 26, 27], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [12, 13], [12, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 19], [18, 20], [20, 21], [21, 22], [22, 23], [14, 24], [24, 25], [25, 26], [25, 27], [1, 7], [9, 24], [1, 27], [12, 17]]},
    },
    after: {
      "dhca": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, null, null, null, null, 24, 25, 26, 27], "changes": {"24": "formed", "25": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [12, 13], [12, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 19], [18, 20], [20, 21], [21, 22], [22, 23], [14, 24], [24, 25], [25, 26], [25, 27], [1, 7], [9, 24], [1, 27], [12, 17]]},
    },
  },
  cdcaactivate: {source: "https://iubmb.qmul.ac.uk/enzyme/EC6/2/1/7.html",
    terms: {"amp": 1, "atp": -1, "coa": -1, "dhca": -1, "dhcaCoa": 1, "ppi": 1},
    before: {
      "dhca": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, null, null, 26, 27, 28, 29], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [12, 13], [12, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 19], [18, 20], [20, 21], [21, 22], [22, 23], [23, 24], [23, 25], [14, 26], [26, 27], [27, 28], [27, 29], [1, 7], [9, 26], [1, 29], [12, 17]]},
    },
    after: {
      "dhcaCoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 19, 20, 21, 22, 23, 24, 25, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 16, 15, 14, 26, 27, 28, 29], "changes": {"22": "formed"}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [12, 13], [12, 17], [17, 18], [18, 19], [18, 20], [20, 21], [21, 22], [22, 23], [23, 24], [23, 25], [16, 17], [15, 16], [14, 15], [14, 26], [26, 27], [27, 28], [27, 29], [1, 7], [9, 26], [1, 29], [12, 14]]},
    },
  },
  cdcaacox: {source: "https://reactome.org/content/detail/R-HSA-193368",
    terms: {"dhcaCoa": -1, "dhcaEnoyl": 1, "o2": -1, "peroxide": 1},
    before: {
      "dhcaCoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, null, null, 38, 39, 40, null, null, 41, 42, null, null, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, null, null, null, 63, 64, 65, 66, 67, 68, 69], "changes": {"18": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [12, 13], [12, 14], [14, 15], [15, 16], [15, 17], [17, 18], [18, 19], [20, 21], [20, 22], [22, 23], [22, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [28, 30], [30, 31], [31, 32], [32, 33], [33, 34], [33, 35], [35, 36], [35, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45], [45, 46], [46, 47], [47, 48], [48, 49], [49, 50], [50, 51], [51, 52], [52, 53], [52, 54], [54, 55], [55, 56], [56, 57], [47, 58], [58, 59], [58, 60], [60, 61], [61, 62], [14, 63], [63, 64], [64, 65], [65, 66], [66, 67], [67, 68], [67, 69], [1, 7], [9, 66], [1, 69], [12, 65], [45, 60], [48, 57], [51, 57]]},
    },
    after: {
      "dhcaEnoyl": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, null, null, 38, 39, 40, null, null, 41, 42, null, null, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, null, null, null, 63, 64, 65, 66, 67, 68, 69], "changes": {"18": "order"}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [12, 13], [12, 14], [14, 15], [15, 16], [15, 17], [17, 18], [18, 19], [20, 21], [20, 22], [22, 23], [22, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [28, 30], [30, 31], [31, 32], [32, 33], [33, 34], [33, 35], [35, 36], [35, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], [42, 43], [43, 44], [44, 45], [45, 46], [46, 47], [47, 48], [48, 49], [49, 50], [50, 51], [51, 52], [52, 53], [52, 54], [54, 55], [55, 56], [56, 57], [47, 58], [58, 59], [58, 60], [60, 61], [61, 62], [14, 63], [63, 64], [64, 65], [65, 66], [66, 67], [67, 68], [67, 69], [1, 7], [9, 66], [1, 69], [12, 65], [45, 60], [48, 57], [51, 57]]},
    },
  },
  cdcashorten: {source: "https://reactome.org/content/detail/R-HSA-193368",
    terms: {"cdcaCoa": 1, "coa": -1, "dhcaEnoyl": -1, "h": 1, "h2o": -1, "nad": -1, "nadh": 1, "prcoa": 1},
    before: {
      "dhcaEnoyl": {"atoms": [44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 2, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, null, 19, 20, 21, null, null, 22, 23, null, null, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, null, null, null, 63, 64, 65, 66, 67, 68, 69], "changes": {"18": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [9, 11], [11, 12], [12, 13], [13, 14], [14, 15], [14, 16], [16, 17], [16, 18], [18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [33, 35], [35, 36], [36, 37], [37, 38], [28, 39], [39, 40], [39, 41], [41, 42], [42, 43], [26, 41], [29, 38], [32, 38], [44, 45], [45, 46], [46, 47], [46, 48], [48, 49], [49, 50], [50, 51], [50, 52], [52, 53], [53, 54], [54, 55], [55, 56], [55, 57], [57, 58], [58, 59], [58, 60], [60, 61], [61, 62], [57, 63], [63, 64], [64, 65], [65, 66], [66, 67], [67, 68], [67, 69], [44, 50], [52, 66], [44, 69], [55, 65]]},
    },
    after: {
      "cdcaCoa": {"atoms": [44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 63, 64, 65, 66, 67, 68, 69], "changes": {"19": "formed", "18": "formed"}, "bonds": [[44, 45], [45, 46], [46, 47], [46, 48], [48, 49], [49, 50], [50, 51], [50, 52], [52, 53], [53, 54], [54, 55], [55, 56], [55, 57], [57, 58], [58, 59], [58, 60], [60, 61], [61, 62], [57, 63], [63, 64], [64, 65], [65, 66], [66, 67], [67, 68], [67, 69], [44, 50], [52, 66], [44, 69], [55, 65]]},
      "prcoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, null, null, 19, 20, 21, null, null, 22, 23, null, null, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, null, null, null], "changes": {}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [9, 11], [11, 12], [12, 13], [13, 14], [14, 15], [14, 16], [16, 17], [16, 18], [18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], [33, 34], [33, 35], [35, 36], [36, 37], [37, 38], [28, 39], [39, 40], [39, 41], [41, 42], [42, 43], [26, 41], [29, 38], [32, 38]]},
    },
  },
  cdcagly: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/3/1/65.html",
    terms: {"cdcaCoa": -1, "coa": 1, "gly": -1, "glycdca": 1, "h": 1},
    before: {
      "cdcaCoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 21, 22, 23, 24, 25, 26, 27], "changes": {"19": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [12, 13], [12, 14], [14, 15], [15, 16], [15, 17], [17, 18], [18, 19], [19, 20], [14, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [25, 27], [1, 7], [9, 24], [1, 27], [12, 23]]},
      "gly": {"atoms": [28, 29, 30, null, null], "changes": {}, "bonds": [[28, 29], [29, 30]]},
    },
    after: {
      "glycdca": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 23, 22, 21, 14, 15, 16, 17, 18, 19, 20, 28, 29, 30, null, null, 24, 25, 26, 27], "changes": {"22": "formed"}, "bonds": [[28, 29], [29, 30], [1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [12, 13], [12, 23], [22, 23], [21, 22], [14, 21], [14, 15], [15, 16], [15, 17], [17, 18], [18, 19], [19, 20], [23, 24], [24, 25], [25, 26], [25, 27], [1, 7], [9, 24], [1, 27], [12, 14]]},
    },
  },
  cdcatau: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/3/1/65.html",
    terms: {"cdcaCoa": -1, "coa": 1, "h": 1, "taucdca": 1, "taurine": -1},
    before: {
      "cdcaCoa": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 21, 22, 23, 24, 25, 26, 27], "changes": {"19": "broken"}, "bonds": [[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [12, 13], [12, 14], [14, 15], [15, 16], [15, 17], [17, 18], [18, 19], [19, 20], [14, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [25, 27], [1, 7], [9, 24], [1, 27], [12, 23]]},
      "taurine": {"atoms": [28, 29, 30, 31, null, null, 32], "changes": {}, "bonds": [[28, 29], [29, 30], [30, 31], [31, 32]]},
    },
    after: {
      "taucdca": {"atoms": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 23, 22, 21, 14, 15, 16, 17, 18, 19, 20, 28, 29, 30, 31, null, null, 32, 24, 25, 26, 27], "changes": {"22": "formed"}, "bonds": [[28, 29], [29, 30], [30, 31], [31, 32], [1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 12], [12, 13], [12, 23], [22, 23], [21, 22], [14, 21], [14, 15], [15, 16], [15, 17], [17, 18], [18, 19], [19, 20], [23, 24], [24, 25], [25, 26], [25, 27], [1, 7], [9, 24], [1, 27], [12, 14]]},
    },
  },
  gys: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/4/1/11.html",
    explicit: true,
    terms: {"glycogen": 1, "h": 1, "udp": 1, "udpglc": -1},
    before: {
      "glycogen": {"atoms": [101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 201, 202, 203, 204, 205, 207, 208, 209, 210, 211, 212], "changes": {}, "bonds": [[101, 102], [102, 103], [103, 104], [103, 111], [104, 105], [105, 106], [105, 107], [107, 108], [107, 109], [109, 110], [109, 111], [111, 112], [112, 205], [201, 202], [202, 203], [203, 204], [203, 211], [204, 205], [205, 207], [207, 208], [207, 209], [209, 210], [209, 211], [211, 212]], "structure": "fragment:10"},
      "udpglc": {"atoms": [8001, 8002, 302, 8003, 303, 8004, 8005, 311, 8006, 309, 8007, 307, 8008, 305, 8009, 8010, 8011, 301, 8012, 312, 8013, 310, 8014, 308, 8015, null, null, null, null, 8021, 8022, 304, null, 8023, 8025, 8024], "changes": {"26": "broken"}, "bonds": [[301, 302], [302, 303], [303, 304], [303, 311], [304, 305], [305, 307], [307, 308], [307, 309], [309, 310], [309, 311], [311, 312], [8001, 8002], [8001, 8005], [8002, 8011], [8003, 8004], [8003, 8021], [8004, 8006], [8004, 8022], [8005, 8010], [8005, 8012], [8006, 8007], [8006, 8013], [8007, 8008], [8007, 8014], [8008, 8011], [8008, 8022], [8009, 8010], [8009, 8011], [8009, 8015], [8021, 8025], [8023, 8024], [8023, 8025]]},
    },
    after: {
      "glycogen": {"atoms": [101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 201, 202, 203, 204, 205, 207, 208, 209, 210, 211, 212, 301, 302, 303, 304, 305, 307, 308, 309, 310, 311, 312], "changes": {"35": "formed"}, "bonds": [[101, 102], [102, 103], [103, 104], [103, 111], [104, 105], [105, 106], [105, 107], [107, 108], [107, 109], [109, 110], [109, 111], [111, 112], [112, 205], [201, 202], [202, 203], [203, 204], [203, 211], [204, 205], [205, 207], [207, 208], [207, 209], [209, 210], [209, 211], [211, 212], [301, 302], [302, 303], [303, 304], [303, 311], [304, 305], [305, 307], [307, 308], [307, 309], [309, 310], [309, 311], [311, 312]], "structure": "fragment:11"},
      "udp": {"atoms": [8001, 8002, 8003, 8004, 8005, 8006, 8007, 8008, 8009, 8010, 8011, 8012, 8013, 8014, 8015, null, null, null, null, null, 8021, 8022, 8023, 8024, 8025], "changes": {}, "bonds": [[8001, 8002], [8001, 8005], [8002, 8011], [8003, 8004], [8003, 8021], [8004, 8006], [8004, 8022], [8005, 8010], [8005, 8012], [8006, 8007], [8006, 8013], [8007, 8008], [8007, 8014], [8008, 8011], [8008, 8022], [8009, 8010], [8009, 8011], [8009, 8015], [8021, 8025], [8023, 8024], [8023, 8025]]},
    },
  },
  pyg: {source: "https://iubmb.qmul.ac.uk/enzyme/EC2/4/1/1.html",
    explicit: true,
    terms: {"g1p": 1, "glycogen": -1, "pi": -1},
    before: {
      "glycogen": {"atoms": [101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 201, 202, 203, 204, 205, 207, 208, 209, 210, 211, 212, 301, 302, 303, 304, 305, 307, 308, 309, 310, 311, 312], "changes": {"35": "broken"}, "bonds": [[101, 102], [102, 103], [103, 104], [103, 111], [104, 105], [105, 106], [105, 107], [107, 108], [107, 109], [109, 110], [109, 111], [111, 112], [112, 205], [201, 202], [202, 203], [203, 204], [203, 211], [204, 205], [205, 207], [207, 208], [207, 209], [209, 210], [209, 211], [211, 212], [301, 302], [302, 303], [303, 304], [303, 311], [304, 305], [305, 307], [307, 308], [307, 309], [309, 310], [309, 311], [311, 312]], "structure": "fragment:11"},
      "pi": {"atoms": [null, 8101, null, null, null], "changes": {}, "bonds": []},
    },
    after: {
      "glycogen": {"atoms": [101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 201, 202, 203, 204, 205, 207, 208, 209, 210, 211, 212], "changes": {}, "bonds": [[101, 102], [102, 103], [103, 104], [103, 111], [104, 105], [105, 106], [105, 107], [107, 108], [107, 109], [109, 110], [109, 111], [111, 112], [112, 205], [201, 202], [202, 203], [203, 204], [203, 211], [204, 205], [205, 207], [207, 208], [207, 209], [209, 210], [209, 211], [211, 212]], "structure": "fragment:10"},
      "g1p": {"atoms": [null, 8101, null, null, null, 305, 304, 303, 302, 301, 311, 312, 309, 310, 307, 308], "changes": {"4": "formed"}, "bonds": [[301, 302], [302, 303], [303, 304], [303, 311], [304, 305], [305, 307], [307, 308], [307, 309], [309, 310], [309, 311], [311, 312]]},
    },
  },
  gde: {source: "https://iubmb.qmul.ac.uk/enzyme/EC3/2/1/33.html",
    explicit: true,
    terms: {"glc": 1, "glycogen": -1, "h2o": -1},
    before: {
      "glycogen": {"atoms": [101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 201, 202, 203, 204, 205, 207, 208, 209, 210, 211, 212, 301, 302, 303, 304, 305, 307, 308, 309, 310, 311, 312], "changes": {"35": "broken"}, "bonds": [[101, 102], [102, 103], [103, 104], [103, 111], [104, 105], [105, 106], [105, 107], [107, 108], [107, 109], [109, 110], [109, 111], [111, 112], [112, 205], [201, 202], [202, 203], [203, 204], [203, 211], [204, 205], [205, 207], [207, 208], [207, 209], [209, 210], [209, 211], [211, 212], [301, 302], [302, 303], [303, 304], [303, 311], [304, 305], [305, 307], [307, 308], [307, 309], [309, 310], [309, 311], [311, 312]], "structure": "fragment:12"},
    },
    after: {
      "glycogen": {"atoms": [101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 201, 202, 203, 204, 205, 207, 208, 209, 210, 211, 212], "changes": {}, "bonds": [[101, 102], [102, 103], [103, 104], [103, 111], [104, 105], [105, 106], [105, 107], [107, 108], [107, 109], [109, 110], [109, 111], [111, 112], [112, 205], [201, 202], [202, 203], [203, 204], [203, 211], [204, 205], [205, 207], [207, 208], [207, 209], [209, 210], [209, 211], [211, 212]], "structure": "fragment:10"},
      "glc": {"atoms": [301, 302, 303, 304, 305, null, 307, 308, 309, 310, 311, 312], "changes": {}, "bonds": [[301, 302], [302, 303], [303, 304], [303, 311], [304, 305], [305, 307], [307, 308], [307, 309], [309, 310], [309, 311], [311, 312]]},
    },
  },
  satC4Thiolase: {source: 1535,
    explicit: true,
    terms: {"aacoa": -1, "accoa": 2, "coa": -1},
    before: {
      "aacoa": {"atoms": [1, 12, 31, 52, 63, 82, 102, 58, 57, 76, 65, 83, 55, 56, 77, 72, 86, 69, 85, 74, null, null, 60, 95, 101, null, null, 98, 100, null, null, 94, 59, 64, 96, 73, 81, 62, 80, 66, 70, 75, 78, 61, 79, 71, 67, 84, 68, 97, 99, null, null, null], "changes": {"2": "broken"}, "bonds": [[1, 12], [12, 31], [52, 63], [63, 82], [63, 102], [58, 102], [57, 58], [57, 76], [65, 76], [65, 83], [55, 65], [55, 56], [56, 77], [72, 77], [72, 86], [69, 72], [69, 85], [69, 74], [60, 74], [60, 95], [95, 101], [98, 101], [98, 100], [94, 100], [59, 94], [59, 64], [64, 96], [73, 96], [73, 81], [62, 81], [62, 80], [66, 80], [66, 70], [70, 75], [70, 78], [61, 78], [61, 79], [71, 79], [67, 73], [67, 84], [67, 68], [68, 97], [97, 99], [64, 68], [71, 81], [66, 71]]},
      "coa": {"atoms": [null, 23, null, 9, 44, 50, null, null, 47, 49, null, null, 43, 8, 13, 45, 22, 30, 11, 29, 15, 19, 24, 27, 10, 28, 20, 16, 33, 17, 46, 48, null, null, null, 18, 34, 21, 35, 26, 5, 4, 14, 32, 25, 6, 7, 51], "changes": {}, "bonds": [[9, 23], [9, 44], [44, 50], [47, 50], [47, 49], [43, 49], [8, 43], [8, 13], [13, 45], [22, 45], [22, 30], [11, 30], [11, 29], [15, 29], [15, 19], [19, 24], [19, 27], [10, 27], [10, 28], [20, 28], [16, 22], [16, 33], [16, 17], [17, 46], [46, 48], [18, 23], [18, 34], [18, 21], [21, 35], [21, 26], [5, 26], [4, 5], [4, 14], [14, 32], [14, 25], [6, 25], [6, 7], [7, 51], [13, 17], [20, 30], [15, 20]]},
    },
    after: {
      "accoa": {"atoms": [1, 12, 31, 51, 7, 6, 25, 14, 32, 4, 5, 26, 21, 35, 18, 34, 23, null, null, 9, 44, 50, null, null, 47, 49, null, null, 43, 8, 13, 45, 22, 30, 11, 29, 15, 19, 24, 27, 10, 28, 20, 16, 33, 17, 46, 48, null, null, null], "changes": {"2": "formed"}, "bonds": [[1, 12], [12, 31], [7, 51], [6, 7], [6, 25], [14, 25], [14, 32], [4, 14], [4, 5], [5, 26], [21, 26], [21, 35], [18, 21], [18, 34], [18, 23], [9, 23], [9, 44], [44, 50], [47, 50], [47, 49], [43, 49], [8, 43], [8, 13], [13, 45], [22, 45], [22, 30], [11, 30], [11, 29], [15, 29], [15, 19], [19, 24], [19, 27], [10, 27], [10, 28], [20, 28], [16, 22], [16, 33], [16, 17], [17, 46], [46, 48], [13, 17], [20, 30], [15, 20]]},
      "accoa#2": {"atoms": [52, 63, 82, 102, 58, 57, 76, 65, 83, 55, 56, 77, 72, 86, 69, 85, 74, null, null, 60, 95, 101, null, null, 98, 100, null, null, 94, 59, 64, 96, 73, 81, 62, 80, 66, 70, 75, 78, 61, 79, 71, 67, 84, 68, 97, 99, null, null, null], "changes": {}, "bonds": [[52, 63], [63, 82], [63, 102], [58, 102], [57, 58], [57, 76], [65, 76], [65, 83], [55, 65], [55, 56], [56, 77], [72, 77], [72, 86], [69, 72], [69, 85], [69, 74], [60, 74], [60, 95], [95, 101], [98, 101], [98, 100], [94, 100], [59, 94], [59, 64], [64, 96], [73, 96], [73, 81], [62, 81], [62, 80], [66, 80], [66, 70], [70, 75], [70, 78], [61, 78], [61, 79], [71, 79], [67, 73], [67, 84], [67, 68], [68, 97], [97, 99], [64, 68], [71, 81], [66, 71]], "chemical": "accoa"},
    },
  },
};
