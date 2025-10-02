# نظام الدفع وحجز الشاليهات

منصة متكاملة لإدارة روابط الدفع وحجز الشاليهات الفاخرة في دول الخليج العربي.

## المميزات الرئيسية

### 🏖️ حجز الشاليهات
- مجموعة واسعة من الشاليهات الفاخرة في الإمارات، الكويت، البحرين، وعمان
- **أسعار مرنة**: إمكانية تعديل سعر الليلة لكل حجز
- حساب تلقائي للتكلفة الإجمالية بناءً على عدد الليالي
- معرض صور احترافي للشاليهات
- تفاصيل شاملة عن المرافق والخدمات

### 💳 نظام الدفع الآمن
- معالجة مدفوعات البطاقات الائتمانية
- تحقق OTP ثنائي العامل
- تشفير SSL آمن
- متوافق مع PCI DSS

### 🌐 PWA (Progressive Web App)
- قابل للتثبيت على جميع الأجهزة
- يعمل بدون اتصال (Offline Support)
- تجربة تطبيق أصلي
- إشعارات فورية

### 📧 Netlify Forms
- إرسال بيانات الدفع تلقائياً إلى البريد الإلكتروني
- تخزين سجلات المعاملات
- لا حاجة لخادم backend

### 🎨 تصميم متجاوب
- واجهة عربية أنيقة (RTL)
- متوافق مع جميع الأجهزة
- تصميم حديث وجذاب
- تجربة مستخدم سلسة

---

## Project info

**URL**: https://lovable.dev/projects/a5147fce-a8d4-4762-892c-a9e56f910281

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/a5147fce-a8d4-4762-892c-a9e56f910281) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- **React 18** - مكتبة واجهة المستخدم
- **TypeScript** - للأمان والموثوقية
- **Vite** - أداة بناء سريعة
- **Tailwind CSS** - تصميم سريع ومرن
- **shadcn-ui** - مكونات UI جاهزة
- **React Router** - للتنقل بين الصفحات
- **Lucide React** - أيقونات حديثة
- **Service Worker** - دعم PWA

## النشر على Netlify

### الخطوات:

1. **إنشاء حساب Netlify**
   - قم بزيارة [netlify.com](https://netlify.com)
   - سجّل حساب جديد أو سجّل الدخول

2. **ربط المشروع**
   - اضغط "Add new site" > "Import an existing project"
   - اختر مصدر الكود (GitHub, GitLab, etc.)
   - حدد المشروع

3. **إعدادات البناء**
   ```
   Build command: npm run build
   Publish directory: dist
   ```

4. **تفعيل Netlify Forms**
   - الفورمات مُعدّة مسبقاً في `public/netlify-forms.html`
   - ستظهر البيانات في لوحة تحكم Netlify تلقائياً

5. **إعداد إشعارات البريد الإلكتروني**
   - اذهب إلى "Settings" > "Forms" > "Form notifications"
   - أضف بريدك الإلكتروني
   - اختر نوع الإشعار (Email notification)

### ملفات التكوين المهمة:

- `public/netlify.toml` - إعدادات Netlify
- `public/_headers` - رؤوس الأمان
- `public/netlify-forms.html` - كشف النماذج
- `public/manifest.json` - إعدادات PWA
- `public/sw.js` - Service Worker

## تثبيت التطبيق (PWA)

### على Android:
1. افتح الموقع في Chrome
2. اضغط على القائمة (⋮)
3. اختر "إضافة إلى الشاشة الرئيسية"

### على iOS:
1. افتح الموقع في Safari
2. اضغط على زر المشاركة
3. اختر "إضافة إلى الشاشة الرئيسية"

### على سطح المكتب:
1. افتح الموقع في Chrome أو Edge
2. ابحث عن أيقونة التثبيت في شريط العنوان
3. اضغط "تثبيت"

## المشاركة الاجتماعية

التطبيق مُعد مسبقاً بـ:
- Open Graph tags لـ Facebook
- Twitter Cards لـ Twitter
- WhatsApp Preview
- صورة مشاركة مخصصة (`public/og-image.jpg`)

## الأسعار المرنة

يمكن تعديل سعر الليلة لكل شاليه:
1. اختر الشاليه
2. سيظهر حقل "تعديل السعر" أسفل البطاقة
3. أدخل السعر الجديد
4. سيتم حساب الإجمالي تلقائياً

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/a5147fce-a8d4-4762-892c-a9e56f910281) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
