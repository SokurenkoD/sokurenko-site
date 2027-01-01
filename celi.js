/* Цели Яндекс.Метрики: нажатия на ссылки. Содержимое страниц никуда не передаётся. */
(function () {
  var ID = 114886672;
  function goal(href) {
    var m = href.match(/^https?:\/\/(?:www\.)?t\.me\/([^\/?#]+)/i);
    if (m) {
      m = m[1].toLowerCase();
      return m === 'sokurenko_d' ? 'tg_lichka' : m === 'sokurenko_denis' ? 'tg_kanal' : m === 'ai_sokurenko_bot' ? 'tg_bot' : '';
    }
    if (/^https?:\/\/(?:www\.)?(?:youtube\.com|youtu\.be)\//i.test(href)) return 'youtube';
    if (/\/hybrid-sales(?:\.html)?(?:[?#]|$)/.test(href) && !/\/hybrid-sales/.test(location.pathname)) return 'kurs';
    return '';
  }
  function hit(e) {
    if (e.type === 'auxclick' && e.button !== 1) return;
    var a = e.target.closest && e.target.closest('a[href]'), g = a && goal(a.href), w = window;
    if (!g) return;
    /* «Пульт» внутри страницы курса своего счётчика не имеет, считаем на странице курса */
    try { if (!w.ym && w.top.ym) w = w.top; } catch (x) {}
    if (w.ym) w.ym(ID, 'reachGoal', g);
  }
  document.addEventListener('click', hit, true);
  document.addEventListener('auxclick', hit, true);
})();
