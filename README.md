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

## 검색·AI 최적화 (2026-12-16 반영)
- `robots.txt` — 모든 검색·AI 크롤러 허용(Yeti·Googlebot·GPTBot·OAI-SearchBot·ChatGPT-User·ClaudeBot·PerplexityBot 명시), 사이트맵 명시
- `sitemap.xml` — 메인 + 지역 사례 3개 (lastmod 2026-12-16)
- `llms.txt` — AI 검색·답변 엔진용 공식 요약 (사업자 정보·요금·요금 변동 기준·작업 절차·FAQ 10문항)
- `404.html` — 없는 주소 안내 (예전 Wix 경로 `/services-8` 등)
- `index.html` — 상단 ‘빠른 답변’ 요약 블록, FAQ 10문항(질문형), `Plumber` + `FAQPage`(10문항, 본문과 문자열 100% 일치) + `WebSite` JSON-LD, 요금 변동 기준표·작업 절차 섹션
- `bucheon/incheon/anyang.html` — 상단 ‘빠른 답변’ 요약, 질문형 소제목, 지역 미니 FAQ 4문항, 작성자·수정일 표기, `Article`(author 한정희, dateModified 2026-12-16) + `BreadcrumbList` + `FAQPage` JSON-LD
- 모든 페이지 메타: `<meta name="robots" content="index,follow,max-image-preview:large">`, 404는 `noindex,follow`
