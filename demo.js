(function () {
  var stage = document.querySelector('.demo-stage');
  var tabs = document.querySelectorAll('.demo-tab');
  if (!stage || !tabs.length) return;

  function setMode(mode) {
    stage.classList.remove('is-drift', 'is-normal');
    void stage.offsetWidth; // アニメーションを最初から再生し直す
    stage.classList.add(mode === 'normal' ? 'is-normal' : 'is-drift');
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-mode') === mode;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  tabs.forEach(function (t) {
    t.addEventListener('click', function () { setMode(t.getAttribute('data-mode')); });
  });
})();

// 公式動画：タップしてから読み込む(ページを軽く保つ)
(function () {
  document.querySelectorAll('.yt').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-id');
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&mute=1&playsinline=1&rel=0';
      f.title = 'スマバギ4WDドリフト フレックスの紹介動画';
      f.allow = 'autoplay; encrypted-media; picture-in-picture';
      f.allowFullscreen = true;
      btn.replaceWith(f);
      f.className = 'yt-frame';
    });
  });
})();
