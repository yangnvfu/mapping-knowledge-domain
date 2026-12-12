/**
 * 古墨书(gmsh.org.cn) 唐代诗人头像全量下载脚本
 *
 * 用法：
 *   1. 浏览器打开 http://www.gmsh.org.cn/authors/dynasty/唐代
 *   2. F12 → Console，若提示 "Don't paste code you don't understand"，先输入 allow pasting 回车
 *   3. 粘贴本脚本，回车，等待约 2-3 分钟
 *   4. 自动下载 gmsh_avatars.json，把它放进项目 tools/ 目录
 *
 * 说明：
 *   - 抓 82 页名单 + 逐张下载头像，转为 base64 内嵌 JSON
 *   - 每张约 1.8KB，总量约 4MB，单个文件即可
 *   - 不要刷新页面，否则会中断
 */
(async function () {
  'use strict';

  var TOTAL_PAGES = 82;
  var BASE = location.origin;
  var DY = encodeURIComponent('唐代');

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* ① 抓取诗人名单 */
  console.log('① 抓取诗人名单...');
  var list = [];
  for (var p = 1; p <= TOTAL_PAGES; p++) {
    var url = p === 1
      ? BASE + '/authors/dynasty/' + DY
      : BASE + '/authors/dynasty/' + DY + '-' + p + '.html';
    try {
      var r = await fetch(url);
      if (!r.ok) { console.warn('  第 ' + p + ' 页 HTTP ' + r.status); continue; }
      var doc = new DOMParser().parseFromString(await r.text(), 'text/html');
      doc.querySelectorAll('.author-list-item').forEach(function (it) {
        var a = it.querySelector('.author-list-name a');
        var img = it.querySelector('img');
        if (a && img && img.src) list.push({ name: a.textContent.trim(), url: img.src });
      });
    } catch (e) {
      console.warn('  第 ' + p + ' 页失败:', e.message);
    }
    if (p % 10 === 0) console.log('  ' + p + '/' + TOTAL_PAGES);
    await sleep(100);
  }
  console.log('  名单共 ' + list.length + ' 位');

  /* ② 逐张下载头像 */
  console.log('② 下载头像（约 2-3 分钟，请勿刷新页面）...');
  var out = [];
  for (var i = 0; i < list.length; i++) {
    var it = list[i];
    var ok = false, b64 = '';
    for (var t = 0; t < 3 && !ok; t++) {
      try {
        var res = await fetch(it.url);
        if (!res.ok) throw new Error(res.status);
        var bl = await res.blob();
        b64 = await new Promise(function (resolve) {
          var fr = new FileReader();
          fr.onload = function () { resolve(fr.result); };
          fr.readAsDataURL(bl);
        });
        ok = true;
      } catch (e) {
        await sleep(300);
      }
    }
    out.push({ name: it.name, data: b64 });
    if ((i + 1) % 100 === 0) console.log('  ' + (i + 1) + '/' + list.length);
    await sleep(60);
  }

  var failed = out.filter(function (x) { return !x.data; }).length;
  console.log('  下载完成，失败 ' + failed + ' 张');

  /* ③ 导出 JSON */
  var blob = new Blob([JSON.stringify(out)], { type: 'application/json' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'gmsh_avatars.json';
  document.body.appendChild(a);
  a.click();
  a.remove();

  console.log('✅ 已下载 gmsh_avatars.json，共 ' + out.length + ' 张（失败 ' + failed + '），请放进 tools/ 目录');
})();
