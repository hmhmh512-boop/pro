# 🔧 شرح تقني للمبرمجين

## البنية العامة للمشروع

```
ProEdit AI Pro/
├── backend/
│   ├── main.py ..................... السيرفر الرئيسي (FastAPI)
│   └── requirements.txt ............ المكتبات المطلوبة
│
├── frontend/
│   ├── index.html .................. الصفحة الرئيسية
│   ├── script.js ................... منطق الجافاسكريبت
│   ├── style.css ................... التصميم
│   ├── manifest.json ............... إعدادات PWA
│   └── sw.js ....................... Service Worker
│
├── START_HERE.md ................... دليل البداية (اقرأ أولاً!)
└── TROUBLESHOOTING.md ............. حل المشاكل
```

---

## الـ Backend (backend/main.py)

### البنية الرئيسية:

```python
# 1. الاستيرادات
from fastapi import FastAPI, File, UploadFile
import cv2, numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor

# 2. إعداد FastAPI
app = FastAPI()

# 3. Thread Pool لمعالجة متوازية
executor = ThreadPoolExecutor(max_workers=8)

# 4. دوال المعالجة (35+ دالة)
def enhance(image_data): ...
def denoise(image_data): ...
def super_resolution(image_data): ...
# وغيرها...

# 5. API Endpoints
@app.post("/api/process/{tool_name}")
async def process_file(tool_name: str, file: UploadFile):
    # معالجة الملف
    ...
```

### أنواع الدوال الرئيسية:

#### 1. دوال تحسين الجودة
```python
def super_resolution(image_data):
    """تكبير الصورة مع الحفاظ على الجودة"""
    img = cv2.imdecode(...)
    img = cv2.resize(img, (w*2, h*2), cv2.INTER_CUBIC)
    # تحسين بـ Sharpening kernel
    return base64.b64encode(cv2.imencode(...))
```

#### 2. دوال التأثيرات اللونية
```python
def sepia_tone(image_data):
    """تأثير سيبيا (بني عتيق)"""
    img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    sepia_matrix = np.array([...])
    result = cv2.transform(img, sepia_matrix)
    return base64.b64encode(cv2.imencode(...))
```

#### 3. دوال التأثيرات الفنية
```python
def cartoon_effect(image_data):
    """تأثير كارتون"""
    img = cv2.bilateralFilter(img, 9, 75, 75)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    edges = cv2.Canny(gray, 100, 200)
    return base64.b64encode(...)
```

---

## الـ Frontend

### التدفق الأساسي:

```javascript
// 1. المستخدم يختار ملف
handleFileSelect() {
    currentFile = file
    reader.onload = () => showPreview()
}

// 2. يضغط على أداة
handleToolClick(tool) {
    formData.append('file', currentFile)
    fetch('/api/process/tool-name', {method: 'POST', body: formData})
}

// 3. يستقبل النتيجة
.then(response => response.json())
.then(data => updatePreview(data.processed_file))
```

### معالجة الصور:

```javascript
function updatePreview(base64Image) {
    const img = new Image()
    img.src = 'data:image/png;base64,' + base64Image
    previewBox.innerHTML = ''
    previewBox.appendChild(img)
}
```

---

## ال API Endpoints

### إرسال ملف للمعالجة:
```
POST /api/process/{tool_name}
Content-Type: multipart/form-data

Body: 
  file: [binary image/video data]

Response:
  {
    "status": "success",
    "tool": "enhance",
    "processed_file": "base64_string...",
    "message": "تم المعالجة بنجاح"
  }
```

### الحصول على قائمة الأدوات:
```
GET /api/tools

Response:
  {
    "image_enhancement": [...],
    "color_tools": [...],
    "artistic_effects": [...]
  }
```

---

## معالجة الصور مع OpenCV

### الخطوات الأساسية:

```python
def process_image_safe(image_data):
    # 1. تحويل البيانات الثنائية إلى صورة OpenCV
    nparr = np.frombuffer(image_data, dtype=np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    
    # 2. التحقق من صحة الصورة
    if img is None:
        raise ValueError("فشل قراءة الصورة")
    
    return img

# 3. تطبيق التأثير
img = process_image_safe(image_data)
result = cv2.some_operation(img, ...)

# 4. إرسال النتيجة
_, buffer = cv2.imencode('.png', result)
return base64.b64encode(buffer).decode()
```

---

## الـ Threading والأداء

### استخدام Thread Pool:

```python
executor = ThreadPoolExecutor(max_workers=8)

# معالجة غير متزامنة
loop = asyncio.get_event_loop()
processed = await loop.run_in_executor(
    executor,
    tool_function,  # الدالة
    file_data       # المعاملات
)
```

### الفائدة:
- معالجة 8 طلبات في نفس الوقت
- عدم إيقاف الطلبات الأخرى
- سرعة أفضل للمستخدمين المتعددين

---

## الـ PWA (تطبيق الويب التقدمي)

### manifest.json:
```json
{
  "name": "ProEdit AI",
  "short_name": "ProEdit",
  "start_url": "/frontend/",
  "display": "standalone",
  "scope": "/",
  "icons": [...]
}
```

### Service Worker (sw.js):
```javascript
// عند تثبيت التطبيق
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open('proedit-v1').then((cache) => {
            return cache.addAll([...])
        })
    )
})

// عند استقبال طلب
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then(response => response || fetch(event.request))
    )
})
```

---

## النقاط المهمة للتطوير

### 1. إضافة أداة جديدة:

```python
# Step 1: أكتب الدالة
def my_tool(image_data):
    img = process_image_safe(image_data)
    # معالجة...
    _, buffer = cv2.imencode('.png', result)
    return base64.b64encode(buffer).decode()

# Step 2: أضفها للـ tool_map
tool_map = {
    ...
    'my-tool': my_tool,
}

# Step 3: أضفها للواجهة
<button class="tool-btn" data-tool="my-tool">
    🎨 أداتي الجديدة
</button>
```

### 2. تحسين الأداء:

```python
# استخدم @lru_cache للدوال الثقيلة
from functools import lru_cache

@lru_cache(maxsize=32)
def expensive_operation(param):
    ...

# أو استخدم ThreadPool
executor = ThreadPoolExecutor(max_workers=8)
```

### 3. معالجة الأخطاء:

```python
try:
    result = tool_function(file_data)
except Exception as e:
    logger.error(f"Error: {e}")
    raise HTTPException(status_code=500, detail=str(e))
```

---

## التقنيات المستخدمة

| الطبقة | التقنية | الإصدار |
|--------|---------|--------|
| Frontend | HTML5/CSS3/JS | - |
| Backend | FastAPI | 0.104.1 |
| Server | Uvicorn | 0.24.0 |
| Image Processing | OpenCV | 4.8.1 |
| Math | NumPy | 1.26.3 |
| Image Lib | Pillow | 10.1.0 |

---

## نصائح الأداء

1. **قلل حجم الصور** - معالجة أسرع
2. **استخدم معالجة متوازية** - ThreadPool
3. **فعّل التخزين المؤقت** - LRU Cache
4. **استخدم JPEG** - أسرع من PNG
5. **قلل جودة الصور** - إذا لم تكن تحتاج لجودة عالية

---

**هذا المشروع احترافي وجاهز للإنتاج! 🚀**
