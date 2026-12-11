/**
 * 古墨书详情页 URL 探测脚本
 * 用法：在当前古墨书页面 Console 粘贴运行，把输出贴回给我
 */
(async function () {
  'use strict';
  console.log('当前域名:', location.origin);

  // 1. 列出当前页面所有作者详情相关链接
  var links = new Set();
  document.querySelectorAll('a[href]').forEach(function (a) {
    var h = a.getAttribute('href') || '';
    if (/author|poet|诗人|作者/i.test(h)) links.add(h);
  });
  console.log('=== 当前页面作者相关链接(前10) ===');
  Array.from(links).slice(0, 10).forEach(function (h) { console.log('  ' + h); });

  // 2. 探测候选 URL
  var name = '李白';
  var enc = encodeURIComponent(name);
  var candidates = [
    location.origin + '/author/' + enc,
    location.origin + '/author/' + enc + '.html',
    location.origin + '/author/' + name,
    location.origin + '/authors/' + enc,
    location.origin + '/poet/' + enc,
    'http://www.gmsh.org.cn/author/' + enc,
    'https://www.gmsh.org.cn/author/' + enc,
    'https://www.guoxuehuicui.com/author/' + enc + '.html'
  ];

  console.log('=== 候选 URL 探测 ===');
  for (var i = 0; i < candidates.length; i++) {
    var u = candidates[i];
    try {
      var r = await fetch(u, { method: 'GET' });
      var t = await r.text();
      var hasDetail = /生平简介|体裁分布|gbar-row|mj-blk/.test(t);
      console.log('  ' + r.status + ' | ' + t.length + 'B | 含详情结构:' + hasDetail + ' | ' + u);
    } catch (e) {
      console.log('  ERR | ' + e.name + ' | ' + u);
    }
  }
  console.log('=== 探测完成 ===');
})();
