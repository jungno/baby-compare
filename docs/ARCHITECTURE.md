# Baby Compare 구조 (dev 기준)

## Frontend (React)
- `src/pages`: 라우트 페이지
  - `HomePage.jsx`
  - `ComparePage.jsx`
  - `ResultsPage.jsx`
  - `ProductPage.jsx`
- `src/components`: 공통 UI
  - `ScoreCard.jsx`, `ComparisonTable.jsx`, `SearchForm.jsx`
- `src/features`: 도메인 단위(비교/상품)
- `src/api`: 백엔드 API 호출 함수

## Backend (Express)
- `src/routes`: API 라우트 정의
- `src/controllers`: req/res 핸들링
- `src/services`: 비즈니스 로직(비교 점수 계산)
- `src/repositories`: DB 쿼리
- `src/sql`: 스키마/시드 SQL

## Legacy 자산
- `legacy/claude-origin-master/`
- 참고용 스냅샷(직접 실행/배포 대상 아님)
