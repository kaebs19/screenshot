# 🚀 رفع المشروع على حسابك في GitHub

## ✅ الحالة الحالية
المشروع جاهز 100% للرفع! فقط اتبع الخطوات أدناه.

---

## 📝 الخطوة 1: إنشاء Repository

### 1. افتح المتصفح واذهب إلى:
```
https://github.com/new
```

### 2. املأ البيانات:

| الحقل | القيمة |
|------|--------|
| **Repository name** | `app-store-screenshots-tool` |
| **Description** | `🎨 أداة احترافية لإنشاء screenshots للآب ستور` |
| **Visibility** | Public ✅ |
| **Initialize this repository** | **لا تختر أي شيء!** ❌ |

⚠️ **مهم:** لا تضف README أو .gitignore أو LICENSE (كلها موجودة بالفعل)

### 3. اضغط "Create repository"

---

## 📝 الخطوة 2: نسخ رابط الـ Repository

بعد إنشاء الـ repository، ستظهر لك صفحة فيها:

```
Quick setup — if you've done this kind of thing before
```

**انسخ الرابط** الذي يظهر في الأعلى، سيكون على شكل:
```
https://github.com/YOUR_USERNAME/app-store-screenshots-tool.git
```

---

## 📝 الخطوة 3: تنفيذ الأوامر في Terminal

### افتح Terminal وتأكد أنك في مجلد المشروع:
```bash
cd /Users/mohammedsaleh/screenshots
```

### نفّذ الأوامر التالية (استبدل الرابط بالرابط الخاص بك):

#### أ. ربط المشروع بـ GitHub:
```bash
git remote add origin https://github.com/YOUR_USERNAME/app-store-screenshots-tool.git
```

**مثال:** إذا كان اسمك `mohammedsaleh`:
```bash
git remote add origin https://github.com/mohammedsaleh/app-store-screenshots-tool.git
```

#### ب. التأكد من اسم الـ branch:
```bash
git branch -M main
```

#### ج. رفع الكود:
```bash
git push -u origin main
```

سيطلب منك **اسم المستخدم وكلمة المرور**:
- Username: `اسم المستخدم الخاص بك على GitHub`
- Password: **استخدم Personal Access Token** (ليس كلمة المرور العادية)

---

## 🔑 إنشاء Personal Access Token (إذا لزم الأمر)

إذا طُلب منك كلمة مرور:

### 1. اذهب إلى:
```
https://github.com/settings/tokens
```

### 2. اضغط "Generate new token" → "Generate new token (classic)"

### 3. املأ:
- **Note**: `Screenshots Tool Upload`
- **Expiration**: `90 days` (أو حسب رغبتك)
- **Select scopes**: ✅ `repo` (كل الخيارات تحته)

### 4. اضغط "Generate token"

### 5. **انسخ الـ Token** (ستظهر مرة واحدة فقط!)

### 6. استخدمه كـ "Password" عند تنفيذ `git push`

---

## ✅ التحقق من النجاح

بعد تنفيذ `git push`، ستشاهد:

```
Enumerating objects: XX, done.
Counting objects: 100% (XX/XX), done.
...
To https://github.com/YOUR_USERNAME/app-store-screenshots-tool.git
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

### افتح المتصفح على:
```
https://github.com/YOUR_USERNAME/app-store-screenshots-tool
```

يجب أن ترى:
- ✅ جميع الملفات (47 ملف)
- ✅ README يظهر في الصفحة الرئيسية
- ✅ 3 commits
- ✅ الكود كامل

---

## 🎯 بعد الرفع (اختياري)

### تحسين صفحة الـ Repository:

#### 1. إضافة Topics/Tags:
في الصفحة الرئيسية، اضغط على ⚙️ بجانب "About" وأضف:
```
react, screenshots, app-store, ios, arabic, design-tool, mockup
```

#### 2. تفعيل GitHub Actions:
سيعمل تلقائياً! تحقق من تبويب "Actions"

#### 3. إضافة Website Link:
في "About" → Website → ضع رابط demo إذا كان متوفر

---

## 🔄 التحديثات المستقبلية

عندما تريد رفع تحديثات جديدة:

```bash
# 1. إضافة التغييرات
git add .

# 2. Commit
git commit -m "وصف التحديث"

# 3. Push
git push
```

---

## 🐛 حل المشاكل الشائعة

### ❌ خطأ: "remote origin already exists"
```bash
git remote remove origin
# ثم أعد إضافة origin
git remote add origin YOUR_REPO_URL
```

### ❌ خطأ: "Authentication failed"
- استخدم Personal Access Token بدلاً من كلمة المرور
- تأكد من صحة اسم المستخدم

### ❌ خطأ: "Updates were rejected"
```bash
git pull origin main --rebase
git push origin main
```

---

## 📞 هل تحتاج مساعدة؟

راجع الملفات التالية:
- `GITHUB_SETUP.md` - دليل مفصل
- `QUICK_START_GITHUB.md` - دليل سريع
- `.github/CONTRIBUTING.md` - دليل المساهمة

---

## ✨ ملخص سريع (3 خطوات)

```bash
# 1️⃣ إنشاء repo على GitHub (من المتصفح)
# https://github.com/new

# 2️⃣ تنفيذ في Terminal (استبدل YOUR_USERNAME)
cd /Users/mohammedsaleh/screenshots
git remote add origin https://github.com/YOUR_USERNAME/app-store-screenshots-tool.git
git branch -M main
git push -u origin main

# 3️⃣ تم! 🎉
```

---

**آخر تحديث**: 27 ديسمبر 2025
**جاهز للرفع**: ✅ نعم
**الملفات**: 47 ملف
**Commits**: 3

**بالتوفيق! 🚀**
