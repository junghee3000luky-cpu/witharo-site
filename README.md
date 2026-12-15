# 하형배관 (하수구 뚫는 용감한 형제들) — witharo.net

안산 상록구·단원구, 시흥 전역 24시간 하수구·싱크대·변기·욕실 배수구 막힘 해결.
정적 사이트(HTML/CSS/JS)를 GitHub Pages로 배포하며, 커스텀 도메인은 `witharo.net`입니다.

- 배포 주소: https://witharo.net/ (www.witharo.net 포함)
- Pages 루트: `main` 브랜치 `/` (root)
- `CNAME`: witharo.net

## 페이지
- `index.html` — 메인
- `bucheon.html` — 부천
- `incheon.html` — 인천
- `anyang.html` — 안양
- `404.html` — 없는 주소 안내 (예전 Wix 경로 `/services-8` 등)

## 검색·AI 최적화
- `robots.txt` — 모든 검색·AI 크롤러 허용, 사이트맵 명시
- `sitemap.xml` — 메인 + 지역 사례 3개 (lastmod 2026-12-16)
- `llms.txt` — AI 검색·답변 엔진용 공식 요약 (사업자 정보·요금·지역·FAQ)
- `index.html` JSON-LD — `Plumber`(사업자·요금·영업시간) + `FAQPage`(본문 FAQ 6문항) + `WebSite`
