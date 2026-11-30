// 中英切換：依瀏覽器語言自動選（偏好中文 → 中文，其他 → 英文），右上角按鈕可手動切換並記住。
// 放在 <head> 同步執行，避免先閃出另一種語言。
(function () {
  var KEY = 'lang';
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function detect() {
    var first = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    return /^zh/i.test(first) ? 'zh' : 'en';
  }
  function apply(l) {
    var html = document.documentElement;
    html.setAttribute('data-lang', l);
    html.setAttribute('lang', l === 'zh' ? 'zh-Hant-TW' : 'en');
    var t = html.getAttribute('data-title-' + l);
    if (t) document.title = t;
    var b = document.getElementById('lang-toggle');
    if (b) b.textContent = l === 'zh' ? 'English' : '中文';
  }
  var current = saved() === 'zh' || saved() === 'en' ? saved() : detect();
  apply(current);
  document.addEventListener('DOMContentLoaded', function () {
    apply(current);
    var b = document.getElementById('lang-toggle');
    if (!b) return;
    b.addEventListener('click', function () {
      current = current === 'zh' ? 'en' : 'zh';
      try { localStorage.setItem(KEY, current); } catch (e) {}
      apply(current);
    });
  });
})();
