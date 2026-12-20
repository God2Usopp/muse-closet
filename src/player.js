(() => {
  const bg = $("bgm"),
    btn = $("music"),
    lv = $("musicLevel"),
    vol = $("volume");
  bg.volume = 0.35;
  btn.onclick = async () => {
    if (bg.paused) {
      try {
        await bg.play();
      } catch {
        msg("请再点击一次播放音乐");
      }
    } else bg.pause();
  };
  bg.onplay = bg.onpause = () => {
    btn.setAttribute("aria-pressed", !bg.paused);
    btn.setAttribute("aria-label", bg.paused ? "播放音乐" : "暂停音乐");
    btn.innerHTML = bg.paused
      ? '♫ <span class="label">音乐</span>'
      : 'Ⅱ <span class="label">暂停</span>';
  };
  $("levels").onclick = () => (lv.hidden = !lv.hidden);
  vol.oninput = () => {
    bg.volume = vol.value / 100;
    $("percent").textContent = vol.value + "%";
  };
  document.addEventListener("pointerdown", (e) => {
    if (!$("musicBox").contains(e.target)) lv.hidden = true;
  });
})();
