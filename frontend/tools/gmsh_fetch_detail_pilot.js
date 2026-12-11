/**
 * 古墨书(gmsh.org.cn) 作者详情数据【试点】抓取脚本
 * 目标：49 位图谱诗人 + 20 位抽样，抓完整生平 / 体裁分布 / 12首精选诗词(含标签)
 * 用法：在 gmsh.org.cn 任意页面按 F12 → Console 粘贴运行
 */
(async function () {
  'use strict';

  // 详情页必须用 http://www.gmsh.org.cn（https 连接被拒、guoxuehuicui 域名会 CORS 拦截）
  var BASE = 'http://www.gmsh.org.cn';
  if (!/gmsh\.org\.cn/.test(location.hostname)) {
    console.warn('⚠️ 请先在 http://www.gmsh.org.cn 的页面上打开控制台再运行（当前域名 ' + location.hostname + ' 跨域会被 CORS 拦截）');
  }

  // 49 位图谱诗人（按项目真实姓名）
  var PILOT = [
    '李白','杜甫','王维','白居易','刘禹锡','柳宗元','韩愈','李贺','张九龄','骆宾王',
    '杜牧','温庭筠','刘长卿','元稹','王勃','卢照邻','杨炯','陈子昂','张若虚','张继',
    '王昌龄','高适','岑参','贺知章','王之涣','孟浩然','李商隐','皮日休','陆龟蒙','罗隐',
    '韦应物','柳永','李煜','苏轼','欧阳修','范仲淹','王安石','黄庭坚','秦观','李清照',
    '陆游','辛弃疾','姜夔','周邦彦','陶渊明','谢灵运','鲍照','庾信','曹操'
  ];
  // 额外抽样 20 位：从唐代列表前几页取
  var SAMPLE_NAMES = [
    '齐己','姚合','方干','皎然','许浑','李中','周昙','刘驾','许棠','刘得仁',
    '刘商','李嘉祐','雍陶','李涉','张蠙','无可','李山甫','李建勋','周贺','李郢'
  ];

  var targets = [];
  var seen = {};
  PILOT.concat(SAMPLE_NAMES).forEach(function (n) {
    if (!seen[n]) { seen[n] = 1; targets.push(n); }
  });

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function txt(el) { return el ? el.textContent.replace(/\s+/g, '').trim() : ''; }

  var rows = [];
  console.log('开始试点抓取，共 ' + targets.length + ' 位作者详情...');

  for (var i = 0; i < targets.length; i++) {
    var name = targets[i];
    var url = BASE + '/author/' + encodeURIComponent(name);
    try {
      var res = await fetch(url, { headers: { 'Accept': 'text/html' } });
      if (!res.ok) { console.warn('  ' + name + ' HTTP ' + res.status); continue; }
      var doc = new DOMParser().parseFromString(await res.text(), 'text/html');

      // 生平：找"生平简介"卡片的 card-bd
      var life = '';
      doc.querySelectorAll('.card').forEach(function (card) {
        var hd = card.querySelector('.card-ttl');
        if (hd && hd.textContent.indexOf('生平简介') >= 0) {
          var bd = card.querySelector('.card-bd');
          life = bd ? bd.innerHTML.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/\n{2,}/g,'\n').trim() : '';
        }
      });

      // 体裁分布
      var genres = [];
      doc.querySelectorAll('.gbar-row').forEach(function (r) {
        var lbl = r.querySelector('.gbar-lbl');
        var num = r.querySelector('.gbar-num');
        if (lbl && num) genres.push({ name: txt(lbl), count: parseInt(txt(num)) || 0 });
      });

      // 12 首精选诗词（标题+标签+首句）
      var poems = [];
      doc.querySelectorAll('.pg').forEach(function (pg) {
        var a = pg.querySelector('.pg-ttl a');
        var snp = pg.querySelector('.pg-snp');
        poems.push({
          title: a ? txt(a) : '',
          url: a ? a.href : '',
          tags: (pg.getAttribute('data-tags') || '').split('|').filter(Boolean),
          snippet: snp ? txt(snp) : ''
        });
      });

      // 名句精选
      var quotes = [];
      doc.querySelectorAll('.mj-blk').forEach(function (b) {
        var t = b.textContent.replace(/[「」]/g,'').trim();
        if (t) quotes.push(t);
      });

      rows.push({ name: name, life: life, genres: genres, poems: poems, quotes: quotes });
      console.log('  ✓ ' + name + ' | 生平' + life.length + '字 | 体裁' + genres.length + ' | 诗' + poems.length + ' | 名句' + quotes.length);
    } catch (e) {
      console.warn('  ' + name + ' 失败:', e.message);
    }
    await sleep(150);
  }

  var blob = new Blob([JSON.stringify(rows, null, 2)], { type: 'application/json' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'gmsh_detail_pilot.json';
  document.body.appendChild(a); a.click(); a.remove();

  console.log('✅ 完成！共 ' + rows.length + ' 位，已下载 gmsh_detail_pilot.json，请放进 tools/ 目录');
})();
