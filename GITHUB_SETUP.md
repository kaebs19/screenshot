# 📦 رفع المشروع على GitHub

## ✅ تم بالفعل

تم إعداد Git repository محلياً:
```bash
✅ git init
✅ git add .
✅ git commit -m "Initial commit: Screenshots Tool v2.0.0"
```

---

## 🚀 الخطوات التالية

### 1️⃣ إنشاء Repository على GitHub

#### الطريقة الأولى: من الموقع
1. اذهب إلى https://github.com/new
2. أدخل اسم المشروع: **`app-store-screenshots-tool`** أو أي اسم تفضله
3. اختر **Public** أو **Private**
4. **لا تضف** README أو .gitignore أو LICENSE (موجودة بالفعل)
5. اضغط **Create repository**

#### الطريقة الثانية: من CLI (إذا كان لديك gh)
```bash
gh repo create app-store-screenshots-tool --public --source=. --remote=origin
```

---

### 2️⃣ ربط المشروع المحلي بـ GitHub

بعد إنشاء الـ repository، نفّذ الأوامر التالية:

```bash
# استبدل YOUR_USERNAME باسم المستخدم الخاص بك
git remote add origin https://github.com/YOUR_USERNAME/app-store-screenshots-tool.git

# أو إذا كنت تستخدم SSH
git remote add origin git@github.com:YOUR_USERNAME/app-store-screenshots-tool.git

# رفع الكود
git branch -M main
git push -u origin main
```

---

### 3️⃣ التحقق

بعد الرفع، تحقق من:
- ✅ جميع الملفات موجودة
- ✅ README.md يظهر بشكل صحيح
- ✅ التوثيق واضح

---

## 📋 أوامر سريعة جاهزة

### إذا كان اسم المستخدم الخاص بك مثلاً: `mohammedsaleh`

```bash
# HTTPS
git remote add origin https://github.com/mohammedsaleh/app-store-screenshots-tool.git
git branch -M main
git push -u origin main
```

أو

```bash
# SSH (موصى به)
git remote add origin git@github.com:mohammedsaleh/app-store-screenshots-tool.git
git branch -M main
git push -u origin main
```

---

## 🔄 التحديثات المستقبلية

بعد رفع المشروع، لإضافة تحديثات:

```bash
# إضافة التغييرات
git add .

# Commit
git commit -m "وصف التحديث"

# رفع للـ GitHub
git push
```

---

## 📝 وصف Repository المقترح

### اسم المشروع:
```
App Store Screenshots Tool
```

### الوصف (Description):
```
🎨 Professional tool for creating stunning App Store screenshots for iOS apps.
Supports iPhone, iPad & Apple Watch with Arabic fonts, gradients, and advanced customization.
```

### الوصف العربي:
```
أداة احترافية لإنشاء screenshots جذابة لتطبيقات iOS على App Store،
مع دعم كامل للـ iPhone و iPad و Apple Watch والخطوط العربية.
```

### Topics (Tags):
```
react
screenshots
app-store
ios
iphone
ipad
apple-watch
arabic
design-tool
mockup
canvas
tailwindcss
```

---

## 🎯 ملفات GitHub الإضافية (اختياري)

### .github/workflows/deploy.yml (لـ GitHub Pages)

إذا أردت رفع النسخة المباشرة على GitHub Pages:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest

    steps:
    - uses: actions/checkout@v3

    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'

    - name: Install dependencies
      run: npm ci

    - name: Build
      run: npm run build

    - name: Deploy
      uses: JamesIves/github-pages-deploy-action@v4
      with:
        folder: build
```

### LICENSE

إذا أردت إضافة ترخيص (مثل MIT):

```
MIT License

Copyright (c) 2025 [Your Name]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction...
```

---

## 🌟 بعد الرفع

### شارك المشروع:
1. أضف الرابط في ملفك الشخصي
2. شارك على Twitter/LinkedIn
3. أضف للـ Portfolio

### حسّن الـ README:
- أضف screenshots للتطبيق
- أضف demo live link
- أضف badges (build status, version, etc.)

### أضف Issues Templates:
لمساعدة المستخدمين في الإبلاغ عن المشاكل

---

## 🎉 مثال كامل

```bash
# 1. إنشاء repo على GitHub (من الموقع)
# https://github.com/new

# 2. ربط وإرسال
cd /Users/mohammedsaleh/screenshots
git remote add origin https://github.com/YOUR_USERNAME/app-store-screenshots-tool.git
git branch -M main
git push -u origin main

# ✅ تم!
```

---

## 📞 إذا واجهت مشكلة

### خطأ: remote origin already exists
```bash
git remote remove origin
git remote add origin YOUR_REPO_URL
```

### خطأ: Authentication failed
```bash
# استخدم Personal Access Token
# https://github.com/settings/tokens
```

### خطأ: rejected (non-fast-forward)
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

---

**جاهز للرفع! 🚀**

اتبع الخطوات أعلاه وسيكون مشروعك على GitHub في دقائق!
