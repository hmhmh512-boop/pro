from setuptools import setup, find_packages

setup(
    name="proedit-ai-pro",
    version="2.0.0",
    description="ProEdit AI Pro - محرر صور وفيديوهات احترافي بالذكاء الاصطناعي",
    author="ProEdit AI Team",
    author_email="support@proedit-ai.com",
    url="https://github.com/yourusername/proedit-ai-pro",
    license="MIT",
    packages=find_packages(),
    install_requires=[
        "fastapi==0.104.1",
        "uvicorn==0.24.0",
        "python-multipart==0.0.6",
        "opencv-python==4.8.1.78",
        "opencv-contrib-python==4.8.1.78",
        "Pillow==10.1.0",
        "numpy==1.26.3",
        "scipy==1.11.4",
        "scikit-image==0.22.0",
    ],
    python_requires=">=3.8",
    classifiers=[
        "Development Status :: 5 - Production/Stable",
        "Intended Audience :: End Users/Desktop",
        "License :: OSI Approved :: MIT License",
        "Programming Language :: Python :: 3",
        "Programming Language :: Python :: 3.8",
        "Programming Language :: Python :: 3.9",
        "Programming Language :: Python :: 3.10",
        "Programming Language :: Python :: 3.11",
        "Topic :: Multimedia :: Graphics :: Graphics Editors",
    ],
    entry_points={
        "console_scripts": [
            "proedit=backend.main:app",
        ],
    },
    keywords=[
        "image-editor",
        "video-editor",
        "ai",
        "photo-editing",
        "fastapi",
        "opencv",
        "image-processing",
    ],
)
