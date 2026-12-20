const polishSet = [
  ["樱桃果冻", "#940b21", "#ef6770"],
  ["红金跳色", "#710e24", "#e33744", "#e8ac5d"],
  ["丝绒猫眼", "#67576b", "#f1d9ee"],
  ["冰蓝碎钻", "#5e99c2", "#ccf6fc", "#fcfaff"],
  ["裸粉法式", "#ca837d", "#f8dace", "#fffaf1"],
  ["蓝莓镜面", "#1e376d", "#669bf9"],
  ["薄荷冰沙", "#309d94", "#b9fbdf"],
  ["葡萄渐变", "#592356", "#d093bf"],
  ["奶杏珍珠", "#dfa891", "#fff2df", "#f9e6bd"],
  ["黑曜猫眼", "#181522", "#aaabbc"],
  ["腮红水光", "#d34661", "#ffd6dc"],
  ["玫瑰闪粉", "#ab3b56", "#f5b4bf", "#ffe3dd"],
];
function polishRGB(id, x, y, index) {
  let [, dark, light, other] = polishSet[id],
    v = clamp(1 - x * x * 0.55 - y * y * 0.3),
    l = 0;
  let rgb = (hex) => hex.match(/\w\w/g).map((h) => parseInt(h, 16));
  let shimmer = (x, y) => Math.abs(Math.sin((x * 173.35 + y * 601.34) * 35));
  let shine = shimmer(x, y);
  if (id === 1 && index % 4 === 2) {
    dark = "#9b5b26";
    light = other;
    l = 0.42 + 0.4 * shine;
  }
  if (id === 2 || id === 9 || id === 3 || id === 6 || id === 5)
    l =
      0.13 +
      Math.exp(-((x * 0.68 + y * 0.54 + 0.1) ** 2) * 5) * (0.43 + 0.28 * shine);
  if (id === 4) l = y > 0.55 + 0.21 * (1 - x * x) ? 1 : 0.29 + 0.2 * v;
  if (id === 4) light = other;
  if (id === 7) l = (1 - y) * 0.46;
  if (id === 10) l = 1 - v ** 4;
  if (id === 8 || id === 11) l = 0.4 + shine * 0.25;
  if (other && id !== 4 && shine > 0.998) l = 1;
  let spec = Math.exp(-((x + 0.37) ** 2 * 65 + (y + 0.27) ** 2 * 5)) * 0.77;
  let b = rgb(light);
  return rgb(dark).map(
    (n, j) =>
      (n * (1 - l) + b[j] * l) * (0.59 + v * 0.41) * (1 - spec) + 255 * spec,
  );
}
function nailPaint(g, box, id, S = 1) {
  if (!id) return;
  let [ox, oy, w, h] = box,
    img = g.getImageData(...box),
    a = img.data,
    found = new Uint8Array(w * h),
    count = 0;
  const red = (i) =>
    i >= 0 &&
    i < w * h &&
    !found[i] &&
    a[i * 4] - a[i * 4 + 1] > 66 &&
    a[i * 4] - a[i * 4 + 2] > 51 &&
    a[i * 4 + 1] < (S > 1 ? 92 : 117) &&
    a[i * 4 + 2] < 137;
  for (let start = 0; start < w * h; start++) {
    if (!red(start)) continue;
    let pts = [start],
      x0 = w,
      x1 = 0,
      y0 = h,
      y1 = 0;
    found[start] = 1;
    for (let k = 0; k < pts.length; k++) {
      let n = pts[k],
        x = n % w,
        y = (n / w) | 0;
      x0 = Math.min(x, x0);
      x1 = Math.max(x, x1);
      y0 = Math.min(y, y0);
      y1 = Math.max(y, y1);
      for (let jj of [n - 1, n + 1, n - w, n + w])
        if (red(jj)) {
          found[jj] = 1;
          pts.push(jj);
        }
    }
    if (pts.length < (S > 1 ? 20 : 3) || pts.length > 295 * S * S) continue;
    if (S > 1 && (x1 - x0 > 20 * S || y1 - y0 > 23 * S)) continue;
    count++;
    for (let n of pts) {
      let x = (2 * ((n % w) - x0) + 1) / (x1 - x0 + 1) - 1,
        y = (2 * (((n / w) | 0) - y0) + 1) / (y1 - y0 + 1) - 1,
        o = n * 4;
      let color = polishRGB(id, x, y, count),
        mix = clamp((a[o] - a[o + 1] - 58) / 23);
      for (let j = 0; j < 3; j++) a[o + j] += mix * (color[j] - a[o + j]);
    }
  }
  g.putImageData(img, ox, oy);
  if (oy === 925) {
    let r = g.createLinearGradient(648, 938, 656, 954);
    for (let t of [0, 0.25, 0.45, 0.7, 1])
      r.addColorStop(
        t,
        "rgb(" +
          polishRGB(id, t * 1.5 - 0.7, t * 1.7 - 0.8, 1)
            .map((v) => v | 0)
            .join(",") +
          ")",
      );
    g.save();
    g.globalAlpha = 0.75;
    g.fillStyle = r;
    g.fill(new Path2D("M648 940Q651 936 656 939L656 951Q654 957 650 954Z"));
    line(g, "M651 940Q652 942 652 946", "#ffffff9c", 0.8);
    if ([3, 8, 11].includes(id)) {
      for (let t = 0; t < 3; t++)
        stone(g, 650.5 + t * 1.8, 952 - Math.abs(t - 1), 0.85, "#f9fdff");
    }
    g.restore();
  }
}
function samplePolish(g, id, foot) {
  let w = 320,
    h = 232,
    can = g.canvas;
  can.height = h;
  g.fillStyle = grad(g, 0, h, [
    [0, "#e6d5cd"],
    [1, "#f5efea"],
  ]);
  g.fillRect(0, 0, w, h);
  for (let j = 0; j < 3; j++) {
    let a = sheet(88, 149),
      u = context(a),
      pix = u.createImageData(88, 149);
    for (let y = 0; y < 149; y++)
      for (let x = 0; x < 88; x++) {
        let X = x / 44 - 1,
          Y = y / 74 - 1,
          pos = (y * 88 + x) * 4;
        let b = polishRGB(id, X, Y, j + 1);
        let edge = foot
          ? X ** 4 + (Y * 1.4) ** 4
          : Math.pow(X * (1.16 - Y * 0.12), 4) + Math.pow(Y, 4);
        if (edge > 1) continue;
        pix.data.set([...b, 255], pos);
      }
    u.putImageData(pix, 0, 0);
    g.save();
    g.translate(160 + (j - 1) * 97, 116 + Math.abs(j - 1) * 10);
    g.rotate((j - 1) * 0.1);
    g.shadowBlur = 12;
    g.shadowOffsetY = 6;
    g.shadowColor = "#71372a59";
    g.drawImage(a, -44, -75);
    g.restore();
    if ([3, 8, 11].includes(id) && j === 1)
      for (let t = -1; t <= 1; t++)
        stone(g, 160 + t * 13, 94 + Math.abs(t) * 6, t ? 4 : 7, "#e4faff");
  }
}
function handHD(g, id) {
  let shapes = [
    [
      "M178 100Q175 68 202 71 Q230 68 228 94 L227 144 Q227 172 194 165 Q183 163 178 100",
      [177, 70, 53, 97],
    ],
    ["M82 153Q90 136 122 128 L86 153Z", [81, 127, 42, 27]],
    ["M64 205Q76 184 105 181 Q99 192 64 205", [63, 180, 43, 26]],
    [
      "M47 283Q44 273 55 267L56 272Q99 249 117 257Q123 264 93 274Q49 288 47 283",
      [46, 253, 74, 33],
    ],
    [
      "M151 329 Q151 316 174 300Q194 282 215 277 Q224 281 196 303 Q152 338 151 329",
      [150, 276, 70, 56],
    ],
  ];
  let img = g.getImageData(320, 515, 390, 370),
    v = img.data;
  let mask = sheet(390, 370),
    m = context(mask);
  shapes.forEach(([path, [ox, oy, w, h]], j) => {
    m.fillStyle = "white";
    m.fill(new Path2D(path));
    let p = m.getImageData(ox, oy, w, h).data;
    for (let i = 0; i < w * h; i++) {
      let x = i % w,
        y = Math.floor(i / w),
        n = ((y + oy) * 390 + ox + x) * 4;
      let red =
        clamp((v[n] - v[n + 1] - 56) / 19) * clamp((130 - v[n + 1]) / 37);
      let mix = Math.max((p[i * 4 + 3] / 255) * 0.98, red);
      let l = 0.28 * v[n] + 0.58 * v[n + 1] + 0.14 * v[n + 2];
      let c = polishRGB(id, (x / w) * 2 - 1, (y / h) * 2 - 1, j + 1);
      let shine = clamp((v[n + 1] - 83) / 114);
      for (let k = 0; k < 3; k++)
        v[n + k] +=
          mix *
          (c[k] * clamp(0.66 + l / 156, 0.68, 1.08) * (1 - shine) +
            shine * 251 -
            v[n + k]);
    }
  });
  g.putImageData(img, 320, 515);
  if ([3, 8, 11].includes(id))
    for (let t = -1; t <= 1; t++)
      stone(g, 525 + t * 10, 664 - 4 * Math.abs(t), t ? 3.1 : 5.7, "#f9fdff");
}
