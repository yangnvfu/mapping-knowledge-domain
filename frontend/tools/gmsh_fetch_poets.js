/**
 * 古墨书(gmsh.org.cn) 唐代诗人列表批量抓取脚本
 *
 * 用法：
 *   1. 在浏览器打开 http://www.gmsh.org.cn/authors/dynasty/唐代
 *   2. 按 F12 打开开发者工具，切到 Console(控制台)
 *   3. 若提示 "Don't paste code you don't understand"，先输入 allow pasting 回车
 *   4. 粘贴本脚本内容，回车
 *   5. 等待跑完(约 82 页)，会自动下载 gmsh_tang_poets.json
 *   6. 把下载的 json 放进项目 tools/ 目录，我来解析接入
 *
 * 说明：
 *   - 在 gmsh.org.cn 页面内执行，fetch 同源，不受跨域限制
 *   - 只抓列表页(82页)，不抓详情页，速度可控
 *   - 每页间隔 120ms，温和限速，避免被封
 */
(async function () {
  'use strict';

  var TOTAL_PAGES = 82;
  var BASE = location.origin;
  var DYNASTY = encodeURIComponent('唐代');
  var rows = [];

  function sleep(ms) {
    return new Promise(function (r) { setTimeout(r, ms); });
  }

  console.log('开始抓取古墨书唐代诗人，共 ' + TOTAL_PAGES + ' 页...');

  for (var p = 1; p <= TOTAL_PAGES; p++) {
    var url = p === 1
      ? BASE + '/authors/dynasty/' + DYNASTY
      : BASE + '/authors/dynasty/' + DYNASTY + '-' + p + '.html';

    try {
      var res = await fetch(url, { headers: { 'Accept': 'text/html' } });
      if (!res.ok) {
        console.warn('第 ' + p + ' 页 HTTP ' + res.status + '，跳过');
        continue;
      }
      var html = await res.text();
      var doc = new DOMParser().parseFromString(html, 'text/html');
      var items = doc.querySelectorAll('.author-list-item');

      items.forEach(function (it) {
        var a = it.querySelector('.author-list-name a');
        var meta = it.querySelector('.author-list-meta');
        var bio = it.querySelector('.author-list-bio');
        var img = it.querySelector('img');
        if (!a) return;
        rows.push({
          name: a.textContent.trim(),
          href: a.href,
          meta: meta ? meta.textContent.trim() : '',
          bio: bio ? bio.textContent.trim() : '',
          avatar: img ? img.src : ''
        });
      });

      console.log('第 ' + p + '/' + TOTAL_PAGES + ' 页完成，累计 ' + rows.length + ' 位');
    } catch (e) {
      console.error('第 ' + p + ' 页失败:', e);
    }

    await sleep(120);
  }

  // 去重(按姓名)
  var seen = {};
  rows = rows.filter(function (r) {
    if (seen[r.name]) return false;
    seen[r.name] = true;
    return true;
  });

  var blob = new Blob([JSON.stringify(rows, null, 2)], { type: 'application/json' });
  var dl = document.createElement('a');
  dl.href = URL.createObjectURL(blob);
  dl.download = 'gmsh_tang_poets.json';
  document.body.appendChild(dl);
  dl.click();
  dl.remove();

  console.log('完成！共 ' + rows.length + ' 位，已下载 gmsh_tang_poets.json');
})();
