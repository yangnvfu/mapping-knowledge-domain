/**
 * 古墨书 失败诗人【补抓】脚本 —— 仅抓 502/404 失败的 60 位
 * 带自动重试（最多4次，退避递增），应对临时 502/404
 * 用法：打开 http://www.gmsh.org.cn/author/李白 后 Console 粘贴运行
 * 导出 gmsh_detail_retry.json 放进 tools/
 */
(async function () {
  'use strict';
  var BASE = 'http://www.gmsh.org.cn';
  if (!/gmsh\.org\.cn/.test(location.hostname)) {
    console.error('⚠️ 必须在 http://www.gmsh.org.cn 页面运行');
    return;
  }
  var NAMES = ["卢士衡","鲍家四弦","高璩","石召","王驾","王霞卿","王邕","王纬","王正己","王梵志","王延彬","牛峤","温庭皓","沈颜","毛文锡","欧阳炯","樊晃","柳郴","柳泌","柳棠","杨汉公","杨思玄","杨夔","杜正伦","杜易简","李赤","李栖筠","李景让","李旦","李敬玄","李播","李怀远","李希仲","李宣远","李宏皋","李存朂","李叔卿","李公佐仆","拾得","惠能","怀素","怀濬","徐商","彭伉","张随","张锡","张道古","张荐","张若虚","张翚","张祎","张演","张泌","张文恭","张敬忠","张固","崔护","吴兢","薛媛","顾夤"];

  function sleep(ms){ return new Promise(function(r){setTimeout(r,ms);}); }
  function txt(el){ return el? el.textContent.replace(/\s+/g,'').trim():''; }
  function cleanLife(raw){
    if(!raw) return '';
    var s=raw, sep=s.search(/={3,}/); if(sep>=0) s=s.slice(0,sep);
    var marks=[/余尝/,/愚谓/,/沧溟/,/凤洲/,/阮亭/,/《姜斋诗话》/,/《说诗/,/《艺概》/,/《白雨斋/,/《沧浪诗话》/,/（清[·•]/,/（明[·•]/,/王夫之/,/沈德潜/,/陈廷焯/,/刘熙载/,/胡应麟/];
    var cut=s.length; marks.forEach(function(m){var i=s.search(m);if(i>=0&&i<cut)cut=i;});
    s=s.slice(0,cut).replace(/\u3000/g,'').replace(/\n{2,}/g,'\n').trim();
    return s.length>800?s.slice(0,800):s;
  }

  var rows=[], fail=[];
  console.log('补抓 ' + NAMES.length + ' 位（带重试）...');

  for (var i=0;i<NAMES.length;i++){
    var name=NAMES[i], url=BASE+'/author/'+encodeURIComponent(name), got=false;
    for (var t=0;t<4 && !got;t++){
      try{
        var res=await fetch(url,{headers:{'Accept':'text/html'}});
        if(!res.ok){ console.warn('  '+name+' 第'+(t+1)+'次 HTTP '+res.status); await sleep(800*(t+1)); continue; }
        var doc=new DOMParser().parseFromString(await res.text(),'text/html');
        var lifeRaw='';
        doc.querySelectorAll('.card').forEach(function(card){
          var hd=card.querySelector('.card-ttl');
          if(hd&&hd.textContent.indexOf('生平简介')>=0){
            var bd=card.querySelector('.card-bd');
            lifeRaw=bd?bd.innerHTML.replace(/<br\s*\/?>/gi,'\n').replace(/<[^>]+>/g,'').replace(/\n{2,}/g,'\n').trim():'';
          }
        });
        var genres=[];
        doc.querySelectorAll('.gbar-row').forEach(function(r){
          var l=r.querySelector('.gbar-lbl'),n=r.querySelector('.gbar-num');
          if(l&&n)genres.push({name:txt(l),count:parseInt(txt(n))||0});
        });
        var poems=[];
        doc.querySelectorAll('.pg').forEach(function(pg){
          var a=pg.querySelector('.pg-ttl a'),snp=pg.querySelector('.pg-snp');
          poems.push({title:a?txt(a):'',url:a?a.href:'',tags:(pg.getAttribute('data-tags')||'').split('|').filter(Boolean),snippet:snp?txt(snp):''});
        });
        var quotes=[];
        doc.querySelectorAll('.mj-blk').forEach(function(b){var v=b.textContent.replace(/[「」]/g,'').trim();if(v)quotes.push(v);});
        rows.push({name:name,life:cleanLife(lifeRaw),lifeRaw:lifeRaw,genres:genres,poems:poems,quotes:quotes});
        got=true;
        console.log('  ✓ '+name+' | 生平'+rows[rows.length-1].life.length+'字 | 体裁'+genres.length+' | 诗'+poems.length);
      }catch(e){ console.warn('  '+name+' 第'+(t+1)+'次失败: '+e.message); await sleep(800*(t+1)); }
    }
    if(!got) fail.push(name);
    await sleep(150);
  }

  var blob=new Blob([JSON.stringify(rows,null,2)],{type:'application/json'});
  var a=document.createElement('a'); a.href=URL.createObjectURL(blob);
  a.download='gmsh_detail_retry.json'; document.body.appendChild(a); a.click(); a.remove();
  console.log('✅ 补抓完成：成功 '+rows.length+' 仍失败 '+fail.length+' → '+fail.join('、'));
  console.log('请下载 gmsh_detail_retry.json 放进 tools/');
})();
