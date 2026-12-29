# نظام حسابات الدكتور محمد

نظام Next.js عربي وإداري لإدارة العقارات والإيجارات والحسابات والديون والأقساط.

## التشغيل المحلي

```bash
npm install
cp .env.example .env.local
createdb dr_mohmaad
psql dr_mohmaad -f db/schema.sql
npm run dev
```

افتح `http://localhost:3000`، وتحقق من قاعدة البيانات عبر `/api/health`.
