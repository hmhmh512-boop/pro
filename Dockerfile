# استخدم صورة Python الرسمية
FROM python:3.11-slim

# عيّن متغير البيئة لمنع تخزين مؤقت لـ Python
ENV PYTHONUNBUFFERED=1

# عيّن مجلد العمل
WORKDIR /app

# انسخ ملف المتطلبات أولاً
COPY backend/requirements.txt .

# ثبّت المتطلبات
RUN pip install --no-cache-dir -r requirements.txt

# انسخ باقي الملفات
COPY . .

# اكشف عن المنفذ
EXPOSE 8000

# أمر التشغيل
CMD ["python", "backend/main.py"]
