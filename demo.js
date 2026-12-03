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
