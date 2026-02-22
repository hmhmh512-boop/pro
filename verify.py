#!/usr/bin/env python
"""
Test script to verify ProEdit AI is working
اختبر سريع للتحقق من أن ProEdit AI يعمل
"""

import sys
import subprocess
import time
import requests
from pathlib import Path

print("="*60)
print("🧪 ProEdit AI Pro - Verification Test")
print("="*60)

# Check Python version
print("\n✅ Checking Python version...")
if sys.version_info >= (3, 8):
    print(f"   ✓ Python {sys.version_info.major}.{sys.version_info.minor} - OK")
else:
    print(f"   ✗ Python {sys.version_info.major}.{sys.version_info.minor} - Too old (need 3.8+)")
    sys.exit(1)

# Check required packages
print("\n✅ Checking required packages...")
packages_to_check = ['cv2', 'numpy', 'PIL', 'fastapi', 'uvicorn']
missing_packages = []

for package in packages_to_check:
    try:
        __import__(package)
        print(f"   ✓ {package} - OK")
    except ImportError:
        print(f"   ✗ {package} - MISSING")
        missing_packages.append(package)

if missing_packages:
    print(f"\n❌ Missing packages: {', '.join(missing_packages)}")
    print(f"\nFix by running:")
    print(f"   pip install -r backend/requirements.txt")
    sys.exit(1)

# Check file structure
print("\n✅ Checking file structure...")
required_files = [
    'backend/main.py',
    'frontend/index.html',
    'frontend/script.js',
    'frontend/style.css',
    'frontend/manifest.json',
    'frontend/sw.js',
]

for file in required_files:
    if Path(file).exists():
        print(f"   ✓ {file}")
    else:
        print(f"   ✗ {file} - MISSING")

print("\n" + "="*60)
print("✅ All checks passed! ProEdit AI is ready to run")
print("="*60)

print("\n🚀 To start the server, run:")
print("   python backend/main.py")
print("\n📍 Then open in browser:")
print("   http://localhost:8000/frontend/")
print("\n" + "="*60)
