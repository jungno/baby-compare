# 오늘 작업 체크리스트

## 목표
Docker 연동 이후, 실제 개발 속도를 올릴 수 있는 최소 기능 + 검증 기반 만들기

## 1) API 안정화 확인 (30분)
- [x] `/api/health` 확인
- [x] `/api/products` 응답 구조 확인
- [x] `/api/compare` 입력 검증 확인

## 2) 백엔드 검증 자동화 추가 (45분)
- [x] `compareService` 단위 테스트 추가
- [x] `npm --prefix backend test` 실행 가능하게 스크립트 추가

## 3) 프론트 연동 점검 (30분)
- [ ] 상품 불러오기
- [ ] 2개 이상 선택 후 비교
- [ ] 오류 메시지 확인

## 4) 오늘 마감 기준
- [ ] 팀원이 `db:up -> backend:dev -> frontend:dev`로 바로 재현 가능
- [x] 테스트 통과 결과 공유
