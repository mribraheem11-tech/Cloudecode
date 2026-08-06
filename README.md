# Khalid's Menswear Boutique

متجر عربي احترافي ومتجاوب لخالد للخياطة الرجالية، مبني باستخدام TanStack Start وReact، ومتصل بواجهة Shopify Storefront API.

## أبرز المزايا

- واجهة عربية كاملة واتجاه RTL.
- تصميم فاخر ومتجاوب للجوال والكمبيوتر.
- تصفح المنتجات والبحث والتصفية حسب الفئة.
- صفحة منتج بمعرض صور، خيارات، كمية، وتوفر المخزون.
- سلة Shopify مستمرة مع انتقال آمن إلى صفحة الدفع.
- نموذج مقاسات للتفصيل الخاص مع حفظ محلي وإرسال عبر واتساب.
- تحسينات SEO وبيانات Schema للمتجر والمنتجات.
- صفحات خصوصية وشروط، حالات خطأ عربية، ودعم سهولة الوصول.

## الإعداد

1. انسخ ملف البيئة:

```sh
cp .env.example .env.local
```

2. حدّث بيانات Shopify ورقم واتساب داخل `.env.local`.

3. ثبّت الحزم وشغّل المشروع:

```sh
npm install
npm run dev
```

## الفحص والإنتاج

```sh
npm run lint
npm run build
npm run preview
```

## النشر

تم تجهيز المشروع للنشر على **Cloudflare Workers** وربطه بنطاق DigitalPlat FreeDomain:

```sh
npm install
npm run deploy
```

- إعداد Cloudflare: `wrangler.jsonc`
- النشر التلقائي: `.github/workflows/deploy-cloudflare.yml`
- دليل عربي كامل: `DEPLOYMENT_GUIDE_AR.md`
- يدعم التثبيت كتطبيق PWA على الهاتف والكمبيوتر.
