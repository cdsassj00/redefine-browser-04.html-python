# 폐쇄망용 Pyodide 배포본 자리

인터넷 되는 PC에서 [Pyodide Releases](https://github.com/pyodide/pyodide/releases)의
`pyodide-0.26.4.tar.bz2` (full)를 받아 압축 해제 후, 전체 파일을 이 폴더 아래
`pyodide/` 에 넣으세요. 그러면 index.html이 CDN 대신 여기서 엔진을 읽습니다 — 인터넷 0%.

```
libs/pyodide/pyodide.js
libs/pyodide/pyodide.asm.wasm
libs/pyodide/…(휠 파일들)
```
