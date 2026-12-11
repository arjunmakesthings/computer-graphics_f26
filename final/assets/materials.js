//a list of pre-defined materials.

let Material = {
  gold: {
    amb: [0.3, 0.2, 0.0],
    diff: [0.3, 0.2, 0.0],
    spec: [0.6, 0.4, 0, 20],
  },
  jade: {
    amb: [0.135, 0.2225, 0.1575],
    diff: [0.54, 0.89, 0.63],
    spec: [0.63, 0.72, 0.63, 55],
  },
  silver: {
    amb: [0.2, 0.2, 0.2],
    diff: [0.1, 0.1, 0.1],
    spec: [0.2, 0.2, 0.2, 10],
  },
  red_plastic: {
    amb: [0.2, 0.0, 0.0],
    diff: [0.6, 0.0, 0.0],
    spec: [0.1, 0.1, 0.1, 10],
  },
  blue_plastic: {
    amb: [0.0, 0.0, 0.2],
    diff: [0.0, 0.0, 0.6],
    spec: [0.1, 0.1, 0.1, 10],
  },
  black: {
    amb: [0.0, 0.0, 0.0],
    diff: [0.0, 0.0, 0.0],
    spec: [0.0, 0.0, 0.0, 10],
  },
  rand: {
    amb: [Math.random(), Math.random(), Math.random()],
    diff: [Math.random(), Math.random(), Math.random()],
    spec: [
      Math.random(),
      Math.random(),
      Math.random(),
      10 + Math.random() * (50 - 10),
    ],
  },
  shiny_purp: {
    amb: [0.016283929154731647, 0.08764720756443478, 0.5724935667942093],
    diff: [0.594217449300263, 0.2371095583196372, 0.6086975349351472],
    spec: [
      0.2596312893173689, 0.6473678998769385, 0.2791328272206144,
      50.21349085563028,
    ],
  },
};
