#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
ProEdit AI Pro - Quick Verification
اختبر سريع للتحقق من أن البرنامج جاهز
"""

import sys
import os
from pathlib import Path

print("\n" + "="*60)
print("🧪 ProEdit AI Pro - Verification Test")
print("="*60)

# Color codes for better output
GREEN = '\033[92m'
RED = '\033[91m'
YELLOW = '\033[93m'
RESET = '\033[0m'

success_count = 0
total_checks = 0

def check(condition, message):
    global success_count, total_checks
    total_checks += 1
    if condition:
        print(f"{GREEN}✅ {message}{RESET}")
        success_count += 1
    else:
        print(f"{RED}❌ {message}{RESET}")

# 1. Check Python version
print(f"\n{'='*60}")
print("📌 System Checks")
print("="*60)

check(sys.version_info >= (3, 8), 
      f"Python version {sys.version_info.major}.{sys.version_info.minor} (need 3.8+)")

# 2. Check file structure
print(f"\n{'='*60}")
print("📁 Project Structure")
print("="*60)

files_to_check = [
    'backend/main.py',
    'backend/requirements.txt',
    'frontend/index.html',
    'frontend/script.js',
    'frontend/style.css',
    'frontend/manifest.json',
    'frontend/sw.js',
]

for file in files_to_check:
    check(Path(file).exists(), f"File: {file}")

# 3. Check Python packages
print(f"\n{'='*60}")
print("📦 Required Packages")
print("="*60)

packages = {
    'cv2': 'OpenCV',
    'numpy': 'NumPy',
    'PIL': 'Pillow',
    'fastapi': 'FastAPI',
    'uvicorn': 'Uvicorn',
}

for package, name in packages.items():
    try:
        __import__(package)
        check(True, f"{name} is installed")
    except ImportError:
        check(False, f"{name} is installed")

# 4. Check code content
print(f"\n{'='*60}")
print("🔧 Code Content Verification")
print("="*60)

# Check backend has tools
try:
    with open('backend/main.py', 'r', encoding='utf-8') as f:
        backend_content = f.read()
        
        tools_to_check = [
            'def enhance',
            'def super_resolution',
            'def cartoon_effect',
            'def sepia_tone',
            'def brightness_control',
            'def contrast_enhance',
            'def neon_glow',
            'def pencil_sketch',
            '@app.post("/api/process',
        ]
        
        for tool in tools_to_check:
            check(tool in backend_content, f"Backend has: {tool}")
            
except Exception as e:
    check(False, f"Could read backend/main.py: {e}")

# Check frontend has buttons
try:
    with open('frontend/index.html', 'r', encoding='utf-8') as f:
        frontend_content = f.read()
        
        buttons_to_check = [
            'data-tool="enhance"',
            'data-tool="sepia"',
            'data-tool="neon"',
            'data-tool="pencil"',
            'data-tool="cartoon"',
        ]
        
        for button in buttons_to_check:
            check(button in frontend_content, f"Frontend has button: {button}")
            
except Exception as e:
    check(False, f"Could read frontend/index.html: {e}")

# 5. Summary
print(f"\n{'='*60}")
print("📊 Summary")
print("="*60)

print(f"\nTotal checks: {success_count}/{total_checks}")

if success_count == total_checks:
    print(f"\n{GREEN}✅ ALL CHECKS PASSED!{RESET}")
    print(f"\n🚀 ProEdit AI Pro is ready to run!")
    print(f"\n💡 To start the server:")
    print(f"   python backend/main.py")
    print(f"\n📍 Then open in browser:")
    print(f"   http://localhost:8000/frontend/")
else:
    print(f"\n{RED}⚠️  Some checks failed!{RESET}")
    print(f"\n💡 To fix missing packages:")
    print(f"   pip install -r backend/requirements.txt")

print(f"\n{'='*60}\n")

# Return exit code
sys.exit(0 if success_count == total_checks else 1)
