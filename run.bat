@echo off
REM ProEdit AI - Windows Batch Script

echo.
echo ========================================
echo ProEdit AI - محرر الصور والفيديوهات
echo ========================================
echo.

REM Check Python
python --version >nul 2>&1
if errorlevel 1 (
    echo X Python غير مثبت
    echo. 
    echo الرجاء تثبيت Python 3.8 أو أحدث من:
    echo https://www.python.org
    exit /b 1
)

echo [✓] Python موجود
python --version

echo.
echo [*] تثبيت المكتبات...
pip install -r backend\requirements.txt

echo.
echo [*] تشغيل الخادم...
echo.
echo [+] http://localhost:8000
echo [+] Documentation: http://localhost:8000/docs
echo.
echo اضغط Ctrl+C لإيقاف الخادم
echo.

python backend\main.py
pause
