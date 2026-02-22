# 🐳 Docker - تشغيل ProEdit AI Pro في Container

## الفوائد:

✅ بيئة مضمونة (نفس الإعدادات في كل مكان)
✅ بدون تثبيت Python محلياً
✅ سهولة النشر على السحابة
✅ عزل كامل (لا يؤثر على النظام)

---

## المتطلبات:

```
Docker مثبت على النظام
https://www.docker.com/products/docker-desktop
```

---

## الخطوات:

### الطريقة 1: docker-compose (الأسهل)

**الخطوة 1: تشغيل**
```bash
docker-compose up
```

**الخطوة 2: فتح المتصفح**
```
http://localhost:8000/frontend/
```

**الخطوة 3: إيقاف**
```bash
docker-compose down
```

---

### الطريقة 2: Docker مباشرة

**الخطوة 1: بناء الصورة**
```bash
docker build -t proedit-ai-pro .
```

**الخطوة 2: تشغيل الحاوية**
```bash
docker run -p 8000:8000 proedit-ai-pro
```

**الخطوة 3: فتح المتصفح**
```
http://localhost:8000/frontend/
```

---

## الأوامر المفيدة:

```bash
# عرض جميع الصور
docker images

# عرض جميع الحاويات
docker ps -a

# حذف صورة
docker rmi proedit-ai-pro

# حذف حاوية
docker rm container-id

# عرض السجلات
docker logs container-id
```

---

## النشر على السحابة:

### Heroku:
```bash
heroku create your-app-name
git push heroku main
```

### Render.com:
```
1. اربط GitHub
2. اختر Repository
3. أكمل الخطوات
```

### DigitalOcean:
```
استخدم docker-compose.yml
```

---

## الملفات المتعلقة:

- `Dockerfile` - تعريف الحاوية
- `docker-compose.yml` - تشغيل متقدم
- `Procfile` - لـ Heroku
- `runtime.txt` - إصدار Python

---

**الآن تطبيقك في حاوية Docker! 🐳**
