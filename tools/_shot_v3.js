const puppeteer = require('puppeteer-core')
const sleep = ms => new Promise(r=>setTimeout(r,ms))
;(async () => {
  const b = await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:'new',args:['--no-sandbox','--window-size=1500,1400']})
  const p = await b.newPage(); await p.setViewport({width:1500,height:1250})
  await p.goto('http://localhost:5173/', {waitUntil:'networkidle2', timeout:60000})
  await sleep(1400)
  await p.evaluate(()=>{ const x=[...document.querySelectorAll('.child-btn')].find(e=>e.textContent.trim()==='诗词鉴赏'); x&&x.click() })
  await sleep(2200)
  // 开拼音
  await p.evaluate(()=>{ const b=document.querySelector('.pinyin-toggle'); b&&b.click() })
  await sleep(3500)
  // 展开第一篇赏析
  await p.evaluate(()=>{ const t=document.querySelector('.poem-card .toggle-btn'); t&&t.click() })
  await sleep(1600)
  await p.screenshot({path:'tools/_shot_v3.png'})
  const info = await p.evaluate(()=>{
    const c=document.querySelector('.poem-card')
    return {align:getComputedStyle(c.querySelector('.poem-content')).textAlign,
            ruby:c.querySelectorAll('ruby').length,
            app:c.querySelector('.appreciation')?Math.round(c.querySelector('.appreciation').getBoundingClientRect().width):0}
  })
  console.log(JSON.stringify(info))
  await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
