#!/bin/sh
# 카드뉴스 렌더링용 폰트 (Gmarket Sans / Pretendard / D2Coding)
cd "$(dirname "$0")"
curl -sfLO https://fastly.jsdelivr.net/gh/projectnoonnu/noonfonts_2001@1.1/GmarketSansBold.woff
curl -sfLO https://fastly.jsdelivr.net/gh/projectnoonnu/noonfonts_2001@1.1/GmarketSansMedium.woff
curl -sfL https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-Regular.woff2 -o Pretendard-Regular.woff2
curl -sfL https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/woff2/Pretendard-SemiBold.woff2 -o Pretendard-SemiBold.woff2
curl -sfLO https://fastly.jsdelivr.net/gh/projectnoonnu/noonfonts_three@1.0/D2Coding.woff
echo "폰트 5종 다운로드 완료"
