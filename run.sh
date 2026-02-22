#!/bin/bash
# ProEdit AI - Script تشغيل الخادم

echo "🚀 ProEdit AI - محرر الصور والفيديوهات"
echo "=========================================="
echo ""

# التحقق من Python
if ! command -v python &> /dev/null; then
    echo "❌ Python غير مثبت"
    echo "💾 الرجاء تثبيت Python 3.8 أو أحدث"
    exit 1
fi

echo "✅ Python موجود"
python --version

echo ""
echo "📦 تثبيت المكتبات..."
pip install -r backend/requirements.txt

echo ""
echo "🚀 تشغيل الخادم..."
echo "📍 http://localhost:8000"
echo "📖 Documentation: http://localhost:8000/docs"
echo ""
echo "اضغط Ctrl+C لإيقاف الخادم"
echo ""

python backend/main.py
