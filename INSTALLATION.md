# 📦 تثبيت ProEdit AI Pro

## طرق التثبيت المختلفة

---

## الطريقة 1: محلي (للتطوير)

### المتطلبات:
- Python 3.8+
- pip أو conda
- Git (اختياري)

### الخطوات:

```bash
# 1. استنساخ المشروع (إذا كان على GitHub)
git clone https://github.com/yourusername/proedit-ai-pro.git
cd proedit-ai-pro

# 2. إنشاء بيئة افتراضية
python -m venv venv

# 3. تفعيل البيئة
# على Windows:
venv\Scripts\activate

# على Mac/Linux:
source venv/bin/activate

# 4. تثبيت المتطلبات
pip install -r backend/requirements.txt

# 5. تشغيل السيرفر
python backend/main.py

# 6. فتح المتصفح
# http://localhost:8000/frontend/
```

---

## الطريقة 2: Replit (بدون تثبيت)

### الخطوات:
1. اذهب إلى: https://replit.com
2. Create Repl
3. Import from GitHub
4. ارفع المشروع
5. اضغط Run

### النتيجة:
```
https://your-app.replit.dev/frontend/
```

---

## الطريقة 3: Docker

### المتطلبات:
- Docker مثبت

### الخطوات:

```bash
# 1. بناء الصورة
docker build -t proedit-ai-pro .

# 2. تشغيل الحاوية
docker run -p 8000:8000 proedit-ai-pro

# 3. فتح المتصفح
# http://localhost:8000/frontend/
```

---

## الطريقة 4: Docker Compose

### الخطوات:

```bash
# 1. تشغيل
docker-compose up

# 2. فتح المتصفح
# http://localhost:8000/frontend/
```

---

## الطريقة 5: Heroku

### المتطلبات:
- حساب Heroku
- Heroku CLI

### الخطوات:

```bash
# 1. تسجيل الدخول
heroku login

# 2. إنشاء تطبيق
heroku create your-app-name

# 3. نشر
git push heroku main

# 4. فتح
heroku open
```

---

## الطريقة 6: Render.com

### الخطوات:
1. اذهب إلى: https://render.com
2. Create Web Service
3. اختر GitHub repo
4. أكمل البيانات
5. Deploy

### النتيجة:
```
https://your-app.onrender.com/frontend/
```

---

## التحقق من التثبيت:

```bash
# اختبر إذا كانت المكتبات مثبتة
python -c "import cv2, fastapi, numpy; print('✅ All libraries installed')"

# تشغيل اختبارات
python test_all.py

# عرض الإصدارات
pip list
```

---

## معالجة المشاكل:

### المشكلة: "ModuleNotFoundError"

**الحل:**
```bash
pip install -r backend/requirements.txt
```

### المشكلة: "Port 8000 already in use"

**الحل:**
```bash
# استخدم port مختلف
python backend/main.py --port 8001

# أو اقتل العملية القديمة
# Windows: netstat -ano | findstr :8000
# Mac/Linux: lsof -i :8000
```

### المشكلة: "Permission denied"

**الحل:**
```bash
# أضف الصلاحيات
chmod +x backend/main.py
```

---

## التطوير:

### إذا كنت تطور:

```bash
# ثبّت أدوات التطوير
pip install -r backend/requirements.txt
pip install pytest black flake8

# شغّل اختبارات
pytest

# تنسيق الكود
black backend/

# فحص الأخطاء
flake8 backend/
```

---

## الإنتاج:

### لنشر الإنتاج:

```bash
# استخدم Gunicorn
pip install gunicorn

# شغّل بـ Gunicorn
gunicorn backend.main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker
```

---

## الدعم:

إذا واجهت مشاكل:
1. اقرأ TROUBLESHOOTING.md
2. تحقق من DOCKER_GUIDE.md
3. اقرأ تسجيل الأخطاء

---

**الآن ProEdit AI Pro مثبت! 🚀**
