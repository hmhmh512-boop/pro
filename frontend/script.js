// API Configuration with caching
const API_BASE = 'http://localhost:8000/api';
const CACHE_TIME = 5 * 60 * 1000; // 5 minutes
let toolsCache = null;
let cacheTime = 0;

// State Management with performance tracking
let currentFile = null;
let currentFileType = null;
let processedFile = null;
let processingStartTime = null;

// Performance metrics
const metrics = {
    uploads: 0,
    processings: 0,
    totalTime: 0
};

// DOM Elements
const uploadBox = document.getElementById('uploadBox');
const fileInput = document.getElementById('fileInput');
const previewBox = document.getElementById('previewBox');
const fileInfo = document.getElementById('fileInfo');
const fileName = document.getElementById('fileName');
const fileSize = document.getElementById('fileSize');
const processingStatus = document.getElementById('processingStatus');
const statusMessage = document.getElementById('statusMessage');
const progressFill = document.getElementById('progressFill');
const resetBtn = document.getElementById('resetBtn');
const downloadBtn = document.getElementById('downloadBtn');
const toolBtns = document.querySelectorAll('.tool-btn:not(.secondary)');

// Event Listeners
uploadBox.addEventListener('click', () => fileInput.click());
uploadBox.addEventListener('dragover', handleDragOver);
uploadBox.addEventListener('dragleave', handleDragLeave);
uploadBox.addEventListener('drop', handleDrop);
fileInput.addEventListener('change', handleFileSelect);
resetBtn.addEventListener('click', resetEditor);
downloadBtn.addEventListener('click', downloadFile);
toolBtns.forEach(btn => btn.addEventListener('click', handleToolClick));

// File Upload Handlers
function handleDragOver(e) {
    e.preventDefault();
    uploadBox.classList.add('dragging');
}

function handleDragLeave(e) {
    e.preventDefault();
    uploadBox.classList.remove('dragging');
}

function handleDrop(e) {
    e.preventDefault();
    uploadBox.classList.remove('dragging');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        processFile(files[0]);
    }
}

function handleFileSelect(e) {
    if (e.target.files.length > 0) {
        processFile(e.target.files[0]);
    }
}

function processFile(file) {
    // Validate file
    if (!file.type.includes('image') && !file.type.includes('video')) {
        showError('يرجى اختيار صورة أو فيديو');
        return;
    }

    currentFile = file;
    currentFileType = file.type.split('/')[0]; // 'image' or 'video'

    // Update UI
    uploadBox.style.display = 'none';
    fileInfo.style.display = 'flex';
    fileName.textContent = `📁 ${file.name}`;
    fileSize.textContent = `📊 ${formatFileSize(file.size)}`;

    // Show preview
    const reader = new FileReader();
    reader.onload = (e) => {
        previewBox.innerHTML = '';
        if (currentFileType === 'image') {
            const img = document.createElement('img');
            img.src = e.target.result;
            previewBox.appendChild(img);
        } else {
            const video = document.createElement('video');
            video.controls = true;
            video.src = e.target.result;
            previewBox.appendChild(video);
        }
    };
    reader.readAsDataURL(file);

    // Enable tools
    enableTools();
}

function enableTools() {
    toolBtns.forEach(btn => btn.disabled = false);
    downloadBtn.disabled = true;
    resetBtn.disabled = false;
}

function disableTools() {
    toolBtns.forEach(btn => btn.disabled = true);
}

// Tool Handler with improved performance
async function handleToolClick(e) {
    const toolName = e.target.closest('.tool-btn').dataset.tool;
    
    if (!currentFile) {
        showError('يرجى تحميل صورة أو فيديو أولاً');
        return;
    }

    disableTools();
    showProcessing(true);
    updateProgress(0);
    processingStartTime = Date.now();

    try {
        const formData = new FormData();
        formData.append('file', currentFile);
        formData.append('file_type', currentFileType);

        // Simulate progress with better algorithm
        const progressInterval = setInterval(() => {
            const current = parseInt(progressFill.style.width) || 0;
            if (current < 85) {
                updateProgress(current + Math.random() * 15);
            }
        }, 300);

        const response = await fetch(`${API_BASE}/process/${toolName}`, {
            method: 'POST',
            body: formData,
            timeout: 120000
        });

        clearInterval(progressInterval);

        if (!response.ok) {
            throw new Error(`خطأ: ${response.statusText}`);
        }

        const data = await response.json();
        
        // Update preview
        updatePreview(data.processed_file);
        processedFile = data.processed_file;
        
        updateProgress(100);
        
        // Calculate processing time
        const processingTime = ((Date.now() - processingStartTime) / 1000).toFixed(2);
        metrics.processings++;
        metrics.totalTime += parseFloat(processingTime);
        
        updateStatus(`✅ تم ${getToolName(toolName)} في ${processingTime} ثانية!`);
        
        downloadBtn.disabled = false;
        showSuccess(`معالجة سريعة: ${processingTime}s`);
        
        setTimeout(() => {
            showProcessing(false);
        }, 1500);

    } catch (error) {
        console.error('Error:', error);
        showError(`خطأ: ${error.message}`);
    } finally {
        enableTools();
    }
}

function updatePreview(fileData) {
    // Assuming fileData is base64 encoded
    previewBox.innerHTML = '';
    
    if (currentFileType === 'image') {
        const img = document.createElement('img');
        img.src = `data:image/${currentFile.type.split('/')[1]};base64,${fileData}`;
        previewBox.appendChild(img);
    } else {
        const video = document.createElement('video');
        video.controls = true;
        video.src = `data:video/mp4;base64,${fileData}`;
        previewBox.appendChild(video);
    }
}

function resetEditor() {
    currentFile = null;
    processedFile = null;
    fileInput.value = '';
    uploadBox.style.display = 'block';
    fileInfo.style.display = 'none';
    previewBox.innerHTML = '<p class="placeholder-text">معاينة هنا</p>';
    showProcessing(false);
    disableTools();
    downloadBtn.disabled = true;
    resetBtn.disabled = true;
}

function downloadFile() {
    if (!processedFile) {
        showError('لا توجد ملف معالج للتحميل');
        return;
    }

    const link = document.createElement('a');
    const timestamp = new Date().getTime();
    const extension = currentFile.name.split('.').pop();
    const nameWithoutExt = currentFile.name.replace(`.${extension}`, '');
    
    link.href = `data:application/octet-stream;base64,${processedFile}`;
    link.download = `${nameWithoutExt}-edited-${timestamp}.${extension}`;
    link.click();
    
    showSuccess('تم تحميل الملف بنجاح!');
}

// UI Helpers
function showProcessing(show) {
    processingStatus.style.display = show ? 'block' : 'none';
}

function updateStatus(message) {
    statusMessage.textContent = message;
}

function updateProgress(percent) {
    progressFill.style.width = `${Math.min(percent, 100)}%`;
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    document.querySelector('main').insertBefore(errorDiv, document.querySelector('.editor-container'));
    setTimeout(() => errorDiv.remove(), 4000);
}

function showSuccess(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = message;
    document.querySelector('main').insertBefore(successDiv, document.querySelector('.editor-container'));
    setTimeout(() => successDiv.remove(), 3000);
}

function getToolName(tool) {
    const names = {
        'super-resolution': 'رفع الجودة',
        'denoise': 'إزالة التشويش',
        'enhance': 'تحسين الصورة',
        'sharpen': 'الشحذ والتحديد',
        'edge-enhance': 'تعزيز الحواف',
        'brightness': 'التحكم بالسطوع',
        'contrast': 'تعزيز التباين',
        'saturation': 'زيادة التشبع',
        'hdr': 'تأثير HDR',
        'sepia': 'تأثير سيبيا',
        'cool': 'تأثير بارد',
        'warm': 'تأثير دافئ',
        'aqua': 'تأثير مائي',
        'invert': 'عكس الألوان',
        'cartoon': 'تأثير كارتون',
        'vintage': 'تأثير عتيق',
        'black-white': 'أبيض وأسود',
        'pencil': 'رسم بالقلم',
        'posterize': 'تأثير بوستر',
        'blur': 'الطمس',
        'motion-blur': 'طمس الحركة',
        'neon': 'توهج نيون',
        'mirror': 'تأثير المرآة',
        'rotate': 'التدوير',
        'flip': 'القلب الأفقي',
        'compress': 'الضغط الذكي',
    };
    return names[tool] || 'المعالجة';
}

console.log('✅ ProEdit AI Pro Frontend Loaded - v2.0');

// Register Service Worker for PWA support
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(reg => {
                console.log('✅ Service Worker registered:', reg);
            })
            .catch(err => {
                console.log('⚠️ Service Worker registration failed:', err);
            });
    });

    // Install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        let deferredPrompt = e;
        
        // يمكن عرض زر للتثبيت
        console.log('✅ التطبيق يدعم التثبيت على الجهاز');
    });
}
