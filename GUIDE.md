# قالی هزار داستان — The Carpet of a Thousand Tales

راهنمای سریع سایت دوزبانه (فارسی / انگلیسی)

---

## ۱) قرار دادن ویدیو داخل سایت
1. فایل `public/video/teaser.mp4` در حال حاضر داخل مخزن نیست؛ تا وقتی ویدیو اضافه نشود، بخش «فیلم» تلاش می‌کند ریل اینستاگرام را به‌عنوان جایگزین نمایش دهد.
2. برای افزودن ویدیو، یک فایل عمودی MP4 با کدک H.264 در مسیر `public/video/teaser.mp4` قرار دهید. این فایل همراه سایت منتشر خواهد شد.
3. در صورت استفاده از نشانی مستقیم یک MP4 دیگر، مقدار `videoSrc` را در `src/config.ts` تغییر دهید.
4. گوشی بخش اول سایت پیش‌نمایشی متحرک از فریم‌های واقعی همان قالی را نشان می‌دهد.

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
سایت با GitHub Actions ساخته و منتشر می‌شود. فایل `.github/workflows/deploy.yml` با هر بار push به `main`، وابستگی‌ها را نصب می‌کند، `npm run build` را اجرا می‌کند و محتوای `dist` را در Pages منتشر می‌کند. در اولین راه‌اندازی، در GitHub به **Settings → Pages → Build and deployment → Source** بروید و **GitHub Actions** را انتخاب کنید. انتشار فقط سورس `src` کافی نیست؛ مرورگر به خروجی build نیاز دارد.

`base` در `vite.config.ts` باید با نام مخزن هماهنگ باشد:

```ts
base: "/The-Carpet-of-A-Thousand-Tales/"
```

آدرس سایت:

`https://rezakhoshnoood.github.io/The-Carpet-of-A-Thousand-Tales/`

## ۶) ساخت نسخه‌ی نهایی
```bash
npm ci
npm run build
```
خروجی در `dist/` ساخته می‌شود. برای انتشار خودکار، نیازی به commit کردن این پوشه نیست؛ GitHub Actions آن را می‌سازد و منتشر می‌کند.

---

### English (short)
- **Video:** `public/video/teaser.mp4` is not included in the repository. Add your own MP4 there; otherwise the site falls back to the Instagram embed.
- **Images:** visuals are real frames extracted from the reel, including the full carpet, its floral border, lamp, riders, trees, horse and portrait. Replace `src/assets/images/original-carpet.webp` with a higher-resolution original photograph when available.
- **Behance:** open `#behance-kit` → download the cover + 1400px images (or ZIP) → upload to Behance, add the MP4 or the generated Instagram iframe via *Embed Media*. Then set `behanceUrl` in `src/config.ts`.
- **Languages:** EN / FA toggle, or `?lang=fa`. Texts live in `src/i18n.tsx`.
