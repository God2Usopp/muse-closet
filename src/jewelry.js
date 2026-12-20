const metals = [
  ["#332d30", "#79737a", "#bcc1ce", "#f9f9ff", "#fffffc", "#8b7669"],
  ["#603017", "#ab6132", "#e8ad63", "#ffdda0", "#fffbda", "#995127"],
  ["#51231e", "#aa5049", "#eb9b87", "#ffd5c2", "#fff6e2", "#9a6058"],
];
const gems = [
  ["#383640", "#ced0da", "#f7f6ff"],
  ["#0a1527", "#22679e", "#9cddff"],
  ["#6b4a17", "#ffca52", "#fff1b4"],
  ["#811f49", "#ea77a6", "#ffdfec"],
  ["#0f0b12", "#403e4e", "#a8b4bf"],
  ["#05251c", "#138d6b", "#b9ffea"],
  ["#4d061a", "#cd113b", "#ff9195"],
  ["#926c61", "#f9e7da", "#fffafa"],
];
const decorCache = new Map();
function ornaments(a, foot) {
  const i = foot ? a.ankle : a.chain;
  if (!i) return null;
  const tag = foot ? "a" + i : "c" + i;
  if (decorCache.has(tag)) return decorCache.get(tag);
  const [x0, y0, w, h, factor] = foot
    ? [544, 1440, 180, 239, 6]
    : [151, 279, 388, 420, 4];
  const canvas = sheet(w * factor, h * factor),
    u = context(canvas);
  u.scale(factor, factor);
  u.translate(-x0, -y0);
  let seed = 555 * i;
  const rand = () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  const metal = metals[i === 4 ? 2 : [3, 6, 7].includes(i) ? 1 : 0],
    jewel = gems[i - 1];
  const size = foot ? 0.82 : 1;
  function glint(x, y, r) {
    u.save();
    u.translate(x, y);
    u.rotate(-0.2);
    let z = u.createRadialGradient(0, 0, 0, 0, 0, r);
    z.addColorStop(0, "#fff");
    z.addColorStop(0.22, "#ffffffd4");
    z.addColorStop(0.68, "#fff3df26");
    z.addColorStop(1, "#fff0");
    u.globalCompositeOperation = "screen";
    dot(u, 0, 0, r, z);
    u.fillStyle = "#fffffff0";
    u.beginPath();
    u.moveTo(0, -r);
    u.lineTo(0.11 * r, -0.11 * r);
    u.lineTo(0.82 * r, 0);
    u.lineTo(0.11 * r, 0.11 * r);
    u.lineTo(0, r);
    u.lineTo(-0.11 * r, 0.11 * r);
    u.lineTo(-0.82 * r, 0);
    u.lineTo(-0.11 * r, -0.11 * r);
    u.fill();
    u.restore();
  }
  function circle(r, c) {
    dot(u, 0, 0, r, c);
  }
  function metalLight(x, r) {
    let q = u.createLinearGradient(x - r, -r, x + r, r);
    [0, 3, 4, 2, 1, 5, 0, 2, 4, 1].forEach((t, n) =>
      q.addColorStop(n / 9, metal[t]),
    );
    return q;
  }
  function setting(x, y, r, type = "gem", palette = jewel, angle = 0) {
    u.save();
    u.translate(x, y);
    u.rotate(angle);
    if (type === "pearl") {
      let p = u.createRadialGradient(r * 0.39, -r * 0.47, r * 0.02, 0, 0, r);
      [
        "#ffffff",
        "#fffbf8",
        "#fff3e2",
        "#d4c0b8",
        "#95796e",
        "#dec7bb",
      ].forEach((c, n) => p.addColorStop([0, 0.14, 0.34, 0.72, 0.91, 1][n], c));
      circle(r, p);
      dot(u, r * 0.4, -r * 0.5, r * 0.15, "#fff");
      u.restore();
      return;
    }
    if (type === "drop") u.scale(0.83, 1.32);
    if (type === "oval") u.scale(0.86, 1.13);
    if (type === "leaf") u.scale(0.5, 1.24);
    circle(r * 1.13, metal[0]);
    circle(r * 1.065, metalLight(0, r));
    if (type === "bead") {
      dot(u, r * 0.33, -r * 0.35, r * 0.33, metal[4]);
      u.restore();
      return;
    }
    circle(r * 0.83, palette[0]);
    let n = 10,
      phase = rand() * 0.7;
    function v(j, rad) {
      let a = phase + (j * 2 * Math.PI) / n;
      return [r * rad * Math.cos(a), r * rad * Math.sin(a)];
    }
    function facet(A, B, C, col) {
      u.beginPath();
      u.moveTo(...A);
      u.lineTo(...B);
      u.lineTo(...C);
      u.closePath();
      u.fillStyle = col;
      u.fill();
    }
    for (let j = 0; j < n; j++) {
      let a = v(j, 0.87),
        b = v(j + 1, 0.87),
        c = v(j + 0.5, 0.42),
        d = v(j + 1.5, 0.42);
      let l = rand();
      facet(
        a,
        b,
        c,
        l > 0.88
          ? "#fff"
          : l > 0.61
            ? palette[2]
            : l > 0.22
              ? palette[1]
              : palette[0],
      );
      facet(b, c, d, j % 4 === 2 ? palette[2] : palette[0]);
      facet([0, 0], c, d, j < 4 ? palette[0] : palette[1]);
    }
    for (let j = 0; j < 4; j++) {
      let [x, y] = v(j * 2.5, 0.92);
      dot(u, x, y, r * 0.125, metal[3]);
    }
    dot(u, r * 0.3, -r * 0.38, r * 0.14, "#fff");
    u.restore();
  }
  function chain(
    d,
    weight = 1,
    step = 0,
    r = 1.5,
    type = "gem",
    palette = jewel,
  ) {
    let p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", d);
    const len = p.getTotalLength(),
      k = weight * size;
    const count = Math.ceil(len / (k * 1.96));
    let xy = p.getPointAtLength(0);
    u.save();
    u.lineCap = "round";
    for (let j = 1; j <= count; j++) {
      let pt = p.getPointAtLength((len * j) / count);
      if (Math.hypot(pt.x - xy.x, pt.y - xy.y) > 4 * k) {
        xy = pt;
        continue;
      }
      let angle = Math.atan2(pt.y - xy.y, pt.x - xy.x);
      u.save();
      u.translate((pt.x + xy.x) * 0.5, (pt.y + xy.y) * 0.5);
      u.rotate(angle);
      let ry = k * (j % 2 ? 0.48 : 0.22),
        rx = k * 1.17;
      u.beginPath();
      u.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      u.strokeStyle = metal[0];
      u.lineWidth = k * 0.59;
      u.stroke();
      u.strokeStyle = metal[j % 2 ? 2 : 1];
      u.lineWidth = k * 0.39;
      u.stroke();
      let theta = -angle - 1.02 + (rand() - 0.5) * 1.2;
      u.beginPath();
      u.ellipse(0, 0, rx, ry, 0, theta - 0.8, theta + 1.05);
      u.strokeStyle = metal[rand() > 0.3 ? 4 : 3];
      u.lineWidth = k * 0.46;
      u.stroke();
      if (j % 3 === 0) dot(u, rx * 0.58, ry * 0.72, k * 0.19, metal[3]);
      u.restore();
      xy = pt;
    }
    if (step) {
      let n = Math.max(1, Math.round(len / step));
      for (let j = 0; j < n; j++) {
        let a = p.getPointAtLength((len * (j + 0.5)) / n);
        setting(a.x, a.y, r * size, type, palette);
      }
    }
    u.restore();
  }
  function charm(x, y, r, type = "drop", spark = false) {
    r *= size;
    setting(x, y, r, type);
    if (r > 3.55)
      for (let j = 0; j < 14; j++) {
        let angle = (j * 2 * Math.PI) / 14;
        setting(
          x + Math.cos(angle) * r * (type === "drop" ? 1.06 : 1.21),
          y + Math.sin(angle) * r * (type === "drop" ? 1.61 : 1.21),
          r * 0.139,
          "gem",
          gems[0],
        );
      }
    if (spark) glint(x + r * 0.44, y - r * 0.6, Math.max(3, r * 1.45));
  }
  function butterfly(x, y, r) {
    for (let s of [-1, 1]) {
      setting(x + s * r * 0.63, y - r * 0.5, r * 0.94, "leaf", jewel, s * 0.74);
      setting(
        x + s * r * 0.48,
        y + r * 0.55,
        r * 0.6,
        "leaf",
        jewel,
        -s * 0.77,
      );
    }
    setting(x, y, r * 0.37, "oval", gems[0]);
    glint(x + r * 0.83, y - r * 0.84, r * 1.1);
  }
  if (!foot) {
    let collar = "M296 309 Q331 345 374 304";
    if (i === 8) {
      chain(collar, 1, 4.4, 2.12, "pearl");
      chain("M296 316Q334 364 372 312", 0.66, 6.4, 1.7, "pearl");
      chain(
        "M195 345 Q252 425 335 345 Q416 430 486 358",
        0.75,
        5.05,
        2.38,
        "pearl",
      );
      chain(
        "M182 350 Q241 455 337 347 Q434 459 498 363",
        0.65,
        6.2,
        1.45,
        "pearl",
      );
      chain("M265 349 Q340 497 425 351", 1, 5.85, 2.72, "pearl");
      charm(341, 423, 4, "drop", true);
    } else if (i === 5 || i === 1) {
      chain(collar, 1.6, 3.3, 1.42);
      chain("M296 313 Q333 358 372 310", 0.82, 13, 1.3);
      chain("M173 365 Q233 401 335 334 Q427 403 512 380", 0.9, 23, 1.5);
      chain("M208 344 Q265 444 335 334 Q429 440 483 357", 0.87, 23, 1.85);
      chain("M254 349 Q289 421 354 437 Q416 408 441 353", 0.74, 16, 1.7);
      chain("M336 335 Q342 382 354 437 L358 460", 0.85, 20, 1.8);
      chain(
        "M336 335 Q296 370 308 417 M336 335 Q389 369 390 415",
        0.69,
        20,
        1.32,
      );
      charm(335, 336, 4.75, "oval", true);
      for (let [x, y] of [
        [229, 383],
        [448, 390],
        [308, 417],
        [391, 416],
        [358, 460],
      ])
        charm(x, y + 2, 2.55);
      if (i === 5)
        chain("M233 347Q307 495 355 437Q413 478 466 354", 0.72, 7, 1.22);
    } else {
      chain(
        collar,
        0.97,
        i === 4 ? 5 : 14,
        i === 4 ? 1.42 : 1.03,
        i === 4 ? "pearl" : "bead",
      );
      chain("M295 321 Q331 378 379 315", 0.81);
      chain("M334 345 Q345 390 368 461", 0.87, 22, 1.55);
      chain("M263 349 Q329 383 368 461 Q399 388 431 351", 0.95, 20, 1.36);
      chain(
        "M238 347 C232 395 218 497 268 533 Q316 562 370 496 Q416 558 464 525 C495 499 483 404 458 354",
        1.1,
        23,
        1.65,
      );
      chain("M368 461L370 496", 1.03, 9, 1.45);
      charm(333, 345, 2.95);
      charm(368, 461, 5.12, "drop", true);
      charm(370, 496, 3.46, "oval");
      if (i === 3 || i === 4) {
        chain("M246 510 Q302 606 371 514 Q443 593 479 502", 0.81, 17, 1.2);
        chain("M370 496L374 581", 0.77, 15, 1.9);
        if (i === 4) butterfly(372, 546, 5.3);
        else
          for (let j = -2; j <= 2; j++) {
            let x = 374 + j * 5,
              y = 579 - 6 * Math.abs(j);
            chain("M374 537 L" + x + " " + y, 0.57);
            charm(x, y, 1.68);
          }
      }
      if (i === 6 || i === 7) {
        chain(
          "M370 496 Q367 569 398 643 M302 620 Q350 656 398 643 Q469 633 499 604",
          1,
          28,
          1.55,
        );
        chain("M304 635 Q352 689 398 643 Q470 669 500 607", 0.78, 24, 1.35);
        charm(383, 591, 2.6);
        charm(398, 646, 4.9, "drop", true);
      }
    }
  } else {
    let upper = "M574 1518 Q592 1535 620 1511",
      lower = "M578 1546 Q599 1566 630 1540";
    chain(
      upper,
      1.16,
      i === 8 ? 4 : 12,
      i === 8 ? 2.3 : 1.18,
      i === 8 ? "pearl" : "bead",
    );
    chain(lower, 0.86, i === 8 ? 5 : 14, 1.56, i === 8 ? "pearl" : "gem");
    chain(
      "M596 1523 Q604 1559 622 1589 Q638 1618 651 1650",
      0.96,
      13,
      1.48,
      i === 8 ? "pearl" : "gem",
    );
    chain("M574 1572 Q615 1615 646 1580", 0.78, 14, 1.28);
    if ([2, 4, 6, 7, 3].includes(i)) {
      chain(
        "M575 1524 Q599 1587 636 1558 M580 1588 Q604 1633 656 1602 M593 1621 Q623 1650 665 1629",
        0.83,
        11,
        1.17,
      );
      if (i === 3)
        for (let k = 0; k < 3; k++)
          chain(
            "M578 " + (1551 + k * 6) + "q19 20 53 -4",
            0.89,
            5.2,
            1.55,
            "bead",
          );
      if (i === 4 || i === 6)
        for (let [x, y] of [
          [609, 1563],
          [628, 1601],
          [646, 1640],
        ])
          butterfly(x, y, 3.55);
      else
        for (let [x, y] of [
          [591, 1552],
          [628, 1570],
          [614, 1612],
          [648, 1612],
          [621, 1636],
        ])
          charm(x, y, 1.64);
    }
    if ([1, 5, 8].includes(i)) {
      chain(
        "M621 1514 Q640 1524 651 1504 M627 1533 Q640 1547 658 1522",
        0.89,
        10,
        1.4,
        i === 8 ? "pearl" : "gem",
      );
      chain("M642 1517 Q657 1568 695 1628", 0.84, 13, 1.35);
    }
    charm(598, 1524, 2.85, "oval");
    charm(622, 1590, 3.3, "drop", true);
    charm(650, 1649, 1.92);
  }
  const composite = sheet(canvas.width, canvas.height),
    g = context(composite);
  for (let [blur, dx, dy, alpha] of [
    [1.2, -0.62, 1.35, 0.27],
    [0.35, -0.19, 0.46, 0.68],
  ]) {
    g.save();
    g.shadowBlur = blur * factor;
    g.shadowColor = "rgba(28,9,3," + alpha + ")";
    g.shadowOffsetX = dx * factor;
    g.shadowOffsetY = dy * factor;
    g.drawImage(canvas, 0, 0);
    g.restore();
  }
  g.drawImage(canvas, 0, 0);
  let out = { c: composite, x: x0, y: y0, w, h };
  if (decorCache.size > 5) decorCache.delete(decorCache.keys().next().value);
  decorCache.set(tag, out);
  return out;
}
function decorate(g, a) {
  for (let foot of [true, false]) {
    const p = ornaments(a, foot);
    if (p) g.drawImage(p.c, p.x, p.y, p.w, p.h);
  }
}
