# shared-react-mysql

React + Express + MySQL 협업용 기본 템플릿입니다.

## 구조

- `frontend`: React (Vite)
- `backend`: Node.js + Express + mysql2
- `docker-compose.yml`: MySQL 컨테이너

## 1) 실행 전 준비

- Node.js 20+
- Docker Desktop (또는 Docker Engine)

## 2) 환경변수 설정

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

## 3) DB 실행

```bash
npm run db:up
```

## 4) 앱 실행 (터미널 2개)

### 터미널 A
```bash
npm run backend:dev
```

### 터미널 B
```bash
npm run frontend:dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4000`
- Health check: `http://localhost:4000/api/health`

## 5) 친구와 공유 (GitHub)

```bash
git init
git add .
git commit -m "init: react + express + mysql template"
git branch -M main
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main
```

친구는 아래로 시작하면 됩니다:

```bash
git clone <YOUR_GITHUB_REPO_URL>
cd shared-react-mysql
npm install --prefix frontend
npm install --prefix backend
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
npm run db:up
npm run backend:dev
npm run frontend:dev
```

## Legacy Claude 작업물 활용

기존 Claude 기반 구현(Flask/Jinja)은 아래에 스냅샷으로 보관되어 있습니다.

- `legacy/claude-origin-master/`

이 디렉토리는 참고용 자산입니다. 현재 메인 개발 흐름은 `frontend(React)` + `backend(Express)` 기준으로 진행하세요.
