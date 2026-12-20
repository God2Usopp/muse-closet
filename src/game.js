const icons = {
  dye: "M12 2Q5 11 5 15a7 7 0 0 0 14 0Q19 11 12 2M8 15q0 4 4 4",
  lens: "M2 12Q12 -1 22 12Q12 25 2 12M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
  make: "M7 21V11h10v10zM9 11V6l6-4v9M7 15h10",
  dress: "M9 2v4q3 4 6 0V2M9 5 6 6l3 5-6 9q9 4 18 0l-6-9 3-5-3-1M9 11h6",
  shoe: "M4 20V12M3 7l3-4c3 2 5 11 10 11l3-1 3 5q-1 2-3 2h-6q-4-9-9-8z",
  sock: "M10 3l9 2-3 12q0 3-4 4H5q-4-1-2-4l6-3zM10 6l8 2M13 20q-2-5 3-5",
  nail: "M6 20V8a6 6 0 0 1 12 0v12M9 8v4q3 2 6 0V8q-3-6-6 0M19 2v4m-2-2h4",
  chain: "M2 3q2 13 10 13T22 3M12 16l-2 3 2 3 2-3zM4 3q2 10 8 10t8-10",
  ankle: "M8 2v10l-6 6q-1 3 2 3l13-4-2-6 1-9M7 11q4 2 9-1M11 12v2m0 0-1 2 2 0z",
  face: "M4 9V8a8 6 0 0 1 16 0v3c0 5-5 10-8 10s-8-5-8-10zM7 10h2m6 0h2m-7 6q2 1 4 0",
  body: "M9 2q0 3-5 4l4 7-3 9M15 2q0 3 5 4l-4 7 3 9M8 13q4 2 8 0",
  hair: "M3 20C9 16-2 3 12 2c13 0 3 15 9 18l-6 1M11 6q2 4 6 5 0 6-5 7-5-1-5-7 3-1 4-5M8 20l-3 1",
  full: "M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6M12 7v10m-3-7h6",
  undo: "M9 5 3 11l6 6M3 11h11q7 0 7 8",
  redo: "M15 5l6 6-6 6m6-6H10q-7 0-7 8",
  heart: "M12 21 3 12C-3 4 8-1 12 7 16-1 27 4 21 12Z",
  camera: "M3 6h5l2-3h4l2 3h5q1 0 1 2v11H2V8q0-2 1-2ZM16 12a4 4 0 1 0 0 .01",
  check: "m5 12 5 5L20 6",
  reset: "M3 11a9 9 0 1 1 2 7M3 4v7h7",
  star: "M12 2l2.9 6.5L22 10l-5.4 4.9.9 7.1L12 18l-6 4 1-7-5-5 7-1.5Z",
};
const ic = (name, n = 20) =>
  '<svg width="' +
  n +
  '" height="' +
  n +
  '" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="' +
  icons[name] +
  '"/></svg>';
const names = {
  dress: ["服装", "Wardrobe", ...styleList.map((t) => t[1])],
  shoe: [
    "高跟鞋",
    "Heels",
    "水晶透明跟",
    "黑漆细带",
    "银钻蝴蝶",
    "酒红细带",
    "香槟蝴蝶",
    "靛蓝细带",
    "珍珠水晶",
  ],
  sock: [
    "丝袜",
    "Hosiery",
    "不穿丝袜",
    "空气黑丝",
    "珍珠白丝",
    "摩卡棕丝",
    "法式波点",
    "细菱网袜",
    "黑玫瑰蕾丝",
    "月白蕾丝",
    "烟紫薄丝",
    "薄荷绿",
    "铅灰透肤",
    "葡萄花网",
    "裸色夹趾",
    "黑丝夹趾",
    "冰川蓝",
    "樱花粉",
    "100D 厚黑",
    "黑莓天鹅绒",
    "炭灰厚绒",
    "勃艮第红",
    "墨黑过膝袜",
    "奶白过膝袜",
    "黑色小腿袜",
    "白色小腿袜",
    "黑色连体袜",
    "肤色连体袜",
  ],
  nail: ["美甲", "Nails", ...polishSet.map((t) => t[0])],
  chain: [
    "胸链",
    "Body chains",
    "不佩戴",
    "银色肩网",
    "深海公主",
    "金色流苏",
    "粉晶绕身",
    "黑钻肩链",
    "碧玉腰链",
    "红宝石腰链",
    "珍珠披肩",
  ],
  ankle: [
    "脚链",
    "Foot chains",
    "不佩戴",
    "月光银缕",
    "深海蓝晶",
    "鎏金多层",
    "粉蝶绕踝",
    "星夜黑钻",
    "翡翠蝴蝶",
    "红宝石流苏",
    "碎珠双足",
  ],
  face: ["脸模", "Face", "清岚"],
  hair: [
    "发型",
    "Hair",
    "偏分长卷",
    "空气刘海",
    "高丸子头",
    "缎带双马尾",
    "高马尾",
    "法式抓夹",
    "姬发齐刘海",
    "丝绒蝴蝶结",
    "低绾碎发",
    "水钻侧分",
    "半扎微卷",
    "白缎发箍",
  ],
  dye: [
    "发色",
    "Hair color",
    "自然黑",
    "蓝黑",
    "栗子棕",
    "红茶棕",
    "浅蜜棕",
    "烟灰紫",
    "黑茶",
    "冷雾棕",
    "亚麻灰",
    "焦糖奶茶",
    "玫瑰茶棕",
    "酒红",
    "榛果棕",
    "奶咖金",
    "深海蓝灰",
    "巧克力",
    "琥珀渐染",
    "梅子紫",
    "樱花粉棕",
  ],
  lens: [
    "美瞳",
    "Lenses",
    "自然瞳",
    "琥珀",
    "榛果",
    "雾橄榄",
    "月光蓝",
    "灰紫",
  ],
  make: [
    "妆容",
    "Makeup",
    "原生妆",
    "蜜桃粉",
    "玫瑰红",
    "红丝绒",
    "肉桂橘",
    "冷莓紫",
  ],
};
names.toe = names.nail;
const availableHair = [0, 3, 8, 10, 11, 1, 2, 4, 5, 6, 7, 9];
const sockDensity = (i) => (i >= 16 && i < 24 ? 98 : i >= 24 ? 52 : 42);
const groups = [
  ["dress", "shoe", "sock", "nail", "chain", "ankle"],
  ["hair", "dye", "lens", "make"],
];
const cuts = {
  full: [443, 887, 1],
  dress: [443, 887, 1],
  make: [307, 220, 5.5],
  lens: [306, 206, 7],
  dye: [306, 222, 3.75],
  face: [307, 201, 4.35],
  hair: [303, 261, 3.3],
  chain: [352, 462, 3.35],
  shoe: [650, 1617, 5.6],
  ankle: [632, 1570, 5.7],
  toe: [674, 1667, 7.5],
  sock: [507, 1287, 1.82],
  nail: [654, 945, 7.6],
};
const tasks = [
  [
    "玫瑰晚宴",
    "把黑缎和深海蓝宝石搭在一起。",
    { dress: 7, shoe: 2, chain: 2, ankle: 2 },
  ],
  ["微醺红茶", "用红茶棕搭配酒红细带。", { dress: 8, shoe: 3, dye: 3, toe: 1 }],
  ["薄荷假日", "搭配清透的薄荷色。", { dress: 9, shoe: 0, sock: 9, nail: 6 }],
  [
    "月光舞会",
    "用香槟缎面搭配珍珠与白蕾丝。",
    { dress: 3, chain: 8, ankle: 8, shoe: 6, sock: 7 },
  ],
];
tasks.push(...MusePack.challenges);
let tab = 0,
  key = "dress",
  focus = "full",
  cx = 443,
  cy = 887,
  zoom = 1,
  base,
  geom,
  live = null,
  drag = null,
  rip = false,
  before = [],
  after = [],
  pending = 0,
  timer,
  task = -1;
let library = [],
  scores = [0, 0, 0, 0];
try {
  library = JSON.parse(localStorage.museRoomLooks || "[]");
  for (let item of library) {
    item.data.face = 0;
    if (!availableHair.includes(item.data.hair)) item.data.hair = 0;
  }
  scores = JSON.parse(localStorage.museRoomStars || "[0,0,0,0]");
} catch {}
function msg(t) {
  clearTimeout(timer);
  $("toast").textContent = t;
  $("toast").hidden = false;
  timer = setTimeout(() => ($("toast").hidden = true), 2200);
}
function bind(id, icon, title, fn) {
  $(id).innerHTML = ic(icon) + title;
  $(id).onclick = fn;
}
function saveBefore() {
  before.push(copy(s));
  if (before.length > 55) before.shift();
  after = [];
}
function edit(patch) {
  saveBefore();
  Object.assign(s, patch);
  render();
}
function historyMove(fwd) {
  let src = fwd ? after : before;
  if (!src.length) return;
  (fwd ? before : after).push(copy(s));
  s = src.pop();
  rip = key === "sock" && !!s.sock;
  render();
  if (focus) look(focus);
}
const v = $("view");
function look(id) {
  focus = id;
  [cx, cy, zoom] = cuts[id];
  if (id === "sock" && s.sock >= 20 && s.sock <= 23) {
    cx = 522;
    cy = s.sock <= 21 ? 1120 : 1320;
    zoom = 2.2;
  }
  if (id === "sock" && [12, 13].includes(s.sock)) {
    cx = 666;
    cy = 1665;
    zoom = 7.6;
  }
  paint();
  queue();
}
function paint() {
  if (!base) return;
  let w = v.clientWidth,
    h = v.clientHeight,
    scale = Math.min(devicePixelRatio + 0.36, 2);
  if (!w || !h) return;
  if (v.width !== Math.round(w * scale) || v.height !== Math.round(h * scale)) {
    v.width = Math.round(w * scale);
    v.height = Math.round(h * scale);
  }
  let g = v.getContext("2d");
  g.setTransform(scale, 0, 0, scale, 0, 0);
  let z = Math.min(h / H, w / (W * 0.8)) * zoom;
  cx = clamp(cx, 180, 700);
  cy = clamp(
    cy,
    Math.min(H / 2, (h * 0.5) / z),
    Math.max(H / 2, H - (h * 0.5) / z),
  );
  if (W * z >= w && zoom < 3) cx = clamp(cx, (w * 0.5) / z, W - (w * 0.5) / z);
  let x = w / 2 - cx * z,
    y = h / 2 - cy * z;
  geom = { x, y, z };
  g.imageSmoothingQuality = "high";
  {
    g.save();
    g.fillStyle = "#e8dbd0";
    g.fillRect(0, 0, w, h);
    g.filter = "blur(22px)";
    g.globalAlpha = 0.58;
    g.drawImage(base, 0, 0, 100, H, -52, -100, w * 0.55 + 100, h + 200);
    g.drawImage(base, 748, 0, 135, H, w * 0.5, -100, w * 0.55 + 60, h + 200);
    g.restore();
    g.drawImage(base, x, y, W * z, H * z);
  }
  g.save();
  g.translate(x, y);
  g.scale(z, z);
  if (drawnLook && z > 1.02) enhanced(g, drawnLook, -y / z, (h - y) / z, live);
  else if (drawnLook) decorate(g, drawnLook);
  $("entry").hidden = true;
  g.restore();
  $("mag").textContent = zoom.toFixed(1) + "×";
  $("stamp").hidden = zoom > 1.6;
  $("tearHelp").hidden = !(!yoga(s) && rip && key === "sock" && s.sock);
  v.style.cursor = $("tearHelp").hidden ? "grab" : "crosshair";
  for (let b of $("views").children)
    b.classList.toggle("active", b.dataset.id === focus);
}
function redraw() {
  pending = 0;
  refreshLook();
}
function queue() {
  if (!pending) pending = requestAnimationFrame(redraw);
}
function zoomBy(m, e) {
  let next = clamp(zoom * m, 1, 10);
  if (next <= 1) return look("full");
  if (e && geom) {
    let b = v.getBoundingClientRect(),
      f = (1 - zoom / next) / geom.z;
    cx += (e.clientX - b.left - b.width / 2) * f;
    cy += (e.clientY - b.top - b.height / 2) * f;
  }
  zoom = next;
  focus = "";
  paint();
  queue();
}
function point(e) {
  let r = v.getBoundingClientRect();
  return [
    Math.round((e.clientX - r.left - geom.x) / geom.z),
    Math.round((e.clientY - r.top - geom.y) / geom.z),
  ];
}
v.onwheel = (e) => {
  e.preventDefault();
  zoomBy(e.deltaY < 0 ? 1.16 : 1 / 1.16, e);
};
v.onpointerdown = (e) => {
  if (drag || !base) return;
  v.setPointerCapture(e.pointerId);
  let [x, y] = point(e);
  drag = [e.clientX, e.clientY, cx, cy, e.pointerId];
  if (
    !yoga(s) &&
    rip &&
    s.sock &&
    key === "sock" &&
    y > 855 &&
    y < 1700 &&
    x > 210 &&
    x < 750
  ) {
    live = { pts: [[x, y]], r: s.size };
    queue();
  }
};
v.onpointermove = (e) => {
  if (!drag || drag[4] !== e.pointerId) return;
  if (live) {
    let p = point(e),
      prev = live.pts.at(-1);
    if (Math.hypot(p[0] - prev[0], p[1] - prev[1]) < 3) return;
    live.pts.push(p);
    queue();
  } else if (zoom > 1) {
    cx = drag[2] - (e.clientX - drag[0]) / geom.z;
    cy = drag[3] - (e.clientY - drag[1]) / geom.z;
    paint();
    if (missingPhotos(s).length) queue();
  }
};
v.onlostpointercapture =
  v.onpointerup =
  v.onpointercancel =
    (e) => {
      if (!drag || drag[4] !== e.pointerId) return;
      drag = null;
      if (live) {
        saveBefore();
        s.damage.push(live);
        live = null;
        queue();
        controls();
        buttons();
      }
    };
const thumbCache = {};
function thumb(k, i) {
  let tag = k + i;
  if (i < previewSizes[k])
    return globalThis.inlineThumbnails?.[tag] || "assets/t-" + tag + ".webp";
  if (k === "dress")
    return (
      MusePack.outfits[i - previewSizes.dress]?.thumbnail ||
      assets[styleList[i][0]]
    );
  if (thumbCache[tag]) return thumbCache[tag];
  let a = { ...defaults, dress: 0, [k]: i },
    d = sheet(320, 338),
    g = context(d);
  if (k === "nail" || k === "toe") {
    samplePolish(g, i, k === "toe");
  } else if (k === "lens") {
    d.height = 240;
    g.fillStyle = "#efe9e6";
    g.fillRect(0, 0, 320, 240);
    let z = g.createRadialGradient(160, 120, 0, 160, 120, 87);
    for (let [stop, c] of [
      [0, "#1e1721"],
      [0.35, "#211a1d"],
      [0.41, iris[i]],
      [0.86, iris[i]],
      [1, "#372d32"],
    ])
      z.addColorStop(stop, c);
    dot(g, 160, 120, 87, z);
    for (let n = 0; n < 176; n++) {
      let t = (n * 6.28) / 176;
      line(
        g,
        "M" +
          (160 + 34 * Math.cos(t)) +
          " " +
          (120 + 34 * Math.sin(t)) +
          "L" +
          (160 + (71 + 9 * Math.cos(n * 3)) * Math.cos(t)) +
          " " +
          (120 + (71 + 9 * Math.cos(n * 3)) * Math.sin(t)),
        n % 2 ? "#ffffff30" : "#21132436",
        1.4,
      );
    }
    dot(g, 132, 86, 13, "#ffffffe0");
    dot(g, 152, 80, 4, "#fff");
  } else {
    const crop = {
      dress: [77, 299, 642, 661],
      shoe: [530, 1528, 247, 234],
      sock: [301, 868, 367, 478],
      ankle: [516, 1461, 239, 243],
      hair: [120, 1, 336, 342],
      face: [193, 112, 228, 197],
      make: [230, 151, 151, 137],
      dye: [161, 61, 278, 288],
      chain: [145, 279, 410, 403],
    }[k];
    if (k === "sock" && i >= 20 && i <= 23)
      crop.splice(0, 4, 342, i <= 21 ? 932 : 1110, 340, 405);
    if (k === "sock" && [12, 13].includes(i))
      crop.splice(0, 4, 547, 1548, 214, 180);
    if (k === "sock") a.opacity = i >= 16 ? sockDensity(i) : 66;
    if (k === "face") d.height = 275;
    if (k === "dress" && i === 15) crop.splice(0, 4, 42, 323, 734, 1100);
    g.imageSmoothingQuality = "high";
    if (["face", "hair", "dye", "make"].includes(k)) {
      let [x, y, w, h] = crop;
      g.fillStyle = "#dfa997";
      g.fillRect(0, 0, d.width, d.height);
      g.drawImage(photos[35], x, y, w, h, 0, 0, d.width, d.height);
      g.drawImage(
        cranial(a),
        (x - 110) * 2,
        y * 2,
        w * 2,
        h * 2,
        0,
        0,
        d.width,
        d.height,
      );
    } else g.drawImage(assemble(a), ...crop, 0, 0, d.width, d.height);
  }

  return (thumbCache[tag] = d.toDataURL("image/webp", 0.9));
}
function choose(k, i) {
  let patch = { [k]: i };
  if (k === "dress" && i === 15 && s.sock)
    msg("瑜伽裤下暂时隐藏丝袜，换装后恢复");
  if (k === "sock" && yoga(s) && i) {
    patch.dress = 18;
    msg("已换上网球裙，方便试穿丝袜");
  }
  if (k === "sock") {
    if (i !== s.sock) {
      patch.damage = [];
      if (i >= 16 || s.sock >= 16) patch.opacity = sockDensity(i);
    }
    rip = !!i;
    if (i && s.opacity === 0) patch.opacity = sockDensity(i);
  }
  edit(patch);
  if (["sock", "dress", "nail", "toe", "chain", "ankle", "shoe"].includes(k))
    look(k);
}
function go(k) {
  key = k;
  tab = groups[1].includes(key) ? 1 : 0;
  rip = key === "sock" && !!s.sock;
  $("scroll").scrollTop = 0;
  look(key);
  render();
}
function buttons() {
  $("undo").disabled = !before.length;
  $("redo").disabled = !after.length;
  $("stamp").innerHTML =
    '<div class="small">MUSE &nbsp; / &nbsp; ' +
    String(s.face + 1).padStart(2, "0") +
    "</div><b>" +
    [
      "Lynn",
      "Serin",
      "Haru",
      "Rina",
      "Aria",
      "Yumi",
      "Mira",
      "Lune",
      "Sia",
      "Yuzu",
      "Ruby",
      "Hazel",
    ][s.face] +
    "</b><i></i><span>" +
    names.face[s.face + 2] +
    " · " +
    names.dress[s.dress + 2] +
    "</span>";
}
function render() {
  buttons();
  queue();
  $("nav").innerHTML = ["衣橱搭配", "人物定制", "主题挑战"]
    .map(
      (t, i) =>
        '<button class="' +
        (tab === i ? "active" : "") +
        '">' +
        t +
        "</button>",
    )
    .join("");
  Array.from($("nav").children).forEach(
    (b, i) =>
      (b.onclick = () => {
        if (i === 2) {
          $("scroll").scrollTop = 0;
          tab = 2;
          rip = false;
          key = "task";
          look("full");
          render();
        } else go(i === 1 ? "hair" : groups[i][0]);
      }),
  );
  $("rail").hidden = tab === 2;
  $("rail").style.display = tab === 2 ? "none" : "flex";
  $("rail").innerHTML = (groups[tab] || [])
    .map(
      (k) =>
        '<button class="' +
        (key === k || (k === "nail" && key === "toe") ? "active" : "") +
        '">' +
        ic(k, 25) +
        names[k][0] +
        "</button>",
    )
    .join("");
  Array.from($("rail").children).forEach(
    (b, i) => (b.onclick = () => go(groups[tab][i])),
  );
  $("scroll").dataset.group = key;
  $("cards").className = "grid";
  $("cards").innerHTML = "";
  if (tab === 2) return challenges();
  let [cn, en, ...options] = names[key];
  let order =
    key === "face"
      ? [0]
      : key === "hair"
        ? availableHair
        : key === "dress"
          ? [
              ...styleList.map((_, i) => i).slice(21),
              15,
              16,
              17,
              18,
              19,
              20,
              0,
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12,
              13,
              14,
            ]
          : key === "sock"
            ? [
                0, 20, 21, 22, 23, 24, 25, 16, 13, 12, 6, 7, 8, 9, 17, 18, 19,
                1, 2, 3, 4, 5, 10, 11, 14, 15,
              ]
            : options.map((_, i) => i);
  $("section").innerHTML =
    "<h2>" +
    cn +
    "</h2><em>" +
    en +
    "</em><small>" +
    String(order.indexOf(s[key]) + 1).padStart(2, "0") +
    " / " +
    String(order.length).padStart(2, "0") +
    "</small>";
  if (key === "dress") {
    let btn = addBtn(
      $("section"),
      "试穿配套妆发",
      () => {
        let [hair, dye, lens, make, nail] =
          {
            15: [2, 2, 3, 1, 4],
            16: [5, 1, 1, 2, 9],
            17: [3, 7, 4, 1, 3],
            18: [4, 2, 3, 1, 6],
            19: [7, 15, 1, 3, 1],
            20: [6, 8, 4, 4, 5],
          }[s.dress] ||
          [
            [0, 1, 1, 4, 0],
            [0, 2, 2, 1, 4],
            [1, 2, 3, 5, 5],
            [0, 3, 2, 2, 8],
            [1, 2, 3, 3, 1],
          ][s.dress % 5];
        edit({
          hair: availableHair.includes(hair) ? hair : 0,
          dye,
          lens,
          make,
          nail,
          toe: nail,
          dyeMix: 65,
          makeMix: 60,
          lensMix: 49,
        });
        look("face");
      },
      "pill soft",
    );
    $("section").insertBefore(btn, btn.previousElementSibling);
  }

  if (key === "toe" || key === "nail") {
    $("section").innerHTML =
      "<h2>美甲</h2>" +
      ["nail", "toe"]
        .map(
          (k, i) =>
            '<button class="pill ' +
            (key === k ? "soft" : "") +
            '" data-n="' +
            k +
            '">' +
            ["手部", "脚部"][i] +
            "</button>",
        )
        .join("");
    $("section")
      .querySelectorAll("button")
      .forEach((b) => (b.onclick = () => go(b.dataset.n)));
  }
  options = order.map((i) => names[key][i + 2]);
  options.forEach((name, j) => {
    let i = order[j];
    let b = document.createElement("button"),
      on = i === s[key];
    b.className = "card" + (on ? " on" : "");
    b.setAttribute("aria-pressed", on);
    b.innerHTML =
      '<img loading="lazy" decoding="async" alt="" src="' +
      thumb(key, i) +
      '">' +
      name +
      (on ? '<span class="check">' + ic("check", 16) + "</span>" : "");
    b.onclick = () => {
      let left = $("cards").scrollLeft;
      choose(key, i);
      $("cards").scrollLeft = left;
    };
    $("cards").append(b);
  });
  controls();
}
function addBtn(parent, title, fn, css = "pill") {
  let b = document.createElement("button");
  b.className = css;
  b.innerHTML = title;
  b.onclick = fn;
  parent.append(b);
  return b;
}
function controls() {
  let el = $("settings");
  el.innerHTML = "";
  function slider(k, title, min = -80, max = 80) {
    let l = document.createElement("div");
    l.className = "control";
    l.innerHTML =
      '<label for="r' +
      k +
      '">' +
      title +
      '</label><input id="r' +
      k +
      '" type="range" min="' +
      min +
      '" max="' +
      max +
      '" value="' +
      s[k] +
      '"><output>' +
      s[k] +
      "</output>";
    let r = l.children[1],
      dirty = false;
    r.oninput = () => {
      if (!dirty) {
        saveBefore();
        dirty = true;
      }
      l.lastChild.value = s[k] = +r.value;
      buttons();
      queue();
    };
    r.onchange = () => (dirty = false);
    el.append(l);
  }
  if (["toe", "nail"].includes(key))
    addBtn(
      $("section"),
      "手脚同款",
      () => edit({ nail: s[key], toe: s[key] }),
      "pill soft",
    );

  if (["dye", "make", "lens"].includes(key) && s[key])
    slider(
      key + "Mix",
      { make: "妆容浓度", dye: "染色强度", lens: "显色度" }[key],
      0,
      100,
    );
  if (key === "sock") {
    if (yoga(s))
      el.innerHTML =
        '<p class="caption">瑜伽裤下不显示丝袜。选袜款时切换到网球裙。</p>';
    else if (!s.sock)
      el.innerHTML = '<p class="caption">选一双丝袜，就能在腿上拖动撕开。</p>';
    else {
      let r = document.createElement("div");
      r.className = "spread";
      el.append(r);
      addBtn(
        r,
        rip ? "✓ 手撕模式" : "开启手撕",
        () => {
          rip = !rip;
          controls();
          paint();
        },
        rip ? "pill soft" : "pill",
      );
      addBtn(r, "撤回一处", () =>
        edit({ damage: s.damage.slice(0, -1) }),
      ).disabled = !s.damage.length;
      addBtn(r, "换回新袜", () => edit({ damage: [] })).disabled =
        !s.damage.length;
      slider("opacity", "不透明度", 0, 100);
      if (rip) slider("size", "破口宽度", 5, 38);
    }
  }
  if (key === "shoe")
    addBtn(el, "搭配脚部美甲  →", () => go("toe"), "pill soft");
  if (key === "toe") addBtn(el, "搭配脚链  →", () => go("ankle"), "pill soft");
  if (task >= 0) taskInfo(el);
}
function taskInfo(el) {
  let [title, desc, goal] = tasks[task],
    keys = Object.keys(goal),
    hits = keys.filter((k) => s[k] === goal[k]).length;
  let box = document.createElement("div");
  box.className = "mission";
  box.innerHTML =
    '<div class="spread"><b>' +
    title +
    " · " +
    hits +
    " / " +
    keys.length +
    "</b></div>";
  let done = hits === keys.length;
  for (let k of keys)
    addBtn(
      box,
      (s[k] === goal[k] ? "✓ " : "") + names[k][goal[k] + 2],
      () => go(k),
      s[k] === goal[k] ? "pill soft" : "pill",
    );
  addBtn(
    box,
    "退出",
    () => {
      task = -1;
      render();
    },
    "caption",
  );
  if (done) {
    scores[task] = 1;
    try {
      localStorage.museRoomStars = JSON.stringify(scores);
    } catch {}
    box.firstChild.innerHTML = "<b>★ " + title + " · 挑战成功！</b>";
  }
  el.prepend(box);
}
function challenges() {
  $("section").innerHTML =
    "<h2>主题挑战</h2><em>Lookbook</em><small>★ " +
    scores.reduce((a, b) => a + b, 0) +
    " / " +
    tasks.length +
    "</small>";
  let box = $("cards");
  box.className = "list";
  tasks.forEach(([title, desc, obj], i) => {
    let b = addBtn(
      box,
      '<img src="' +
        thumb("dress", obj.dress ?? initial.dress) +
        '"><div><b>' +
        title +
        "</b><p>" +
        desc +
        "</p></div><span>" +
        (scores[i] ? "★" : "→") +
        "</span>",
      () => {
        task = i;
        go("dress");
      },
      "mission task",
    );
  });
  $("settings").innerHTML =
    '<p class="caption">选一个主题，按清单搭配。点击单品名称可跳转到对应分类。</p>';
  if (task >= 0) taskInfo($("settings"));
}
async function download() {
  let doc = copy(s);
  if (!(await preparePhoto(doc, true))) return;
  let src = assemble(doc, null, true),
    c = sheet(W * 2, H * 2),
    ctx = context(c),
    a = document.createElement("a");
  ctx.scale(2, 2);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(src, 0, 0);
  enhanced(ctx, doc, 0, H, null, src);
  a.download =
    "Muse-" +
    names.face[s.face + 2] +
    "-" +
    names.dress[doc.dress + 2] +
    ".png";
  a.href = c.toDataURL();
  a.click();
  msg("已生成全身造型 PNG");
}
function persist() {
  try {
    localStorage.museRoomLooks = JSON.stringify(library);
    return true;
  } catch {
    return false;
  }
}
function album() {
  let d = $("modal"),
    box = $("library");
  box.innerHTML = "";
  if (!library.length)
    box.innerHTML =
      '<p style="grid-column:1/-1">点「保存造型」后，就能在这里回看和试穿。</p>';
  library.forEach((item, i) => {
    let r = document.createElement("div");
    r.className = "saved";
    addBtn(r, '<img alt="穿上造型" src="' + item.pic + '">', () => {
      d.close();
      saveBefore();
      s = { ...defaults, ...copy(item.data), face: 0 };
      go("dress");
    });
    let t = document.createElement("div");
    t.className = "spread";
    t.textContent = names.face[item.data.face + 2];
    addBtn(t, "删除", () => {
      if (confirm("删除这套已保存的造型？")) {
        library.splice(i, 1);
        persist();
        album();
      }
    });
    r.append(t);
    box.append(r);
  });
  if (!d.open) d.showModal();
}
async function saveLook() {
  const doc = copy(s);
  if (!(await preparePhoto(doc))) return;
  if (library.length >= 36) return msg("已保存 36 套，请先删除一套");
  let c = sheet(180, 300);
  let a = assemble(doc);
  context(c).drawImage(a, 15, 0, 150, 300);
  library.unshift({
    data: doc,
    pic: c.toDataURL("image/webp", 0.82),
  });
  msg(
    persist() ? "已保存到「我的造型」" : "浏览器存储不可用，本次打开期间可回看",
  );
}
function start() {
  bind("undo", "undo", "", () => historyMove(false));
  bind("redo", "redo", "", () => historyMove(true));
  bind("export", "camera", "导出写真", download);
  bind("save", "heart", "保存造型", saveLook);
  bind("album", "heart", '<span class="wide">我的造型</span>', album);
  $("close").onclick = () => $("modal").close();
  bind("reset", "reset", "重置造型", () => {
    saveBefore();
    s = copy(initial);
    go("dress");
  });
  bind("fit", "full", "", () => look("full"));
  $("plus").onclick = () => zoomBy(1.32);
  $("minus").onclick = () => zoomBy(1 / 1.32);
  for (let [k, t] of Object.entries({
    full: "全身",
    face: "面部",
    chain: "上身",
    nail: "手部",
    shoe: "脚部",
  })) {
    let b = addBtn($("views"), ic(k, 19) + t, () => look(k), "");
    b.dataset.id = k;
  }
  document.addEventListener("keydown", (e) => {
    if ($("modal").open || $("community").open) return;
    if ((e.ctrlKey || e.metaKey) && ["z", "y"].includes(e.key.toLowerCase())) {
      e.preventDefault();
      historyMove(e.key.toLowerCase() === "y" || e.shiftKey);
    }
    if (e.key === "Escape") look("full");
  });
  setupCommunity();
  new ResizeObserver(paint).observe(v);
  render();
}
start();
const firstFrame = $("entry");
if (firstFrame.complete) showEntry();
else {
  firstFrame.onload = showEntry;
  firstFrame.onerror = queue;
}
