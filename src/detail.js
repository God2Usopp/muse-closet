const macroCache = new Map();
function photograph(a, foot) {
  let id = foot ? { 35: 71, 45: 72, 46: 73 }[shoeIds[a.shoe]] : 70;
  if (!photos[id]) return;
  let tag = foot ? "t" + a.shoe + ":" + a.toe : "h" + a.nail;
  if (macroCache.has(tag)) return macroCache.get(tag);
  let x = foot ? 505 : 548,
    y = foot ? 1490 : 820,
    w = foot ? 270 : 195,
    S = foot ? 4 : 5,
    h = w,
    c = sheet(w * S, w * S),
    u = context(c);
  u.drawImage(photos[id], 0, 0, w * S, w * S);
  let z = u.getImageData(0, 0, c.width, c.height),
    v = z.data;
  for (let n = 0; n < v.length; n += 4) {
    let X = x + ((n / 4) % c.width) / S,
      Y = y + Math.floor(n / 4 / c.width) / S;
    if (foot) {
      if (
        [3, 4, 5].includes(a.shoe) &&
        Y > 1560 &&
        Y < 1732 &&
        X > 550 &&
        X < 755
      ) {
        let l = 0.3 * v[n] + 0.5 * v[n + 1] + 0.2 * v[n + 2],
          q =
            a.shoe === 4
              ? clamp((23 - Math.abs(v[n] - v[n + 2])) / 17) *
                clamp((l - 115) / 60)
              : clamp((77 - l) / 39) * clamp((38 - v[n] + v[n + 2]) / 18);
        let rgb =
          a.shoe === 3
            ? [122, 2, 24]
            : a.shoe === 5
              ? [20, 44, 97]
              : [64, 17, -47];
        for (let j = 0; j < 3; j++)
          v[n + j] +=
            rgb[j] * q * (a.shoe === 4 ? 0.84 : clamp(l / 27, 0.38, 1.5));
      }
      v[n + 3] =
        255 * clamp(Math.min(X - x, x + w - X, Y - y - 18, y + w - Y) / 24);
    } else {
      let dx = (X - 650) / 48,
        dy = (Y - 945) / 62;
      v[n + 3] =
        255 * clamp((1 - dx * dx - dy * dy) * 3.6) * clamp((X - 609) / 10);
    }
  }
  u.putImageData(z, 0, 0);
  let color = foot ? a.toe : a.nail;
  if (color && foot)
    nailPaint(u, [104 * S, 177 * S, 144 * S, 60 * S], color, S);
  if (color && !foot) handHD(u, color);
  let out = { c, x, y, w, h };
  if (macroCache.size > 3) macroCache.delete(macroCache.keys().next().value);
  macroCache.set(tag, out);
  return out;
}
function detail(g, a, foot) {
  let p = photograph(a, foot);
  if (p) g.drawImage(p.c, p.x, p.y, p.w, p.h);
}
function betweenToes(g, a) {
  if (![12, 13].includes(a.sock) || !a.opacity || yoga(a)) return;
  let black = a.sock === 13,
    id = shoeIds[a.shoe];
  let ends =
    id === 46
      ? [
          [672.2, 1708, 1682],
          [722, 1689, 1659],
        ]
      : id === 45
        ? [
            [675, 1712, 1688],
            [722, 1690, 1669],
          ]
        : [
            [675, 1715, 1687],
            [722.6, 1695, 1667],
          ];
  g.save();
  g.globalAlpha = a.opacity / 100;
  for (let [x, y, edge] of ends) {
    let rear = x > 700;
    let endX = x,
      endY = y,
      topX = rear ? 698 : 648,
      topY = rear ? 1644 : 1653;
    let kneeX = rear ? 708 : 663;
    let A = (X, Y) => X + " " + Y;
    let d =
      "M" +
      A(topX - 6, topY) +
      " Q" +
      A(kneeX - 8, edge - 10) +
      " " +
      A(kneeX - 3, edge + 2) +
      " Q" +
      A(x - 1, y - 10) +
      " " +
      A(x - 0.65, y) +
      " L" +
      A(x + 0.8, y - 1) +
      " Q" +
      A(x, y - 13) +
      " " +
      A(kneeX + 3, edge) +
      " Q" +
      A(kneeX + 1, edge - 22) +
      " " +
      A(topX + 7, topY - 1) +
      "Z";
    let tint = black
      ? ["#17141c", "#453743", "#25202b", "#07060e"]
      : ["#825438", "#dfaa85", "#b07855", "#523222"];
    g.save();
    if (id === 46 || id === 45) {
      let o = id === 46 ? (rear ? 1663 : 1687) : rear ? 1671 : 1690,
        h = id === 46 ? 38 : 6;
      g.clip(
        new Path2D(
          "M580 1600H760V" + (o - h) + "H580Z M580 " + o + "H760V1750H580Z",
        ),
      );
    }
    g.shadowColor = "#34191070";
    g.shadowBlur = 1.35;
    g.shadowOffsetX = -0.6;
    g.shadowOffsetY = 1;
    let l = g.createLinearGradient(topX - 4, topY + 2, topX + 6, topY - 2);
    for (let [stop, c] of [
      [0, tint[0]],
      [0.24, tint[1]],
      [0.73, tint[2]],
      [1, tint[3]],
    ])
      l.addColorStop(stop, c);
    g.fillStyle = l;
    g.fill(new Path2D(d));
    g.shadowColor = "transparent";
    g.clip(new Path2D(d));
    g.fillStyle = grad(g, edge, endY, [
      [0, "#13081100"],
      [1, "#100607dc"],
    ]);
    g.fillRect(x - 36, edge, 50, endY - edge);
    for (let k = topY; k < endY; k += 1.12)
      line(g, "M" + (x - 40) + " " + k + "l49 -14", "#fff2", 0.24);
    g.restore();
  }
  g.restore();
}
function yoga(a) {
  return styleList[a.dress][0] === 60;
}
function shoeDecor(g, a) {
  if (a.shoe !== 6) return;
  thread(
    g,
    "M601 1655Q632 1656 669 1647 M665 1633Q687 1635 714 1626",
    2,
    false,
    4,
    "#fff8df",
    2.25,
  );
  thread(
    g,
    "M606 1696Q647 1675 685 1696 M681 1670Q701 1655 730 1667",
    2,
    false,
    5,
    "#fffaff",
    2.1,
  );
}
function enhanced(g, a, top, bottom, live, src = base) {
  if (top < 354) g.drawImage(cranial(a), 110, 0, 360, 360);
  if (top < 1015 && bottom > 820) detail(g, a, false);
  if (bottom > 1510) {
    detail(g, a, true);
    g.save();
    g.beginPath();
    g.rect(520, 1508, 260, 255);
    g.clip();
    if (src.hosiery) stockings(g, a, live, src.hosiery);
    g.restore();
    betweenToes(g, a);
    shoeDecor(g, a);
  }
  decorate(g, a);
}
