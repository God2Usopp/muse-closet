// Shared links only contain bounded numeric outfit choices. Never execute code from the URL.
function setupCommunity() {
  if (location.hostname.endsWith(".github.io")) {
    const download = document.querySelector('a[download="Muse-source.zip"]');
    const project = location.pathname.split("/")[1];
    if (project)
      download.href =
        "https://github.com/" +
        location.hostname.split(".")[0] +
        "/" +
        project +
        "/archive/refs/heads/main.zip";
  }
  const fields = [
    "dress",
    "hair",
    "dye",
    "lens",
    "make",
    "shoe",
    "sock",
    "toe",
    "nail",
    "chain",
    "ankle",
    "opacity",
    "dyeMix",
    "lensMix",
    "makeMix",
  ];
  const receive = () => {
    let raw = location.hash.slice(1);
    if (!/^look=1(\.[0-9]{1,3}){15}$/.test(raw)) return;
    const values = raw.split(".").slice(1).map(Number);
    if (
      values.some(
        (v, i) => v > (names[fields[i]] ? names[fields[i]].length - 3 : 100),
      )
    )
      return;
    Object.assign(
      s,
      Object.fromEntries(fields.map((field, i) => [field, values[i]])),
      { damage: [] },
    );
  };
  receive();
  window.addEventListener("hashchange", () => {
    receive();
    go("dress");
  });
  const dialog = $("community");
  $("share").onclick = () => {
    let look = s;
    const page = new URL(
      location.protocol === "file:"
        ? "https://muse-lynn.vercel.app/"
        : location.href,
    );
    page.search = "";
    page.hash = "look=1." + fields.map((k) => Math.round(look[k])).join(".");
    $("lookURL").value = page.href;
    $("tweet").href =
      "https://twitter.com/intent/tweet?" +
      new URLSearchParams({
        text:
          "我在 Muse 星光衣橱搭了一套「" +
          styleList[look.dress][1] +
          "」，来试试你的搭配吧。",
        url: page.href,
      });
    $("copyLink").textContent = "复制造型链接";
    dialog.showModal();
  };
  $("dismiss").onclick = () => dialog.close();
  $("lookURL").onclick = (e) => e.target.select();
  $("copyLink").onclick = async () => {
    try {
      await navigator.clipboard.writeText($("lookURL").value);
      $("copyLink").textContent = "已复制";
    } catch {
      $("lookURL").select();
      $("copyLink").textContent = "请复制选中链接";
    }
  };
}
