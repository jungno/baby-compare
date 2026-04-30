# 공유용 프로젝트 요약

## 한 줄 소개
임신/육아 부모를 위한 아기용품 비교 서비스 프로토타입 (React + Express + MySQL)

## 현재 구현
- 상품 목록/상세/비교 API
- 가격/안전/사용성 가중치 비교
- 모바일 중심 비교 UI
- Docker 기반 DB 실행

## 다음 계획
- 실데이터 자동 수집
- 비교 결과 설명력 강화
- 개인화 기능(프리셋/히스토리)

## 실행 방법
```bash
git clone -b dev https://github.com/jungno/baby-compare.git
cd baby-compare
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
npm install --prefix backend
npm install --prefix frontend
npm run db:up
npm run backend:dev
npm run frontend:dev
```

- Frontend: http://localhost:5173
- Backend health: http://localhost:4000/api/health
