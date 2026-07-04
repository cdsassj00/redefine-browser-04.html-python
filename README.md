# 브라우저의 재발견 04 — HTML로 파이썬을 한다

> 파이썬을 설치하지 않고, 파이썬을 돌린다.
> 크롬에서. **HTML 파일 하나로.** 인터넷을 꺼도.

**[▶ 바로 써보기](https://cdsassj00.github.io/redefine-browser-04.html-python/)** — 링크를 여는 순간 파이썬 3.12가 당신의 브라우저 안에서 부팅됩니다.

---

## 이것은 무엇인가

HTML 파일 한 장에 담긴 **파이썬 워크벤치 14종**입니다.

파이썬 콘솔(REPL) · NumPy·pandas 분석 · Matplotlib 차트 · CSV 자동분석(한글 인코딩 자동감지) · 패키지 설치 · JS↔Python 상호운용 · 가상 파일시스템 · 엑셀 생성/읽기(openpyxl) · 통계 검정(t-test) · 머신러닝(scikit-learn) · 수식 계산(SymPy) · 이미지 처리(Pillow) · HTML·XML 파싱(BeautifulSoup) · **HWPX 해부와 재조립**

서버 없음. 설치 없음. 승인 없음. 파일은 어디에도 업로드되지 않습니다.

## 왜 만들었는가 — 진입장벽의 본질

같은 일을 "제대로" 하려면 이런 걸 하라고들 합니다.

```
파이썬 설치 → pip install → 가상환경 → 관리자 승인 요청 → 보안 검토 대기
```

그런데 브라우저는 이미 갖고 있습니다.

| 언어 | 실행 환경 | 망분리 대응 |
|---|---|---|
| **JavaScript (브라우저)** | **이미 있음** | **최강** |
| Python | 설치 필요 | USB 가능 |
| Go/Rust | 컴파일 환경 필요 | 복잡 |

진입장벽의 본질은 문법이 아니라 **실행 환경이 이미 있느냐**입니다. 그리고 Pyodide는 그 브라우저 안에 파이썬을 통째로 들여놓았습니다 — 번역(transpile)이 아니라 **이식(port)**입니다. CPython 인터프리터 자체가 WebAssembly로 컴파일되어, 당신 PC의 파이썬과 동일한 진짜 파이썬이 크롬 안에서 돕니다.

## 폐쇄망에서 쓰기 (인터넷 0%)

이 파일은 `./libs/pyodide/` 폴더를 먼저 찾고, 없을 때만 CDN으로 갑니다.

1. 인터넷 PC에서 [Pyodide 배포본](https://github.com/pyodide/pyodide/releases) full 버전을 다운로드
2. 압축 해제 후 전체를 이 HTML 옆 `libs/pyodide/` 폴더에 복사 → USB 반입
3. VS Code **Live Server**로 열기 (더블클릭 `file://`은 브라우저 보안상 .wasm을 못 읽습니다)

numpy · pandas · matplotlib · scipy · scikit-learn · openpyxl 등 대표 패키지가 전부 배포본에 휠(.whl)로 들어 있어 오프라인 로드됩니다. 데이터는 기기 밖으로 한 발짝도 나가지 않습니다.

## 하이라이트 — 한글파일(HWPX)의 정체는 ZIP + XML

그래서 한글 프로그램 없이 공문을 **열고, 읽고, 이름·날짜만 바꿔 다시 조립**합니다. 14번 탭에서:

```
zipfile(내장) → <hp:t> 치환 → mimetype 무압축 유지 → 원본 순서 그대로 재압축
```

라이브러리 0개, 파이썬 표준 내장만으로. 원본 구조를 안 건드리므로 한글에서 100% 열립니다.

## social/ 과 tools/ 에 대하여

`social/`의 카드뉴스 6장과 시연 영상은 사람이 만들지 않았습니다. `tools/`의 Playwright 스크립트가 이 HTML을 **직접 조작하며 녹화하고, 카드 HTML을 렌더링해 스크린샷으로 뽑은 것**입니다. 브라우저로 만든 도구를, 브라우저 자동화가 홍보물로 만드는 순환 — 이 레포의 제작 과정 자체가 시리즈의 주장입니다.

## 브라우저의 재발견 시리즈

| # | 레포 | 한 줄 |
|---|---|---|
| 01 | [redefine-browser-01](https://github.com/cdsassj00/redefine-browser-01) | 브라우저가 곧 영상 편집기다 |
| 02 | [redefine-browser-02](https://github.com/cdsassj00/redefine-browser-02) | 크롬에 상주하는 나만의 분석 도구 |
| 03 | [redefine-browser-03-excelhtml](https://github.com/cdsassj00/redefine-browser-03-excelhtml) | 스프레드시트도 HTML 한 장이다 |
| 04 | **redefine-browser-04.html-python** (이 저장소) | 브라우저가 곧 파이썬이다 |

## 라이선스

MIT — 마음껏 쓰고, 고치고, 나누세요.

---

만든 사람: [신성진](https://github.com/cdsassj00) · CDSA 한국데이터사이언티스트협회 · [@workbyax](https://youtube.com/@workbyax)
*코드 대신 단어를 씁니다. 이름을 부르면, 만들어집니다.*
