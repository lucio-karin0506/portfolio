# Seyoung Yoon · Data Scientist Portfolio

예측 모델링에서 LLM 기반 AI Agent까지 — 데이터 과학자 윤세영의 포트폴리오 웹사이트입니다.

## 구성

```
index.html                  # 메인: About · Career · Skills · Projects · Research · Contact
projects/
  market-intelligence.html          # 반도체 시장 Market Intelligence 시스템 구축
  dsai-agent.html           # 본사 AI Agent 솔루션(DSAI) 설계 및 개발
  demand-forecast.html       # 글로벌 전자기업 AI 기반 수요예측 모델 개발 및 고도화
  store-analytics-platform.html   # 식음료 프랜차이즈 상권 기반 마케팅 플래닝 플랫폼 구축
  trading-system.html       # 시퀀스 레이블러 및 금융 거래 전략 시스템 개발
  realestate-news.html      # 서울 권역별 부동산 뉴스 토픽·감성 트렌드 분석 (1저자 논문)
  apt-anomaly.html          # 서울시 아파트 매매 거래량 이상탐지 (석사 학위논문)
assets/
  css/style.css
  js/main.js                # 모바일 메뉴, 스크롤 애니메이션, 차트 렌더링(외부 라이브러리 없음)
  img/
```

빌드 도구 없이 순수 HTML/CSS/JS로 동작합니다.

## 로컬 미리보기

```bash
python -m http.server 8000
# http://localhost:8000
```

## GitHub Pages 배포

1. GitHub에서 저장소 생성 (예: `lucio-karin0506.github.io` → `https://lucio-karin0506.github.io/` 주소로 바로 열림)
2. 이 폴더에서:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial portfolio site"
   git remote add origin https://github.com/lucio-karin0506/lucio-karin0506.github.io.git
   git push -u origin main
   ```
3. 저장소 **Settings → Pages → Build and deployment**에서 Source를 `Deploy from a branch`, Branch를 `main` / `(root)`로 지정

다른 이름의 저장소(예: `portfolio`)를 쓰면 주소는 `https://lucio-karin0506.github.io/portfolio/`가 됩니다. 모든 경로가 상대 경로라 그대로 동작합니다.

## 차트 데이터 수정

각 프로젝트 페이지의 `<div class="chart">` 안 JSON(`labels`, `series`, `fmt`)을 고치면 차트가 바뀝니다.
`data-type`: `col`(세로 막대) · `hbar`(가로 막대) · `stack`(100% 누적 가로 막대)
