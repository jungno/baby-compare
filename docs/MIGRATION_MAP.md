# Legacy -> React/Express 이관 맵

- `templates/index.html` -> `frontend/src/pages/HomePage.jsx`
- `templates/compare.html` -> `frontend/src/pages/ComparePage.jsx`
- `templates/results.html` -> `frontend/src/pages/ResultsPage.jsx`
- `templates/product.html` -> `frontend/src/pages/ProductPage.jsx`
- `static/css/style.css` -> `frontend/src/styles/*` (기능별 분리 권장)
- `static/js/main.js` -> `frontend/src/features/*`
- `database.py` -> `backend/src/repositories/*`
- `main.py`(라우팅/핸들러) -> `backend/src/routes + controllers`
- `crawler/*` -> `backend/src/services/ingestion/*` 또는 별도 worker
