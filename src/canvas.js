const $ = (x) => document.getElementById(x),
  W = 887,
  H = 1774,
  photos = {},
  clamp = (v, l = 0, h = 1) => Math.max(l, Math.min(h, v)),
  copy = (x) => JSON.parse(JSON.stringify(x));
function sheet(w = W, h = H) {
  let c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}
const context = (c) => c.getContext("2d", { willReadFrequently: true });
function line(g, path, c, w = 1, d = []) {
  g.strokeStyle = c;
  g.lineWidth = w;
  g.setLineDash(d);
  g.stroke(new Path2D(path));
  g.setLineDash([]);
}
function dot(g, x, y, r, c) {
  g.fillStyle = c;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
}
function grad(g, y1, y2, stops) {
  let l = g.createLinearGradient(0, y1, 0, y2);
  stops.forEach(([n, c]) => l.addColorStop(n, c));
  return l;
}
const dyeTones = [
  null,
  [10, 17, 31],
  [71, 35, 17],
  [77, 30, 30],
  [102, 73, 51],
  [61, 54, 72],
];
const iris = ["#553b2e", "#ba8151", "#a7906b", "#829392", "#829db7", "#a788ac"];
const rouge = [null, "#eb6366", "#cc274e", "#9b163a", "#c36438", "#984b79"];
function stone(g, x, y, r, c = "#e6f0ff", shape = 0) {
  g.save();
  g.translate(x, y);
  if (shape) {
    g.scale(0.86, 1.27);
    g.rotate(0.55);
  }
  let glow = g.createRadialGradient(-r * 0.33, -r * 0.48, r * 0.05, 0, 0, r);
  for (let [t, v] of [
    [0, "#fff"],
    [0.22, "#fffdf8"],
    [0.43, c],
    [0.79, c],
    [0.91, "#705f5c"],
    [1, "#ffe5b9"],
  ])
    glow.addColorStop(t, v);
  dot(g, 0, 0, r, glow);
  g.restore();
}
function thread(g, d, w, gold, step = 0, col, r = 2.45) {
  let base = gold ? "#835121" : "#605664",
    metal = gold ? "#ffe2a1" : "#f3f5ff";
  g.save();
  g.lineCap = "round";
  g.lineJoin = "round";
  g.translate(0.38, 0.94);
  line(g, d, "#30160f63", w + 1.1);
  g.translate(-0.38, -0.94);
  line(g, d, base, w + 0.52);
  line(g, d, metal, w, [w * 1.24, 0.71]);
  line(g, d, "#ffffffd1", w * 0.68, [w * 0.65, 3.1]);
  if (step) {
    let curve = document.createElementNS("http://www.w3.org/2000/svg", "path");
    curve.setAttribute("d", d);
    let len = curve.getTotalLength(),
      num = Math.max(1, Math.round(len / step));
    for (let j = 0; j < num; j++) {
      let p = curve.getPointAtLength(((j + 0.5) * len) / num);
      stone(g, p.x, p.y, r, col);
    }
  }
  g.restore();
}
