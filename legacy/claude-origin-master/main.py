from fastapi import FastAPI, Request, Depends, Query, HTTPException
from fastapi.templating import Jinja2Templates
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse
from sqlalchemy.orm import Session

from database import init_db, get_db, Product
from crawler.naver import search_products, get_category_icon

app = FastAPI(title="BabyCompare")
templates = Jinja2Templates(directory="templates")
templates.env.globals["get_category_icon"] = get_category_icon
app.mount("/static", StaticFiles(directory="static"), name="static")


@app.on_event("startup")
async def startup():
    init_db()


@app.get("/", response_class=HTMLResponse)
async def index(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})


@app.get("/search", response_class=HTMLResponse)
async def search(
    request: Request,
    q: str = Query(""),
    sort: str = Query("sim"),
    db: Session = Depends(get_db),
):
    products = []
    if q:
        items = search_products(q, sort=sort)
        for item in items:
            existing = db.query(Product).filter(Product.naver_id == item["naver_id"]).first()
            if existing:
                products.append(existing)
            else:
                product = Product(**item)
                db.add(product)
                db.commit()
                db.refresh(product)
                products.append(product)

    return templates.TemplateResponse("results.html", {
        "request": request,
        "products": products,
        "query": q,
        "sort": sort,
    })


@app.get("/product/{product_id}", response_class=HTMLResponse)
async def product_detail(
    request: Request,
    product_id: int,
    db: Session = Depends(get_db),
):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="상품을 찾을 수 없습니다")
    return templates.TemplateResponse("product.html", {"request": request, "product": product})


@app.get("/compare", response_class=HTMLResponse)
async def compare(
    request: Request,
    ids: str = Query(""),
    db: Session = Depends(get_db),
):
    product_ids = [int(i) for i in ids.split(",") if i.strip().isdigit()][:4]
    products = db.query(Product).filter(Product.id.in_(product_ids)).all()
    min_price = min((p.price for p in products), default=0) if len(products) > 1 else -1
    return templates.TemplateResponse("compare.html", {
        "request": request,
        "products": products,
        "min_price": min_price,
    })
