const styleList = [
  [35, "墨色短装"],
  [40, "蜜桃吊带"],
  [38, "夜色斜肩"],
  [41, "香槟垂缎"],
  [42, "红莓牛仔"],
  [39, "一字肩百褶"],
  [37, "慵懒针织"],
  [36, "黑缎蕾丝"],
  [38, "酒红斜肩", [98, 11, 31]],
  [40, "薄荷吊带", [139, 202, 185]],
  [36, "午夜蓝缎", [17, 44, 86]],
  [35, "莓果短装", [114, 21, 53]],
  [38, "蓝调斜肩", [32, 49, 101]],
  [40, "雾紫吊带", [189, 158, 214]],
  [36, "蔷薇蕾丝", [99, 17, 48]],
];
styleList.push(
  [60, "雾紫瑜伽裤"],
  [61, "单肩黑泳衣"],
  [62, "蓝瓷度假泳装"],
  [63, "薄荷网球裙"],
  [64, "红缎伞裙"],
  [65, "丹宁连体裤"],
);
styleList.push(
  ...[
    [80, "格纹学院 · JK"],
    [81, "樱粉护士裙"],
    [82, "黑白女仆裙"],
  ],
);
const hems = {
  80: "M304 905 Q380 895 467 892 Q565 883 610 855 Q609 930 595 1022",
  81: "M312 930 Q375 936 468 925 Q566 913 610 890 Q609 930 595 1022",
  82: "M300 902 Q385 892 468 892 Q555 877 611 855 Q609 930 595 1022",
  83: "M286 789 Q366 792 458 875 Q519 805 582 757 Q639 819 595 1022",
  84: "M286 789 Q366 792 458 875 Q519 805 582 757 Q639 819 595 1022",
  61: "M306 918 Q274 847 285 788 Q365 790 462 876 Q510 792 568 744 Q641 813 595 1022",
  62: "M286 899 Q291 883 317 876 Q370 864 408 843 L448 870 L509 805 Q521 841 537 864 L535 910 L606 833 Q617 890 595 1022",
  63: "M306 916 L297 884 Q466 885 605 819 Q613 920 595 1022",
  64: "M342 969 Q395 943 469 948 L599 930 L595 1022",
  65: "M306 916 Q394 902 463 887 L610 868 Q604 950 595 1022",
  35: "M306 914 Q397 879 467 884 L469 890 Q547 882 613 855 Q609 933 595 1022",
  36: "M301 905 Q400 874 466 890 L470 897 Q563 878 611 853 Q608 930 595 1022",
  37: "M312 918 Q396 894 469 895 L553 884 560 968 579 983 589 1076",
  38: "M305 920 Q380 894 466 891 L612 868 Q609 934 595 1022",
  39: "M303 902 Q451 910 610 866 Q609 933 595 1022",
  40: "M306 916 Q365 893 469 889 L613 866 Q609 933 595 1022",
  41: "M307 928 Q387 899 469 896 L613 877 Q609 933 595 1022",
  42: "M306 908 Q385 878 469 885 L613 851 Q609 933 595 1022",
};
for (const { id, name, file, hem } of MusePack.outfits) {
  if (assets[id]) throw Error("Duplicate image ID " + id);
  assets[id] = file;
  hems[id] = hem || hems[35];
  styleList.push([id, name]);
}
const defaults = {
  dress: 0,
  hair: 0,
  face: 0,
  dye: 0,
  lens: 0,
  make: 0,
  dyeMix: 70,
  lensMix: 48,
  makeMix: 55,
  shoe: 0,
  sock: 0,
  opacity: 42,
  toe: 0,
  nail: 0,
  chain: 0,
  ankle: 0,
  damage: [],
  size: 14,
  eye: 0,
};
const initial = { ...defaults, face: 0, hair: 0, dress: 18 };
let s = copy(initial);
const layers = new Map();
function layer(g, id, x, y, w, h, fade = 12) {
  let name = [id, x, y, w, h].join();
  if (!layers.has(name)) {
    let b = sheet(w, h),
      u = context(b),
      m = sheet(w, h),
      t = context(m);
    u.drawImage(photos[id], x, y, w, h, 0, 0, w, h);
    t.filter = "blur(" + fade + "px)";
    t.fillStyle = "#fff";
    t.fillRect(fade * 1.4, fade * 1.4, w - 2.8 * fade, h - 2.8 * fade);
    u.globalCompositeOperation = "destination-in";
    u.drawImage(m, 0, 0);
    layers.set(name, b);
  }
  g.drawImage(layers.get(name), x, y);
}
function dressTint(g, id, tone) {
  if (!tone) return;
  let cloth;
  if (id === 40) {
    let m = sheet(580, 630),
      u = context(m);
    u.translate(-100, -300);
    u.fillStyle = "#fff";
    u.lineWidth = 5.5;
    u.strokeStyle = "#fff";
    u.fill(
      new Path2D(
        "M264 411 Q355 481 456 411 C493 447 488 485 465 524 Q466 598 483 616 Q520 647 557 707 Q606 771 615 865 Q541 884 470 889 Q362 896 305 915 Q264 829 298 741 Q317 665 292 613 Q255 542 236 493 Q232 452 264 411",
      ),
    );
    u.stroke(new Path2D("M240 350L264 418M440 351L458 418"));
    cloth = u.getImageData(0, 0, 580, 630).data;
  }
  let [x, y, w, h] = [100, 300, 580, 630],
    p = g.getImageData(x, y, w, h),
    a = p.data;
  for (let n = 0; n < a.length; n += 4) {
    let X = ((n / 4) % w) + x,
      Y = Math.floor(n / 4 / w) + y;
    let R = a[n],
      G = a[n + 1],
      B = a[n + 2],
      l = 0.3 * R + 0.5 * G + 0.2 * B,
      m = 0;
    if (id === 40) {
      m =
        (cloth[n + 3] / 255) *
        clamp((R - G - 37) / 15) *
        clamp((B - G + 27) / 15) *
        clamp((R - 90) / 47);
      for (let k = 0; k < 3; k++)
        a[n + k] += m * (tone[k] + (l - 183) * 1.17 - a[n + k]);
    } else {
      if (
        id === 35 &&
        (Y > 656 ||
          X < 167 ||
          X > 532 ||
          (Y > 465 && X > 490) ||
          (X < 228 && Y > 408))
      )
        continue;
      if (
        id === 36 &&
        (X < 236 ||
          X > 615 ||
          Y < 408 ||
          (X < 274 && Y > 538) ||
          (X > 486 && Y < 604))
      )
        continue;
      if (id === 38 && (X < 121 || Y < 302 || X > 670)) continue;
      if (
        X > 196 &&
        X < 308 &&
        Y < 740 &&
        X < 225 + (Y - 478) * 0.42 &&
        Y > 466
      )
        continue;
      if (X > 181 && X < 297 && Y < 343) continue;
      if ((X < 282 && Y > 580) || (X > 535 && Y < 540)) continue;
      if (
        id === 38 &&
        X > 178 &&
        X < 237 &&
        Y > 399 &&
        Y < 574 &&
        X > 222 - 0.23 * (Y - 446)
      )
        continue;
      m = clamp((101 - l) / 40) * clamp((19 - R + B) / 10);
      for (let k = 0; k < 3; k++)
        a[n + k] += m * ((tone[k] - 22) * clamp(l / 30, 0.25, 1.35));
    }
  }
  g.putImageData(p, x, y);
}
const shoeIds = [35, 45, 46, 45, 46, 45, 35];
function feet(g, a) {
  if (!a.shoe) return;
  let id = shoeIds[a.shoe];
  if (id !== 35) layer(g, id, 513, 1484, 315, 282, 11);
  if ([3, 4, 5].includes(a.shoe)) {
    let p = g.getImageData(540, 1565, 230, 173),
      v = p.data;
    for (let n = 0; n < v.length; n += 4) {
      let x = ((n / 4) % 230) + 540,
        y = Math.floor(n / 4 / 230) + 1565,
        r = v[n],
        b = v[n + 2],
        l = 0.3 * r + 0.5 * v[n + 1] + 0.2 * b;
      if (x < 553 || x > 756 || y > 1730) continue;
      let mask =
        a.shoe === 4
          ? clamp((22 - Math.abs(r - b)) / 13) * clamp((l - 93) / 60)
          : clamp((77 - l) / 36) * clamp((40 - r + b) / 18);
      let rgb =
        a.shoe === 3
          ? [122, 2, 24]
          : a.shoe === 5
            ? [20, 44, 97]
            : [64, 17, -47];
      for (let j = 0; j < 3; j++)
        v[n + j] +=
          rgb[j] * mask * (a.shoe === 4 ? 0.84 : clamp(l / 27, 0.38, 1.5));
    }
    g.putImageData(p, 540, 1565);
  }
}
function assemble(a, live = null, raw = false) {
  let c = sheet(),
    g = context(c),
    [id, , tone] = styleList[a.dress];
  g.drawImage(photos[35], 0, 0, W, H);
  if (id !== 35)
    layer(g, id, 54, 257, 689, id === 60 ? 1295 : id === 37 ? 958 : 789, 16);
  hairstyle(g, a, id);
  dressTint(g, id, tone);
  feet(g, a);
  detail(g, a, false);
  detail(g, a, true);
  nailPaint(g, [206, 210, 42, 73], a.nail);
  stockings(g, a, live);
  c.hosiery = hosieryCache.c;
  betweenToes(g, a);
  shoeDecor(g, a);
  if (!raw) decorate(g, a);
  return c;
}
