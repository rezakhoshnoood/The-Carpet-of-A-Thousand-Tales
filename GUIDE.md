# قالی هزار داستان — The Carpet of a Thousand Tales

راهنمای سریع سایت دوزبانه (فارسی / انگلیسی)

---

## ۱) قرار دادن ویدیو داخل سایت
1. ویدیوی اصلی از ریل اینستاگرامی ارائه‌شده، در `public/video/teaser.mp4` قرار گرفته و سایت آن را در بخش «فیلم» با نوار پیشرفت، صدا و تمام‌صفحه پخش می‌کند.
2. گوشی بخش اول سایت پیش‌نمایشی متحرک از فریم‌های واقعی همان قالی را نشان می‌دهد.
3. برای جایگزینی با نسخه‌ی اصلی باکیفیت‌تر، فایل عمودی خود (MP4 با کدک H.264) را با **همین نام** جایگزین کنید؛ یا در `src/config.ts` مقدار `videoSrc` را تغییر دهید.
4. اگر فایل ویدیو در دسترس نباشد، سایت به‌طور خودکار **ریل اصلی اینستاگرام** را داخل گوشی بخش فیلم بارگذاری می‌کند.

## ۲) تصاویر
تمام تصاویر فعلی از **خود فرش واقعی داخل ویدیوی اصلی** استخراج شده‌اند: نمای کامل قالی در `original-carpet.webp`، حاشیه‌ی گل‌دار در `carpet-border.webp`، طاق و گل‌ها در `carpet-floral.webp`، و قاب‌های واقعی قندیل، اسب، درختان، سوارکاران و آنتونی شرلی در فایل‌های `panel-*.webp`.

نکته: فایل تصویری اصلی که در گفت‌وگو فرستادید در پوشه‌ی پروژه قابل دریافت نبود؛ برای همین نماها از همان ریل اینستاگرام استخراج شدند. اگر عکس اصلی با رزولوشن بالاتر را در اختیار دارید، برای وضوح بیشتر `src/assets/images/original-carpet.webp` را با عکس خود جایگزین کنید (به صورت WebP).

## ۳) انتشار در بهنس (Behance)
بهنس اجازه نمی‌دهد یک وب‌سایت شخصی داخل پروژه Embed شود؛ برای همین یک **«کیت بهنس»** داخل سایت ساخته شده است:

1. پایین سایت روی **Behance Kit** بزنید (یا به آدرس `#behance-kit` بروید).
2. کاور (۸۰۸×۶۳۲) و ۶ تصویر پروژه (عرض ۱۴۰۰ پیکسل، با کیفیت ۲× رتینا) را تکی یا یکجا به‌صورت ZIP دانلود کنید.
3. در بهنس: **Create a Project** ← تصاویر را به‌ترتیب آپلود کنید.
4. ویدیو: یا MP4 را با ماژول **Video** آپلود کنید، یا با **Embed Media** کد iframe اینستاگرام را که در همان صفحه آماده است کپی و جای‌گذاری کنید.
5. همکاران (کارگردان، طراح صدا، تولید تصویر و انیمیشن) را به‌عنوان Co-owner اضافه کنید.
6. بعد از انتشار، لینک پروژه را در `behanceUrl` داخل `src/config.ts` بگذارید تا دکمه‌ی «مشاهده در بهنس» در سایت ظاهر شود.
7. خود سایت را روی Netlify / Vercel / GitHub Pages منتشر کنید و لینکش را در توضیحات پروژه‌ی بهنس بگذارید.

## ۴) زبان
- دکمه‌ی **EN / فا** در منوی بالا (با انیمیشن تعویض زبان و راست‌چین کامل).
- لینک مستقیم نسخه‌ی فارسی: `?lang=fa` — همه‌ی متن‌ها در `src/i18n.tsx` قابل ویرایش‌اند.

## ۵) انتشار در GitHub Pages
این سایت روی GitHub Pages در یک زیرپوشه قرار می‌گیرد، نه در ریشه‌ی دامنه. برای همین `base` در `vite.config.ts` باید دقیقاً برابر نام مخزن باشد:

```ts
base: "/The-Carpet-of-A-Thousand-Tales/"
```

در GitHub، مسیر **Settings → Pages → Build and deployment** باید روی **Deploy from a branch** و پوشه‌ی **`/ (root)`** باشد. سپس کل محتوای پوشه‌ی `dist`، شامل `index.html` و `video/teaser.mp4`، باید در شاخه‌ی Pages آپلود شود. آپلود فقط کدهای `src` کافی نیست، چون GitHub Pages کد React را خودش نمی‌سازد.

آدرس نهایی باید به این شکل باشد:

`https://rezakhoshnoood.github.io/The-Carpet-of-A-Thousand-Tales/`

## ۶) ساخت نسخه‌ی نهایی
```bash
npm run build
```
خروجی: `dist/index.html` (همه‌چیز در یک فایل) + پوشه‌ی `dist/video/` برای ویدیو.

---

### English (short)
- **Video:** the provided Instagram reel is already included at `public/video/teaser.mp4`. Replace it with a higher-quality original file if available. The Instagram embed remains as a fallback.
- **Images:** visuals are real frames extracted from the reel, including the full carpet, its floral border, lamp, riders, trees, horse and portrait. Replace `src/assets/images/original-carpet.webp` with a higher-resolution original photograph when available.
- **Behance:** open `#behance-kit` → download the cover + 1400px images (or ZIP) → upload to Behance, add the MP4 or the generated Instagram iframe via *Embed Media*. Then set `behanceUrl` in `src/config.ts`.
- **Languages:** EN / FA toggle, or `?lang=fa`. Texts live in `src/i18n.tsx`.
