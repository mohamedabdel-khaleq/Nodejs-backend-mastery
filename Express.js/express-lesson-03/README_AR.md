# Express.js — الدرس الثالث: تجهيز المشروع وتنظيم الملفات

## هدف الدرس
في نهاية الدرس هتقدر:
1. تنشئ مشروع Express من الصفر.
2. تفهم وظيفة `package.json` والـ scripts.
3. تفصل تشغيل السيرفر عن إعداد التطبيق.
4. تفصل Routes عن Controllers.
5. تستخدم Middleware لقراءة JSON والتعامل مع المسارات غير الموجودة.
6. تشغّل المشروع وتختبره محليًا.

> الدرس ده عن تأسيس مشروع منظم. هنضيف قواعد البيانات والتحقق من البيانات وتسجيل الدخول ومعالجة الأخطاء المتقدمة في دروس لاحقة.

---

## 1) المتطلبات
- Node.js مثبت.
- npm (بييجي مع Node.js).
- محرر مثل VS Code.
- Terminal داخل مجلد المشروع.

تأكد من التثبيت:

```bash
node -v
npm -v
```

## 2) إنشاء المشروع

```bash
mkdir express-lesson-03
cd express-lesson-03
npm init -y
npm install express
npm install -D nodemon
```

بعدها أنشئ الملفات بنفس شكل الشجرة الموجودة بالأسفل، أو استخدم الملفات الجاهزة في هذا المشروع.

## 3) شكل المشروع

```text
express-lesson-03/
├── src/
│   ├── app.js
│   ├── server.js
│   ├── routes/
│   │   └── user.routes.js
│   ├── controllers/
│   │   └── user.controller.js
│   └── middleware/
│       └── notFound.middleware.js
├── .env.example
├── .gitignore
├── package.json
└── README_AR.md
```

### وظيفة كل ملف ومجلد

| الملف/المجلد | مسؤوليته |
|---|---|
| `src/server.js` | نقطة تشغيل المشروع: يقرأ PORT ويشغّل `app.listen`. |
| `src/app.js` | ينشئ Express app ويضبط الـ middleware والـ routes. |
| `routes/` | يحدد عناوين الـ API والـ HTTP methods التي تستقبل الطلبات. |
| `controllers/` | يحتوي منطق التعامل مع الطلب والرد، بدل حشره داخل ملف routes. |
| `middleware/` | وظائف تمر على الطلب أثناء رحلته، مثل فحص الطلب أو التعامل مع 404. |
| `.env.example` | نموذج لأسماء متغيرات البيئة المطلوبة. |
| `.gitignore` | يمنع رفع `node_modules` وملفات الأسرار إلى GitHub. |
| `package.json` | بيانات المشروع واعتمادياته وأوامر التشغيل. |

## 4) فهم رحلة الطلب (Request Flow)

لما تبعت طلب `GET /api/users`:

1. الطلب يدخل إلى `server.js` لأن الملف شغّل التطبيق على المنفذ.
2. `app.js` يستقبل الطلب ويمرره خلال الـ middleware المسجل.
3. `express.json()` يجهز قراءة JSON في الطلبات التي تحتوي JSON body.
4. `app.use("/api/users", userRoutes)` يوجه الطلب إلى ملف المسارات.
5. `user.routes.js` يطابق `GET /` مع `getUsers`.
6. `user.controller.js` ينفذ الوظيفة ويرجع JSON.
7. لو مفيش مسار مطابق، يشتغل `notFound.middleware.js`.

مهم: ترتيب الـ middleware والـ routes مهم؛ Express ينفذها بالترتيب الذي تسجلها به.

## 5) شرح الملفات

### `src/server.js`
ده الملف المسؤول عن تشغيل السيرفر فقط. فصل التشغيل عن إعداد التطبيق بيسهّل الاختبار وإعادة استخدام التطبيق لاحقًا.

### `src/app.js`
هنا بننشئ `express()`، ونضيف middleware، ونربط routes. `express.json()` middleware مدمج في Express، ووظيفته تحليل JSON body ووضع النتيجة في `req.body`.

### `src/routes/user.routes.js`
بنستخدم `express.Router()` لإنشاء مجموعة routes مستقلة. المسار `/` هنا معناه المسار المكمل للبادئة `/api/users` المسجلة في `app.js`.

### `src/controllers/user.controller.js`
الـ controller يستقبل `req` و`res`، وينفذ منطق الـ endpoint. البيانات هنا مؤقتة داخل الذاكرة للتدريب فقط؛ هتختفي عند إعادة تشغيل السيرفر. لاحقًا هنستبدلها بقاعدة بيانات.

### `src/middleware/notFound.middleware.js`
Middleware أخير يرد بـ 404 لو الطلب لم يطابق أي route مسجل قبله.

---

## 6) تشغيل المشروع

أول مرة:

```bash
npm install
```

تشغيل مع إعادة التشغيل التلقائي أثناء التطوير:

```bash
npm run dev
```

تشغيل عادي:

```bash
npm start
```

المفروض تشوف رسالة قريبة من:

```text
Server is running on http://localhost:3000
Environment: development
```

## 7) اختبر الـ API

افتح المتصفح أو Postman أو Thunder Client:

- `GET http://localhost:3000/` — رسالة ترحيب.
- `GET http://localhost:3000/api/users` — كل المستخدمين.
- `GET http://localhost:3000/api/users/1` — مستخدم بالـ ID.
- `POST http://localhost:3000/api/users` — إضافة مستخدم.

مثال Body لطلب POST، واختار `Body -> raw -> JSON`:

```json
{
  "name": "Mohamed",
  "email": "mohamed@example.com"
}
```

لو بتستخدم curl:

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Mohamed\",\"email\":\"mohamed@example.com\"}"
```

## 8) أسئلة لازم تعرف تجاوبها

1. إيه الفرق بين `app.js` و`server.js`؟
2. ليه بنستخدم `express.Router()`؟
3. إيه الفرق بين Route وController؟
4. وظيفة `express.json()` إيه؟
5. ليه ترتيب الـ middleware مهم؟
6. ليه مش بنرفع `node_modules` على GitHub؟
7. هل البيانات الموجودة في `users` محفوظة بعد إغلاق السيرفر؟ وليه؟

## 9) تدريب بإيدك

1. أضف endpoint اسمه `GET /api/status` يرجع `{ "status": "OK" }`.
2. أضف endpoint `DELETE /api/users/:id` واحذف المستخدم من المصفوفة المؤقتة.
3. جرّب طلبًا لمسار غير موجود ولاحظ رد 404.
4. غيّر PORT في `.env` بعد ما تنشئ ملف `.env` بنفسك، وثبّت `dotenv` ثم حمّل المتغيرات في بداية `server.js`.

### ملاحظة عن ملف البيئة
المشروع الحالي يقرأ `PORT` من بيئة التشغيل، ويستخدم 3000 كقيمة افتراضية. `.env.example` مجرد نموذج. لو هتستخدم ملف `.env` محليًا، ثبّت `dotenv` (`npm install dotenv`) وأضف `require("dotenv").config()` في أول `server.js`. لا ترفع `.env` إلى GitHub.

---

## 10) رفع المشروع على GitHub

من داخل مجلد المشروع:

```bash
git init
git add .
git commit -m "Add Express lesson 3 project structure"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

استبدل `YOUR_REPOSITORY_URL` برابط المستودع الذي أنشأته على GitHub.

**مهم:** لا ترفع `node_modules`. ملف `.gitignore` يمنعه تلقائيًا.

## خلاصة الدرس
- `server.js` يشغّل السيرفر.
- `app.js` يجهز Express app.
- `routes` تحدد endpoints.
- `controllers` تنفذ منطق endpoints.
- `middleware` ينفذ خطوات مشتركة أثناء مرور الطلب.
- `express.json()` يقرأ JSON body.
- `npm run dev` يشغّل nodemon للتطوير.
