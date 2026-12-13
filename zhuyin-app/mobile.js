// 平板（短邊 ≥ 600px）維持 1280 寬的原版版面；手機使用 mobile.css 的直式版面。
(function () {
  try {
    if (Math.min(screen.width, screen.height) >= 600) {
      document.getElementById('vp').setAttribute('content', 'width=1280');
    }
  } catch (e) {}
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
