const headCache = new Map();
const dyes = [
  null,
  [10, 21, 42],
  [66, 34, 18],
  [82, 24, 29],
  [112, 76, 46],
  [63, 55, 82],
  [33, 23, 15],
  [60, 48, 38],
  [99, 89, 80],
  [138, 86, 49],
  [95, 43, 47],
  [91, 12, 33],
  [86, 59, 36],
  [133, 102, 91],
  [43, 48, 63],
  [53, 36, 30],
  [104, 72, 46],
  [82, 45, 75],
  [202, 72, 125],
];
const hairMap = [
  [35, 0, 196, 206, 1],
  [43, 0, 196, 206, 1],
  [53, 0, 346, 342, 1.76],
  [53, 1, 346, 342, 1.76],
  [53, 2, 346, 342, 1.76],
  [53, 3, 346, 342, 1.76],
  [54, 0, 343, 324, 1.77],
  [54, 1, 342, 315, 1.77],
  [54, 2, 342, 320, 1.77],
  [54, 3, 342, 318, 1.77],
];
if (photos[85] || assets[85]) {
  hairMap[3] = [85, 0, 345, 258, 1.9];
  hairMap[8] = [85, 1, 345, 258, 1.9];
  hairMap.push([85, 2, 345, 258, 1.9], [85, 3, 345, 258, 1.91]);
}
const faceMap = [[35, 0, 196, 206, 1]];
function slot(ctx, [id, n, x, y, k]) {
  const img = photos[id];
  ctx.save();
  ctx.translate(196, 206);
  if (id === 10) ctx.rotate(-0.18);
  if (id === 35 || id === 43 || id === 44) ctx.drawImage(img, -306, -206);
  else
    ctx.drawImage(
      img,
      (n % 2) * 627 + 4,
      Math.floor(n / 2) * 627 + 4,
      619,
      619,
      (4 - x) / k,
      (4 - y) / k,
      619 / k,
      619 / k,
    );
  ctx.restore();
}
function cranial(a) {
  const key = [
    a.face,
    a.hair,
    a.dye,
    a.dyeMix,
    a.make,
    a.makeMix,
    a.lens,
    a.lensMix,
  ].join();
  if (headCache.has(key)) return headCache.get(key);
  let S = 2,
    can = sheet(720, 720),
    g = context(can),
    style = hairMap[a.hair],
    fringe = [1, 6, 10].includes(a.hair);
  g.scale(S, S);
  g.imageSmoothingQuality = "high";
  slot(g, style);
  if (a.hair !== 0) {
    let b = sheet(720, 720),
      u = context(b),
      m = sheet(720, 720),
      q = context(m);
    u.scale(S, S);
    slot(u, faceMap[0]);
    q.scale(S, S);
    q.translate(196, 206);
    q.rotate(-0.18);
    q.filter = "blur(8px)";
    q.fillStyle = "white";
    q.beginPath();
    q.moveTo(-51, -24);
    q.bezierCurveTo(-35, -57, 31, -59, 49, -24);
    q.bezierCurveTo(58, 12, 58, 55, 22, 79);
    q.quadraticCurveTo(0, 96, -26, 76);
    q.bezierCurveTo(-53, 53, -59, 2, -51, -24);
    q.fill();
    if (fringe) {
      q.filter = "none";
      q.globalCompositeOperation = "destination-in";
      q.fillStyle = grad(q, -18, -2, [
        [0, "#fff0"],
        [1, "#fff"],
      ]);
      q.fillRect(-200, -200, 400, 400);
    }
    u.globalCompositeOperation = "destination-in";
    u.drawImage(m, 0, 0, 360, 360);
    g.drawImage(b, 0, 0, 360, 360);
  }
  let p = g.getImageData(0, 0, 720, 720),
    v = p.data,
    d = dyes[a.dye];
  let lip = rouge[a.make]?.match(/\w\w/g).map((x) => parseInt(x, 16));
  for (let j = 0; j < 720; j++)
    for (let i = 0; i < 720; i++) {
      let n = (j * 720 + i) * 4,
        x = i / 2,
        y = j / 2,
        dx = x - 196,
        dy = y - 206,
        l = dx * 0.984 - dy * 0.179,
        t = dy * 0.984 + dx * 0.179;
      if (d) {
        let mask = clamp(((l / 55) ** 2 + ((t - 9) / 80) ** 2 - 0.98) * 5);
        if (fringe && t < -5) mask = Math.max(mask, clamp((-t - 5) / 8));
        let L = 0.28 * v[n] + 0.56 * v[n + 1] + 0.16 * v[n + 2],
          mix =
            a.dyeMix *
            0.01 *
            mask *
            clamp((146 - L) / 74) *
            clamp((51 - v[n] + v[n + 1]) / 24);
        if (x < 133 && y > 212 && y < 290 && v[n] - v[n + 1] > 52) mix = 0;
        if (a.dye === 16) mix *= clamp((y - 85) / 180);
        if (mix > 0)
          for (let k = 0; k < 3; k++)
            v[n + k] +=
              mix * (L * 0.78 + d[k] * Math.pow(L / 65, 0.71) - v[n + k]);
      }
      if (a.lens && y > 194 && y < 218) {
        let ex = x < 196 ? 167.5 : 221.9,
          ey = x < 196 ? 210.9 : 201.2;
        let xx = (x - ex) / 5.33,
          yy = (y - ey + (x - ex) * 0.15) / 4.84,
          r = Math.hypot(xx, yy);
        if (r < 1.13) {
          let L = v[n] * 0.3 + v[n + 1] * 0.55 + v[n + 2] * 0.15;
          let power =
            (clamp((1.11 - r) * 6) *
              clamp((r - 0.27) * 4) *
              clamp((142 - L) / 52) *
              clamp((L - 24) / 25) *
              a.lensMix) /
            100;
          let rgb = iris[a.lens]
            .slice(1)
            .match(/../g)
            .map((h) => parseInt(h, 16));
          for (let k = 0; k < 3; k++)
            v[n + k] += power * (rgb[k] * (L / 144 + 0.05) - v[n + k]);
        }
      }
      if (lip && Math.abs(l) < 30 && t > 42 && t < 83) {
        let amount =
          (clamp((v[n] - v[n + 1] - 40) / 37) *
            clamp((1 - (l / 28) ** 2 - ((t - 63) / 16) ** 2) * 2.4) *
            0.74 *
            a.makeMix) /
          100;
        let glint = (v[n] + v[n + 1] - 279) * 0.52;
        for (let k = 0; k < 3; k++)
          v[n + k] += (lip[k] + glint - v[n + k]) * amount;
      }
    }
  g.putImageData(p, 0, 0);
  g.save();
  g.translate(196, 206);
  g.rotate(-0.18);
  if (a.make)
    for (let side of [-1, 1]) {
      g.save();
      g.globalAlpha = a.makeMix / 100;
      g.translate(side * 35, 23);
      g.scale(1, 0.64);
      let z = g.createRadialGradient(0, 0, 0, 0, 0, 26);
      z.addColorStop(0, rouge[a.make] + "38");
      z.addColorStop(1, rouge[a.make] + "00");
      dot(g, 0, 0, 26, z);
      g.restore();
    }
  g.restore();
  let mask = sheet(720, 720),
    m = context(mask);
  m.scale(2, 2);
  m.filter = "blur(6px)";
  m.fillStyle = "white";
  m.fill(
    new Path2D(
      "M14 10 H343L339 277 317 315 280 344 250 313 190 315 155 330 65 330 51 296 19 292Z",
    ),
  );
  m.filter = "none";
  m.globalCompositeOperation = "destination-in";
  m.fillStyle = grad(m, 0, 47, [
    [0, "#fff0"],
    [0.36, "#fff0"],
    [1, "#fff"],
  ]);
  m.fillRect(0, 0, 360, 360);
  m.beginPath();
  m.rect(164, 291, 151, 69);
  m.clip();
  m.fillStyle = grad(m, 294, 313, [
    [0, "#fff"],
    [1, "#fff0"],
  ]);
  m.fillRect(160, 285, 160, 80);
  g.globalCompositeOperation = "destination-in";
  g.drawImage(mask, 0, 0, 360, 360);
  if (headCache.size >= 7) headCache.delete(headCache.keys().next().value);
  headCache.set(key, can);
  return can;
}
function hairstyle(g, a, id) {
  let short = [2, 4, 5, 8].includes(a.hair);
  if (short) {
    g.save();
    if (id === 35) {
      g.drawImage(photos[66], 110, 291, 349, 518, 110, 291, 349, 518);
      if (a.hair === 4)
        g.drawImage(photos[35], 382, 290, 60, 64, 382, 290, 60, 64);
    } else {
      let skin = ![38, 42, 63, 65].includes(id);
      let y0 = 277,
        w = 295,
        h = 112,
        block = g.getImageData(153, y0, w, h),
        p = block.data;
      for (let j = 0; j < h; j++)
        for (let k = 0; k < w; k++) {
          let x = k + 153,
            y = j + y0,
            n = (k + j * w) * 4;
          let edge =
            x < 200
              ? id === 38 || id === 65
                ? 348
                : 352 + 0.025 * (200 - x) ** 2
              : id === 37
                ? 353
                : id === 65
                  ? 342
                  : id === 63
                    ? 348
                    : 353;
          let right = x >= 360;
          if (right && a.hair === 4) continue;
          if (
            (!right && x > (skin ? 295 : 287)) ||
            (right && x < (skin ? 367 : 381))
          )
            continue;
          if (!right && x < (id === 38 ? 174 : 160)) continue;
          if (id === 65 && x > 266 && x < 399) edge = 321;
          if (id === 42 && x > 274) edge = 326;
          if (id === 63 && x > 255 && x < 404) edge = 331;
          if (id === 62 && x > 269 && x < 403) edge = 329;
          if (right) edge = Math.min(edge, 354 + (x - 417) * 0.15);
          let alpha =
            clamp((edge - y) / 2.3) *
            clamp(((right && x > 402 ? 219 : 163) - p[n]) / 46);
          if (!alpha) continue;
          let shadow = right ? 0 : Math.max(0, (265 - x) * 0.33);
          let noise = 1.5 * Math.sin(78 * x + 43 * y);
          let neck = right
            ? clamp((398 - x) / 22) * clamp((y - 320) / 24)
            : clamp((x - 249) / 45) * clamp((y - 325) / 18);
          let tint = right
            ? [222 + 10 * neck, 165 + 18 * neck, 142 + 19 * neck]
            : [201 - shadow, 143 - shadow * 0.9, 122 - shadow * 0.78];
          for (let c = 0; c < 3; c++)
            p[n + c] += alpha * (tint[c] + noise - p[n + c]);
        }
      g.putImageData(block, 153, y0);
      if (id !== 37) {
        let path =
          {
            64: "L303 622 Q312 683 257 716 L200 788",
            62: "L292 608 Q303 657 277 748 L265 798",
            63: "L297 616 Q319 658 303 705 L275 790",
            65: "L299 632 L302 676 Q291 734 277 794",
            61: "L293 618 Q320 703 280 794",
            42: "L296 621 Q312 662 279 792",
          }[id] || "L301 617 Q312 666 298 693 Q286 728 278 793";
        let top = id === 38 ? 489 : id === 65 ? 475 : 470;
        g.clip(
          new Path2D(
            "M166 582 Q202 581 222 " + top + " L269 559 " + path + " L156 813Z",
          ),
        );
        g.drawImage(photos[66], 0, 0);
      }
    }
    g.restore();
  } else if (!short && a.dye && id !== 37) {
    let q = g.getImageData(167, 454, 143, 344),
      v = q.data,
      tone = dyes[a.dye];
    for (let n = 0; n < v.length; n += 4) {
      let x = ((n / 4) % 143) + 167,
        y = ((n / 572) | 0) + 454,
        L = 0.3 * v[n] + 0.55 * v[n + 1] + 0.15 * v[n + 2];
      let edge =
        clamp(
          (Math.min(300, 218 + (y - 474) * 0.46, 286 + (775 - y) * 0.35) - x) /
            14,
        ) *
        clamp((y - 480) / 55) *
        clamp((793 - y) / 54);
      let mix =
        a.dyeMix *
        0.01 *
        edge *
        clamp((125 - L) / 62) *
        clamp((52 - v[n] + v[n + 1]) / 30);
      if (mix > 0)
        for (let k = 0; k < 3; k++)
          v[n + k] +=
            mix * (L * 0.78 + tone[k] * Math.pow(L / 65, 0.71) - v[n + k]);
    }
    g.putImageData(q, 167, 454);
  }
  g.drawImage(cranial(a), 110, 0, 360, 360);
}
