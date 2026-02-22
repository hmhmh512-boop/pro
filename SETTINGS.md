# ProEdit AI - Settings & Configuration Guide

## ⚙️ إعدادات التطبيق

### Backend Configuration

#### في `backend/main.py`

```python
# ==== SERVER SETTINGS ====
HOST = "0.0.0.0"
PORT = 8000
WORKERS = 4  # عدد العمال للمعالجة المتوازية

# ==== FILE SETTINGS ====
UPLOAD_DIR = "uploads"
MAX_FILE_SIZE = 100 * 1024 * 1024  # 100MB
ALLOWED_EXTENSIONS = {'jpg', 'jpeg', 'png', 'gif', 'bmp', 'mp4', 'avi', 'mov', 'mkv'}

# ==== PROCESSING SETTINGS ====
THREAD_POOL_SIZE = 4  # عدد البواسطة للمعالجة المتزامنة
TIMEOUT = 300  # timeout بالثواني

# ==== IMAGE PROCESSING PARAMETERS ====
# Super Resolution
UPSCALE_FACTOR = 2  # مضاعف الجودة

# Denoise
BILATERAL_D = 9
BILATERAL_SIGMA_COLOR = 75
BILATERAL_SIGMA_SPACE = 75

# CLAHE (تحسين التباين)
CLAHE_CLIP_LIMIT = 3.0
CLAHE_TILE_SIZE = (8, 8)

# Color Correction
LAB_NORMALIZATION = True
```

### Frontend Configuration

#### في `frontend/script.js`

```javascript
// ==== API SETTINGS ====
const API_BASE = 'http://localhost:8000/api';
const API_TIMEOUT = 60000; // ms

// ==== UI SETTINGS ====
const PREVIEW_MAX_HEIGHT = 500; // px
const PREVIEW_MAX_WIDTH = 800; // px

// ==== FILE SETTINGS ====
const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB
const ALLOWED_TYPES = ['image', 'video'];

// ==== PROCESSING SETTINGS ====
const PROGRESS_UPDATE_INTERVAL = 500; // ms
const MAX_PROGRESS = 90; // لا تصل إلى 100% قبل الانتهاء
```

---

## 🎯 تخصيص الأدوات

### تفعيل/تعطيل الأدوات

في `backend/main.py`، عدّل `tool_map`:

```python
tool_map = {
    # تحسين الجودة
    'super-resolution': super_resolution,  # ✓ مفعل
    'denoise': denoise,
    # 'enhance': None,  # ✗ معطل
    
    # الخلفية
    'remove-bg': remove_background,
    # ...
}
```

### تغيير أداة افتراضية

في `frontend/index.html`، أضف `selected` للزر:

```html
<button class="tool-btn selected" data-tool="denoise">
    🔊 إزالة التشويش
</button>
```

---

## 🎨 تخصيص الواجهة

### تغيير الألوان

في `frontend/style.css`:

```css
:root {
    --primary: #667eea;    /* الأزرق */
    --secondary: #764ba2;  /* الأرجواني */
    --success: #4caf50;    /* الأخضر */
    --error: #f44336;      /* الأحمر */
    --warning: #ff9800;    /* البرتقالي */
    --light: #f8f9fa;      /* فاتح جداً */
    --dark: #333333;       /* غامق جداً */
}

/* تطبيق الألوان */
.tool-btn {
    background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
}

.upload-box {
    border-color: var(--primary);
}
```

### تغيير الخطوط

```css
body {
    /* Google Fonts Example */
    font-family: 'Cairo', 'Segoe UI', sans-serif;
}

h1, h2, h3 {
    font-family: 'Cairo', sans-serif;
    font-weight: 700;
}
```

### تغيير الحجم والتخطيط

```css
/* شريط الأدوات */
.tools-panel {
    width: 300px;  /* غيّر العرض */
    position: sticky;
    top: 20px;
}

/* عرض الشبكة */
.editor-container {
    grid-template-columns: 1fr 350px;  /* غيّر النسبة */
}

/* على الهواتف */
@media (max-width: 768px) {
    .editor-container {
        grid-template-columns: 1fr;
    }
}
```

---

## 🔧 معاملات معالجة الصور

### Super Resolution

```python
def super_resolution(image_data):
    img = process_image_safe(image_data)
    
    h, w = img.shape[:2]
    # زيادة الضرب (2 = مضاعفة، 4 = أربعة أضعاف)
    upscaled = cv2.resize(img, (w*2, h*2), interpolation=cv2.INTER_CUBIC)
    
    # قوة الشحذ
    kernel = np.array([[-1,-1,-1],
                       [-1, 9,-1],  # اجعلها 12 أو 15 للمزيد من الشحذ
                       [-1,-1,-1]])
```

### Denoise

```python
def denoise(image_data):
    img = process_image_safe(image_data)
    
    # 9 = قطر البكسل | 75, 75 = الانحراف المعياري
    # زيادة الأرقام = إزالة ضوضاء أقوى لكن قد يفقد التفاصيل
    denoised = cv2.bilateralFilter(img, 
                                   d=9,        # غيّر إلى 15 للمزيد
                                   sigmaColor=75,
                                   sigmaSpace=75)
```

### CLAHE (تحسين التباين)

```python
def enhance_contrast(img):
    lab = cv2.cvtColor(img, cv2.COLOR_BGR2LAB)
    l_channel = lab[:, :, 0]
    
    clahe = cv2.createCLAHE(
        clipLimit=3.0,      # زيادة = تباين أقوى (1-4 موصى)
        tileGridSize=(8, 8) # تقسيم الصورة إلى شبكة
    )
```

### Morphological Operations

```python
def clean_image(img):
    kernel = cv2.getStructuringElement(
        cv2.MORPH_ELLIPSE,  # الشكل: ELLIPSE أو RECT أو CROSS
        (5, 5)              # حجم: (3,3) أصغر، (7,7) أكبر
    )
    
    # Opening: إزالة الأشياء الصغيرة
    # Closing: ملء الثقوب الصغيرة
    result = cv2.morphologyEx(img, cv2.MORPH_OPEN, kernel)
```

---

## 🚀 تحسين الأداء

### تقليل حجم الملف

```python
def compress_image(image_data):
    img = process_image_safe(image_data)
    
    # تقليل الحجم
    small = cv2.resize(img, None, fx=0.8, fy=0.8)
    
    # ضغط JPEG
    _, buffer = cv2.imencode('.jpg', small, 
                             [cv2.IMWRITE_JPEG_QUALITY, 85])
    return buffer
```

### معالجة متوازية

```python
from concurrent.futures import ThreadPoolExecutor, as_completed

executor = ThreadPoolExecutor(max_workers=4)

def process_multiple_files(files):
    futures = {executor.submit(process_file, f): f for f in files}
    for future in as_completed(futures):
        result = future.result()
        print(f"✓ Processed: {futures[future]}")
```

### التخزين المؤقت (Cache)

```python
from functools import lru_cache
import hashlib

@lru_cache(maxsize=32)
def process_cached(file_hash):
    # سيتم حفظ النتيجة للملفات المتطابقة
    return process_image(file_hash)

def get_file_hash(file_data):
    return hashlib.md5(file_data).hexdigest()
```

---

## 📊 تسجيل السجلات (Logging)

### إضافة تسجيل مفصل

```python
import logging
from datetime import datetime

# إنشاء logger
logger = logging.getLogger(__name__)

# معالج الملف
file_handler = logging.FileHandler('proEdit_logs.txt')
file_handler.setLevel(logging.INFO)

# معالج console
console_handler = logging.StreamHandler()
console_handler.setLevel(logging.DEBUG)

# صيغة السجل
formatter = logging.Formatter(
    '%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
file_handler.setFormatter(formatter)

logger.addHandler(file_handler)
logger.addHandler(console_handler)

# الاستخدام
logger.info(f"Processing started for {filename}")
logger.warning("Large file detected")
logger.error("Processing failed")
```

---

## 🔐 إعدادات الأمان

### حد أقصى لحجم الملف

```python
@app.post("/api/process/{tool_name}")
async def process_file(tool_name: str, file: UploadFile = File(...)):
    # التحقق من الحجم
    file_size = len(await file.read())
    MAX_FILE_SIZE = 100 * 1024 * 1024  # 100MB
    
    if file_size > MAX_FILE_SIZE:
        raise HTTPException(status_code=413, 
                          detail="الملف كبير جداً")
    
    # إعادة قراءة الملف
    await file.seek(0)
    # ...
```

### تصفية الملفات

```python
def is_safe_filename(filename):
    # تجنب أسماء الملفات الخطرة
    forbidden = ['../', '.\\', '~', '|', '<', '>', '?']
    return not any(char in filename for char in forbidden)

# الاستخدام
if not is_safe_filename(file.filename):
    raise HTTPException(status_code=400, detail="اسم ملف غير آمن")
```

### التحقق من نوع MIME

```python
import mimetypes

ALLOWED_MIMETYPES = {
    'image/jpeg', 'image/png', 'image/gif', 'image/bmp',
    'video/mp4', 'video/avi', 'video/quicktime', 'video/x-matroska'
}

def is_safe_file(file):
    mime_type = mimetypes.guess_type(file.filename)[0]
    return mime_type in ALLOWED_MIMETYPES
```

---

## 🌐 إعدادات CORS

### للتطوير (السماح بكل شيء)

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # اسمح بكل الأصول
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### للإنتاج (قيود أمان)

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://yourdomain.com"],  # محدد فقط
    allow_credentials=True,
    allow_methods=["POST", "GET"],
    allow_headers=["Content-Type"],
)
```

---

## 📱 إعدادات التجاوب (Responsive)

### نقاط التحقق (Breakpoints)

في `frontend/style.css`:

```css
/* شاشات كبيرة */
@media (min-width: 1200px) {
    .editor-container { grid-template-columns: 1fr 400px; }
}

/* شاشات متوسطة */
@media (max-width: 1024px) {
    .editor-container { grid-template-columns: 1fr 300px; }
}

/* الأجهزة اللوحية */
@media (max-width: 768px) {
    .editor-container { grid-template-columns: 1fr; }
    .tools-panel { position: relative; }
}

/* الهواتف */
@media (max-width: 480px) {
    .header h1 { font-size: 1.5em; }
    .preview-box { height: 200px; }
}
```

---

## 🎯 الإعدادات الموصى بها

### للأداء العالي
```python
WORKERS = 8
CLAHE_CLIP_LIMIT = 5.0
BILATERAL_D = 15
UPSCALE_FACTOR = 2
```

### للأمان العالي
```python
MAX_FILE_SIZE = 50 * 1024 * 1024  # 50MB فقط
ALLOWED_EXTENSIONS = {'jpg', 'jpeg', 'png'}  # صور فقط
CORS allow_origins = ["https://trusted.com"]
```

### للاستقرار
```python
WORKERS = 4
TIMEOUT = 300
MAX_FILE_SIZE = 100 * 1024 * 1024
THREAD_POOL_SIZE = 4
```

---

تم إنشاء هذا الدليل بواسطة **GitHub Copilot** ✨
