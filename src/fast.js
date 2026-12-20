const previewSizes = {
  dress: 24,
  shoe: 7,
  sock: 26,
  nail: 12,
  chain: 9,
  ankle: 9,
  face: 1,
  hair: 12,
  dye: 19,
  lens: 6,
  make: 6,
  toe: 12,
};
const requests = new Map();
let drawnLook = null,
  changeNumber = 0;
function missingPhotos(a, full = false) {
  const shoe = shoeIds[a.shoe];
  const ids = new Set([35, styleList[a.dress][0], hairMap[a.hair][0], shoe]);
  if ([2, 4, 5, 8].includes(a.hair)) ids.add(66);
  if (a.nail || full || (zoom > 1 && cy > 540 && cy < 1310)) ids.add(70);
  if (a.toe || a.sock || full || (zoom > 1 && cy >= 1100))
    ids.add({ 35: 71, 45: 72, 46: 73 }[shoe]);
  return [...ids].filter((id) => !photos[id]);
}
function getPhoto(id) {
  if (photos[id]) return Promise.resolve();
  if (!requests.has(id)) {
    const img = new Image();
    img.src = assets[id];
    requests.set(
      id,
      img
        .decode()
        .then(() => {
          photos[id] = img;
        })
        .finally(() => requests.delete(id)),
    );
  }
  return requests.get(id);
}
async function preparePhoto(a, full = false) {
  try {
    await Promise.all(missingPhotos(a, full).map(getPhoto));
    return true;
  } catch {
    msg("图片未能下载，请检查网络后重试");
    return false;
  }
}
function showEntry() {
  const img = $("entry");
  if (base) return;
  if (!img.naturalWidth) {
    queue();
    return;
  }
  base = sheet();
  context(base).drawImage(img, 0, 0, W, H);
  paint();
}
function refreshLook() {
  const rev = ++changeNumber,
    a = copy(s);
  const img = $("entry");
  if (
    !drawnLook &&
    zoom === 1 &&
    !live &&
    (!img.complete || img.naturalWidth) &&
    JSON.stringify(a) === JSON.stringify(initial)
  ) {
    paint();
    document.dispatchEvent(new CustomEvent("muse:look", { detail: a }));
    return;
  }
  const ids = missingPhotos(a);
  if (ids.length) {
    Promise.all(ids.map(getPhoto))
      .then(() => {
        if (rev === changeNumber) queue();
      })
      .catch(() => {
        if (rev === changeNumber) msg("图片未能下载，请重新点选");
      });
    return;
  }
  base = assemble(a, live, true);
  drawnLook = a;
  paint();
  if (!live)
    document.dispatchEvent(new CustomEvent("muse:look", { detail: copy(a) }));
}
