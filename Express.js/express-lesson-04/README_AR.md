# Express Lesson 4 — Routing & Route Parameters

## التشغيل
```bash
npm install
npm run dev
```
السيرفر: http://localhost:3000

## هيكل المشروع
- `src/server.js`: تشغيل السيرفر.
- `src/app.js`: إعداد Express وربط الـ middleware والـ routes.
- `src/routes/product.routes.js`: تعريف المسارات وربطها بالـ controllers.
- `src/controllers/product.controller.js`: منطق المنتجات.
- `package.json`: المكتبات وأوامر التشغيل.
- `.gitignore`: منع رفع node_modules وملفات البيئة.

## ما هو Routing؟
هو ربط HTTP Method وURL بالوظيفة المناسبة. مثل:
```js
app.get("/health", (req, res) => res.json({ status: "OK" }));
```

## HTTP Methods
| Method | الاستخدام |
|---|---|
| GET | جلب البيانات |
| POST | إنشاء مورد |
| PUT | استبدال المورد بالكامل عادةً |
| PATCH | تعديل جزء من المورد |
| DELETE | حذف مورد |

## Router
نربط Router في `app.js`:
```js
app.use("/api/products", productRoutes);
```
وفي Router:
```js
router.get("/", getProducts);
router.get("/:id", getProductById);
```
العنوان النهائي للثاني هو `/api/products/:id`.

## params / query / body
- `req.params`: قيم داخل المسار، مثال `/api/products/25` ثم `req.params.id`.
- `req.query`: قيم بعد `?`، مثال `/api/products?page=2&limit=10` ثم `req.query.page`.
- `req.body`: بيانات داخل جسم الطلب، مثال JSON عند POST أو PATCH.

لازم `app.use(express.json())` لقراءة JSON body.

## Endpoints
| Method | Endpoint | الوظيفة |
|---|---|---|
| GET | `/api/products` | كل المنتجات مع pagination |
| GET | `/api/products/search?name=lap` | البحث بالاسم |
| GET | `/api/products/:id` | منتج محدد |
| POST | `/api/products` | إضافة |
| PUT | `/api/products/:id` | استبدال |
| PATCH | `/api/products/:id` | تعديل جزئي |
| DELETE | `/api/products/:id` | حذف |

مهم: `/search` متسجل قبل `/:id` حتى لا يلتقطه المسار الديناميكي.

## أمثلة للاختبار (Postman أو Thunder Client)
- `GET http://localhost:3000/api/products`
- `GET http://localhost:3000/api/products?page=1&limit=2`
- `GET http://localhost:3000/api/products/search?name=lap`
- `GET http://localhost:3000/api/products/1`

POST إلى `/api/products` مع Body من نوع JSON:
```json
{"name":"Gaming PC","price":45000,"category":"Electronics"}
```

PATCH إلى `/api/products/1`:
```json
{"price":22000}
```

PUT إلى `/api/products/1`:
```json
{"name":"Updated Laptop","price":24000,"category":"Computers"}
```

## ملاحظات مهمة
- `params` و`query` غالبًا Strings؛ حوّلها وتحقق منها.
- لا تثق في `req.body`؛ تحقق من البيانات في تطبيق حقيقي.
- بيانات هذا التدريب داخل Array مؤقتة وتختفي عند إعادة تشغيل السيرفر.
- Status codes شائعة: 200 نجاح، 201 إنشاء، 400 طلب غير صحيح، 404 غير موجود.

## أسئلة المناقشة
1. What is Routing?
2. الفرق بين GET وPOST؟
3. الفرق بين PUT وPATCH؟
4. ما وظيفة `express.Router()`؟
5. الفرق بين `req.params` و`req.query` و`req.body`؟
6. لماذا نستخدم `express.json()`؟
7. لماذا نضع `/search` قبل `/:id`؟

## الواجب
1. أضف route لعرض المنتجات حسب التصنيف.
2. أضف ترتيبًا حسب السعر باستخدام query اسمه `sort`.
3. امنع السعر الأقل من صفر.
4. جرّب ID غير موجود.
5. اكتب Route جديدًا واربطه بالـ Controller.

## رفعه على GitHub
```bash
git init
git add .
git commit -m "Complete Express lesson 4 routing"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```
استبدل `YOUR_REPOSITORY_URL` برابط المستودع. لا ترفع `node_modules`.
