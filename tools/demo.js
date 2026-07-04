// Playwright의 두 얼굴 시연: ① 웹 자동 조작 ② HTML→PDF 렌더링 엔진
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

  // 1) 파일 열기 — 사람이 더블클릭하는 것과 동일
  await page.goto('file://' + require('path').resolve(__dirname, '../index.html') + '');
  console.log('[1] 페이지 열림:', await page.title());

  // 2) Pyodide 부팅 완료까지 대기 (CDN에서 엔진 다운로드 → 상태 필 변화 감시)
  await page.waitForSelector('#dot.ready', { timeout: 180000 });
  console.log('[2] 부팅 감지:', await page.textContent('#statustext'));

  // 3) 자동 조작: 콘솔에 코드 입력 → 실행 버튼 클릭 → 결과 읽기
  await page.fill('#code', 'print("Playwright가 대신 타이핑했습니다")\nsum(range(1, 101))');
  await page.click('#run');
  await page.waitForFunction(() => document.querySelector('#conout').textContent.includes('5050'));
  console.log('[3] 실행 결과에서 5050 확인 — 사람 손 없이 입력·클릭·검증 완료');

  // 4) 증거 스크린샷
  await page.screenshot({ path: '/mnt/user-data/outputs/playwright-proof.png', fullPage: false });
  console.log('[4] 스크린샷 저장');

  // 5) 두 번째 얼굴: 같은 Chromium으로 인쇄 품질 PDF 출력
  await page.pdf({ path: '/mnt/user-data/outputs/pyodide-lab.pdf', format: 'A4', printBackground: true });
  console.log('[5] PDF 렌더링 저장 — 책 조판 파이프라인과 같은 경로');

  await browser.close();
})();
