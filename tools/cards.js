// 카드뉴스 렌더러 — cards.html의 .card들을 1080x1080 PNG로 촬영해 ../social/에 저장
// 사전 준비: ./fonts/get-fonts.sh 실행 (폰트 다운로드)
const { chromium } = require('playwright');
const { createServer } = require('http');
const { readFileSync, existsSync } = require('fs');
const path = require('path');

const ROOT = __dirname;
const srv = createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!existsSync(p)) { res.writeHead(404); return res.end(); }
  res.end(readFileSync(p));
}).listen(8123);

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 1200 } });
  await page.goto('http://localhost:8123/cards.html');
  await page.evaluate(() => document.fonts.ready);
  const check = await page.evaluate(() => ({
    gmarket: document.fonts.check('700 58px GmarketSans', '파'),
    pretendard: document.fonts.check('400 30px Pretendard', '파'),
    d2: document.fonts.check('22px D2Coding', '파'),
  }));
  console.log('폰트 로드 확인:', JSON.stringify(check));
  await page.waitForTimeout(300);
  const cards = await page.$$('.card');
  for (let i = 0; i < cards.length; i++) {
    const out = path.resolve(ROOT, '../social/insta-card-0' + (i + 1) + '.png');
    await cards[i].screenshot({ path: out });
    console.log('저장:', out);
  }
  await browser.close();
  srv.close();
})();
