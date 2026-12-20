const sockColors = [
  "",
  "#211e25",
  "#f5eee8",
  "#735142",
  "#26192e",
  "#292331",
  "#2e2030",
  "#f7eee1",
  "#8054ab",
  "#aadebb",
  "#4a4752",
  "#52314f",
  "#c19072",
  "#201926",
  "#92cde0",
  "#e69ab7",
  "#0c0b11",
  "#241c29",
  "#343646",
  "#471e24",
  "#17141c",
  "#f4ece7",
  "#272430",
  "#f5f2eb",
  "#2a2432",
  "#ceb19b",
];
const laceTile = {};
function tile(i) {
  if (laceTile[i]) return laceTile[i];
  let size = i === 4 ? 23 : i === 5 ? 19 : 60,
    c = sheet(size * 2, size * 2),
    g = context(c);
  g.scale(2, 2);
  let col = i === 7 ? "#fffdfa" : i === 11 ? "#27051e" : "#0e0915";
  if (i === 4) {
    dot(g, 6, 6, 2.15, col);
    dot(g, 17.5, 17.5, 2.15, col);
  } else if (i === 5) {
    line(g, "M0 0L19 19M19 0L0 19", col, 1);
  } else {
    for (let x = -60; x <= 60; x += 60)
      for (let y = -60; y <= 60; y += 60) {
        g.save();
        g.translate(x, y);
        line(g, "M0 0C56 6 3 49 60 60M0 60Q30 20 60 0", col, 1.08);
        line(g, "M0 3C58 10 1 48 60 63M2 60Q35 21 62 0", col, 0.56, [1.4, 1.2]);
        g.globalAlpha = 0.38;
        for (let j = -60; j < 60; j += 6)
          line(g, "M" + j + " 0l60 60", col, 0.5);
        g.globalAlpha = 1;
        for (let [cx, cy, r] of [
          [13, 10, 1],
          [44, 39, 0.73],
        ]) {
          g.save();
          g.translate(cx, cy);
          g.scale(r, r);
          for (let j = 0; j < 6; j++) {
            g.rotate(Math.PI / 3);
            let path = "M0 1Q-10 -13 0 -16Q10 -13 0 1Z";
            g.globalAlpha = 0.4;
            g.fillStyle = col;
            g.fill(new Path2D(path));
            g.globalAlpha = 1;
            line(g, path, col, 1.15);
            line(g, "M0 -2V-10", col, 0.85);
          }
          dot(g, 0, 0, 3.3, col);
          g.restore();
        }
        g.restore();
      }
  }
  return (laceTile[i] = c);
}
function hosePath(a) {
  const id = styleList[a.dress][0];
  let top = hems[id] || hems[24];
  return new Path2D(
    top +
      " Q584 1102 587 1139 Q588 1191 600 1234 Q612 1277 618 1320 Q630 1397 640 1460 Q650 1516 673 1560 L692 1600 L723 1664 Q700 1668 679 1675 L693 1695 Q656 1689 619 1704 L600 1665 567 1583 577 1561 C573 1512 540 1464 512 1400 Q485 1341 476 1300 Q470 1268 466 1231 Q464 1198 426 1133 Q397 1077 355 1010 L306 918Z",
  );
}
let hosieryCache = {};
function stockings(g, a, live, cached) {
  if (yoga(a) || !a.sock || a.opacity <= 0) return;
  let i = a.sock,
    tag = [
      styleList[a.dress][0],
      a.shoe,
      i,
      !!photos[{ 35: 71, 45: 72, 46: 73 }[shoeIds[a.shoe]]],
    ].join("-");
  if (!cached && hoiseryDifferent()) {
    let c = sheet(492, 1020),
      u = context(c);
    u.translate(-278, -720);
    let path = hosePath(a);
    if (i >= 24) {
      let front =
        shoeIds[a.shoe] === 35
          ? "M608 1689 Q611 1728 699 1716 L692 1698 Q739 1710 743 1693 L717 1653 674 1651Z"
          : "M610 1689 Q615 1724 697 1711 L692 1695 Q730 1706 741 1689 L717 1651 669 1652Z";
      let add = new Path2D(front);
      path.addPath(add);
    }
    u.save();
    u.clip(path);
    u.drawImage(g.canvas, 0, 0);
    if (i >= 20 && i <= 23) {
      let cuff =
        i <= 21
          ? "M275 1031 Q392 1065 508 1013 Q560 1029 630 995"
          : "M432 1242 Q525 1275 555 1230 Q590 1249 624 1214";
      u.globalCompositeOperation = "destination-out";
      u.fillStyle = "#000";
      u.fill(
        new Path2D(cuff + " H800 V620 H190 V" + (i <= 21 ? 1031 : 1242) + " Z"),
      );
      u.globalCompositeOperation = "source-over";
    }
    const toe = i === 12 || i === 13;
    if (toe) {
      u.globalCompositeOperation = "destination-out";
      u.fillStyle = "black";
      u.fill(
        new Path2D("M563 1654 Q636 1655 679 1655 L729 1644 L780 1762H565Z"),
      );
      u.globalCompositeOperation = "source-over";
    }
    u.restore();
    let img = u.getImageData(0, 0, 492, 1020),
      v = img.data,
      rgb = sockColors[i].match(/\w\w/g).map((n) => parseInt(n, 16)),
      pattern = [4, 5, 6, 7, 11].includes(i);
    for (let k = 0; k < v.length; k += 4) {
      if (!v[k + 3]) continue;
      let Y = ((k / 1968) | 0) + 720,
        X = ((k / 4) % 492) + 278;
      if (
        styleList[a.dress][0] === 62 &&
        Y < 910 &&
        (v[k] - v[k + 2] < 33 || v[k + 1] - v[k + 2] < 5)
      ) {
        v[k + 3] = 0;
        continue;
      }
      if (
        Y < 1010 &&
        (v[k] < 137 ||
          v[k + 1] < 77 ||
          v[k] - v[k + 1] < 15 ||
          v[k] - v[k + 1] > 101 ||
          v[k + 1] - v[k + 2] > 54)
      ) {
        v[k + 3] = 0;
        continue;
      }
      let L = 0.3 * v[k] + 0.55 * v[k + 1] + 0.15 * v[k + 2],
        shade = (L - 190) * 0.86,
        grain = Math.sin(k * 0.254) * 2 + Math.sin(k * 0.006) * 1.5;
      let y = Math.floor(k / 1968) + 720;
      if (y > 1564) {
        let shoe = shoeIds[a.shoe];
        let dark = clamp((L - 98) / 40),
          silver = clamp((v[k] - v[k + 2] - 18) / 22);
        if (shoe === 45) v[k + 3] *= dark;
        if (shoe === 46 && y > 1620) v[k + 3] *= silver;
        if (i >= 24 && Y > 1668 && v[k] - v[k + 1] > 65) v[k + 3] = 235;
        else if (shoe === 35 && y > 1620) v[k + 3] *= clamp((250 - L) / 30);
      }
      let cover = pattern ? (i === 5 ? 0.16 : 0.47) : 1;
      if (toe && y > 1645) cover = 1;
      for (let j = 0; j < 3; j++) {
        let light =
          i >= 16 && i < 24
            ? rgb[j] +
              (i % 2 && i >= 20 ? -9 : 12) +
              shade * (i % 2 && i >= 20 ? 0.65 : 0.32) +
              grain * 0.51
            : rgb[j] * 0.84 + 22 + shade * (shade < 0 ? 0.8 : 0.72) + grain;
        if (i === 1 || i === 10 || i === 13) light += Math.max(0, shade) * 0.7;
        v[k + j] = v[k + j] * (1 - cover) + cover * clamp(light, 7, 252);
      }
    }
    u.putImageData(img, 0, 0);
    if (i >= 20 && i <= 23) {
      let cuff =
        i <= 21
          ? "M275 1031 Q392 1065 508 1013 Q560 1029 630 995"
          : "M432 1242 Q525 1275 555 1230 Q590 1249 624 1214";
      u.globalCompositeOperation = "source-atop";
      line(u, cuff, i % 2 ? "#c4aba68f" : "#060411aa", 38);
      for (let h of [2, 6, 17, 20]) {
        u.save();
        u.translate(0, h);
        line(u, cuff, i % 2 ? "#ffffffcc" : "#81778b99", 1.5);
        u.restore();
      }
    }
    if (pattern) {
      let pat = u.createPattern(tile(i), "repeat");
      pat.setTransform(
        new DOMMatrix().rotate(-15).scale([6, 7, 11].includes(i) ? 0.37 : 0.5),
      );
      u.globalCompositeOperation = "source-atop";
      u.fillStyle = pat;
      u.fillRect(278, 720, 492, 1020);
    }
    hosieryCache = { tag, c };
  }
  function hoiseryDifferent() {
    return hosieryCache.tag !== tag;
  }
  let b = cached || hosieryCache.c;
  if (a.damage.length || live) {
    let q = sheet(492, 1020),
      u = context(q);
    u.drawImage(b, 0, 0);
    b = q;
    u.translate(-278, -720);
    for (let { pts, r } of [...a.damage, ...(live ? [live] : [])]) {
      let p = new Path2D();
      p.moveTo(...pts[0]);
      pts.forEach((t) => p.lineTo(...t));
      p.lineTo(pts.at(-1)[0] + 0.1, pts.at(-1)[1]);
      u.lineCap = u.lineJoin = "round";
      u.globalCompositeOperation = "destination-out";
      u.lineWidth = r * 1.92;
      u.stroke(p);
      for (let j = 0; j < pts.length; j++) {
        let [x, y] = pts[j];
        dot(u, x + Math.sin(j * 3.1) * r * 0.3, y, r, "black");
        for (let t = 0; t < 5; t++)
          line(
            u,
            "M" +
              (x + Math.sin(t * 31 + j) * r) +
              " " +
              y +
              "l" +
              (t % 2 ? 1 : -1) * r * 0.5 +
              " " +
              (t % 2 ? 1 : -1) * r * (1.3 + Math.sin(j * t)),
            "#0009",
            1,
          );
      }
    }
  }
  g.save();
  g.globalAlpha = a.opacity / 100;
  g.drawImage(b, 278, 720);
  g.restore();
}
