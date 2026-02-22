# 🌐 ngrok - أسهل طريقة للنشر العالمي

## ما هو ngrok؟

برنامج صغير يجعل `localhost` في حاسوبك:
- متاح على الإنترنت
- يمكن مشاركة الرابط مع أي شخص
- يعمل مباشرة بدون أي تعقيدات

---

## 📥 التحميل (30 ثانية)

### Windows:

1. اذهب إلى:
```
https://ngrok.com/download
```

2. اختر Windows

3. ستحصل على ملف: `ngrok-v3-stable-windows-amd64.zip`

4. استخرج الملف بالضغط على Extract

5. انسخ `ngrok.exe` إلى مجلد ProEdit:
```
c:\Users\Hamza\Desktop\wep\
```

---

## 🚀 الاستخدام (خطتين فقط)

### الخطوة 1: شغّل السيرفر

افتح Terminal 1 واكتب:
```bash
python backend/main.py
```

انتظر لتشوف:
```
✅ الخادم جاري التشغيل...
📍 الواجهة: http://localhost:8000
```

### الخطوة 2: شغّل ngrok

افتح Terminal 2 جديد واكتب:
```bash
ngrok http 8000
```

---

## ✨ النتيجة

ستشوف شاشة مثل هذه:

```
ngrok by @inconshreveable                                    (Ctrl+C to quit)

Session Status      online
Session Expires     1 hour, 59 minutes
Update Status       update available (version 3.5.0, Ctrl-U to update)
Version             3.4.0
Region              eu
Latency             9ms
Web Interface       http://127.0.0.1:4040

Forwarding          https://abc123def45.ngrok.io -> http://localhost:8000

Connections         ttl     opn     rt1     rt5     p50     p90
                    0       0       0.00    0.00    0.00    0.00
```

---

## 🔗 الرابط العالمي

من الشاشة أعلاه، الرابط العالمي هو:

```
https://abc123def45.ngrok.io/frontend/
```

شارك هذا الرابط مع أي شخص! ✅

---

## 📱 الاستخدام

### على حاسوبك:
```
https://abc123def45.ngrok.io/frontend/
```

### على هاتفك من الواي فاي:
```
نفس الرابط: https://abc123def45.ngrok.io/frontend/
```

### شارك مع صديقك:
```
أرسل: https://abc123def45.ngrok.io/frontend/
```

---

## ⚠️ ملاحظات مهمة

### ✅ الرابط المجاني:
- يتغيّر **كل مرة** تشغّل ngrok
- يعني كل مرة تشوف رابط جديد
- لكن يكفي للاختبار والتطوير

### ❌ المشكلة:
كل مرة تشغّل، رابط جديد:
```
المرة الأولى: https://abc123...ngrok.io
المرة الثانية: https://xyz789...ngrok.io
```

### ✅ الحل:
إذا بدّك رابط ثابت، استخدم Replit أو Render (انظر DEPLOY_GLOBAL.md)

---

## 🎯 الخطوات الكاملة (مرة واحدة فقط)

1. **تحميل ngrok** (دخل الموقع، حمّل، استخرج)
2. **نسخ ngrok.exe** إلى مجلد ProEdit
3. **شغّل Terminal 1**: `python backend/main.py`
4. **شغّل Terminal 2**: `ngrok http 8000`
5. **انسخ الرابط** من شاشة ngrok
6. **استخدم الرابط** في المتصفح

---

## 🔥 مثال عملي

```
Terminal 1:
>>> python backend/main.py
✅ الخادم جاري التشغيل...

Terminal 2:
>>> ngrok http 8000
Forwarding  https://abc123.ngrok.io -> http://localhost:8000

متصفح:
https://abc123.ngrok.io/frontend/

النتيجة: ✅ الموقع يعمل عالمياً!
```

---

## 🚫 إذا لم ينجح

### المشكلة: "ngrok: command not found"

**الحل:**
```bash
# الطريقة 1: استخدم المسار الكامل
c:\Users\Hamza\Desktop\wep\ngrok.exe http 8000

# الطريقة 2: انسخ ngrok.exe في Terminal نفسه
cd c:\Users\Hamza\Desktop\wep
ngrok http 8000
```

### المشكلة: "Port 8000 already in use"

**الحل:**
```bash
ngrok http 8001
# أو استخدم port مختلف
```

### المشكلة: "Connection refused"

**الحل:**
تأكد السيرفر يعمل في Terminal الأول:
```bash
python backend/main.py
```

---

## 📊 الفرق بين:

| الحل | الرابط | المجاني | الثبات |
|------|-------|--------|--------|
| **ngrok** | مؤقت | ✅ | يتغيّر |
| **Replit** | دائم | ✅ | ثابت |
| **Render** | دائم | ✅ | ثابت |

---

## 🎉 الآن موقعك عالمي!

```
✅ متاح عالمياً
✅ رابط يمكن مشاركته
✅ يعمل من أي مكان
✅ لا حاجة لإعدادات معقدة
```

---

**شغّل الآن وشارك الرابط! 🚀**
