#!/usr/bin/env python3
"""
ProEdit AI - Test Script
اختبار شامل للتطبيق
"""

import sys
import json
from pathlib import Path

print("""
╔════════════════════════════════════════════════════════════════════════════╗
║                    ProEdit AI - اختبار التطبيق                           ║
╚════════════════════════════════════════════════════════════════════════════╝
""")

# 1. التحقق من البنية
print("📂 التحقق من البنية...")
required_files = [
    'frontend/index.html',
    'frontend/style.css',
    'frontend/script.js',
    'backend/main.py',
    'backend/requirements.txt',
    'config.json',
]

all_exist = True
for file_path in required_files:
    if Path(file_path).exists():
        print(f"  ✅ {file_path}")
    else:
        print(f"  ❌ {file_path}")
        all_exist = False

if all_exist:
    print("\n✅ جميع الملفات موجودة!")
else:
    print("\n⚠️  بعض الملفات مفقودة")

# 2. التحقق من المكتبات
print("\n📦 التحقق من المكتبات المطلوبة...")
try:
    import fastapi
    print(f"  ✅ fastapi {fastapi.__version__}")
except ImportError:
    print("  ❌ fastapi غير مثبت")

try:
    import cv2
    print(f"  ✅ opencv-python {cv2.__version__}")
except ImportError:
    print("  ❌ opencv-python غير مثبت")

try:
    import numpy
    print(f"  ✅ numpy {numpy.__version__}")
except ImportError:
    print("  ❌ numpy غير مثبت")

try:
    import PIL
    print(f"  ✅ Pillow {PIL.__version__}")
except ImportError:
    print("  ❌ Pillow غير مثبت")

# 3. قراءة الإعدادات
print("\n⚙️  قراءة الإعدادات...")
try:
    with open('config.json', 'r', encoding='utf-8') as f:
        config = json.load(f)
    print(f"  ✅ {config['name']} v{config['version']}")
    print(f"  📝 {config['description']}")
    
    tool_count = 0
    for category, tools in config['tools'].items():
        tool_count += len(tools)
    print(f"  🔧 عدد الأدوات: {tool_count}")
except Exception as e:
    print(f"  ❌ خطأ في قراءة الإعدادات: {e}")

# 4. نصائح للتشغيل
print("""
╔════════════════════════════════════════════════════════════════════════════╗
║                        📌 نصائح للبدء السريع                            ║
╚════════════════════════════════════════════════════════════════════════════╝

1️⃣  ثبّت المكتبات:
    $ pip install -r backend/requirements.txt

2️⃣  شغّل الخادم:
    $ python backend/main.py
    ستجد الخادم على: http://localhost:8000

3️⃣  افتح الواجهة:
    افتح: frontend/index.html في المتصفح
    أو استخدم: http://localhost:8001

4️⃣  ابدأ بتعديل صورك!

════════════════════════════════════════════════════════════════════════════════

📖 اقرأ المزيد:
   • START_HERE.txt - ملخص سريع
   • QUICK_START.md - دليل البدء السريع
   • README.md - التوثيق الكامل

════════════════════════════════════════════════════════════════════════════════
""")

print("✨ تم الفحص! جاهز للعمل 🚀")
