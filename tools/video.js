const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport: { width: 1080, height: 1350 },                       // 스레드 피드에 좋은 4:5
    recordVideo: { dir: '/home/claude/vid', size: { width: 1080, height: 1350 } },
  });
  const page = await ctx.newPage();
  await page.goto('file://' + require('path').resolve(__dirname, '../index.html') + '');

  // ── 인트로 오버레이 (부팅 다운로드 시간을 타이틀로 가림) ──
  await page.evaluate(() => {
    const d = document.createElement('div'); d.id = '__intro';
    d.style.cssText = 'position:fixed;inset:0;background:#0d1321;z-index:9999;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:22px;transition:opacity .7s';
    d.innerHTML = '<div style="font-size:58px;font-weight:800;color:#fff;font-family:sans-serif">HTML로 <span style="color:#ffd43b">파이썬</span>을 한다</div>'
      + '<div style="font-size:27px;color:#8b97b0;font-family:sans-serif">설치 0 · 서버 0 — 지금부터 사람 손 없이 AI가 시연합니다</div>'
      + '<div style="font-size:22px;color:#4b8bbe;font-family:monospace;margin-top:10px" id="__introstat">python 엔진을 브라우저로 내려받는 중…</div>';
    document.body.appendChild(d);
  });

  // ── 노란 가짜 커서: 클릭 위치가 영상에 보이게 ──
  const cursorTo = async (selector) => {
    await page.evaluate((sel) => {
      const el = document.querySelector(sel); if (!el) return;
      const r = el.getBoundingClientRect();
      let c = document.getElementById('__cur');
      if (!c) {
        c = document.createElement('div'); c.id = '__cur';
        c.style.cssText = 'position:fixed;width:26px;height:26px;border-radius:50%;background:rgba(255,212,59,.9);box-shadow:0 0 16px rgba(255,212,59,.9);z-index:99998;pointer-events:none;transition:all .55s cubic-bezier(.3,.7,.4,1);left:540px;top:1300px';
        document.body.appendChild(c);
      }
      c.style.left = (r.left + r.width / 2 - 13) + 'px';
      c.style.top  = (r.top + r.height / 2 - 13) + 'px';
    }, selector);
    await page.waitForTimeout(750);
  };
  const clickWithCursor = async (sel) => { await cursorTo(sel); await page.click(sel); };

  // ── 부팅 완료 대기 → 인트로 걷기 ──
  await page.waitForSelector('#dot.ready', { timeout: 180000 });
  await page.waitForTimeout(600);
  await page.evaluate(() => {
    const d = document.getElementById('__intro');
    d.style.opacity = '0'; setTimeout(() => d.remove(), 800);
  });
  await page.waitForTimeout(1800);                                  // 부팅 로그 감상 시간

  // 다음 장면 패키지를 배경에서 미리 데움 (대기 시간 압축)
  await page.evaluate(() => { ensure(['numpy', 'pandas', 'matplotlib']); return 1; });

  // ── 장면 1: 콘솔 타이핑 ──
  await page.fill('#code', '');
  await cursorTo('#code');
  await page.type('#code', 'print("\uc124\uce58\ud55c \uc801 \uc5c6\ub294 \ud30c\uc774\uc36c\uc785\ub2c8\ub2e4")\nsum(range(1, 101))', { delay: 55 });
  await clickWithCursor('#run');
  await page.waitForFunction(() => document.querySelector('#conout').textContent.includes('5050'));
  await page.waitForTimeout(2600);

  // ── 장면 2: pandas ──
  await clickWithCursor('nav button[data-t=pandas]');
  await page.waitForTimeout(500);
  await clickWithCursor('#pdrun');
  await page.waitForFunction(() => document.querySelector('#pdout').textContent.includes('피벗'), null, { timeout: 120000 });
  await page.waitForTimeout(3200);

  // ── 장면 3: matplotlib ──
  await clickWithCursor('nav button[data-t=plot]');
  await page.waitForTimeout(500);
  await clickWithCursor('#pltrun');
  await page.waitForSelector('#pltbox img', { timeout: 120000 });
  await page.waitForTimeout(3200);

  // ── 아웃트로 ──
  await page.evaluate(() => {
    const d = document.createElement('div');
    d.style.cssText = 'position:fixed;inset:0;background:rgba(13,19,33,.96);z-index:9999;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:20px;opacity:0;transition:opacity .8s';
    d.innerHTML = '<div style="font-size:52px;font-weight:800;color:#fff;font-family:sans-serif">전부 <span style="color:#ffd43b">HTML 파일 한 장</span>이었습니다</div>'
      + '<div style="font-size:26px;color:#8b97b0;font-family:sans-serif">폐쇄망에서도 돕니다 — 브라우저의 재발견</div>';
    document.body.appendChild(d);
    requestAnimationFrame(() => d.style.opacity = '1');
  });
  await page.waitForTimeout(3000);

  const vpath = await page.video().path();
  await ctx.close();
  await browser.close();
  console.log('녹화 완료:', vpath);
})();
