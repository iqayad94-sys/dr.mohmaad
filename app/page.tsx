const sections = [
  ["العقارات", "إدارة العمارات والطوابق والشقق"],
  ["الإيجارات", "العقود والدفعات والاستحقاقات"],
  ["الوارد والصرف", "تتبع كل حركة مالية"],
  ["الديون والأقساط", "المتابعة والمستحقات"],
  ["التقارير", "الميزانيات والأرصدة والسجلات"]
];

export default function Page() {
  return (
    <main style={{ direction: "rtl", maxWidth: 1100, margin: "auto", padding: 24, fontFamily: "Tahoma, sans-serif" }}>
      <h1>نظام حسابات الدكتور محمد</h1>
      <p>لوحة التحكم الرئيسية - النسخة الأولى</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginTop: 24 }}>
        {sections.map(([title, description]) => (
          <article key={title} style={{ border: "1px solid #ddd", borderRadius: 12, padding: 18 }}>
            <h2 style={{ fontSize: 20 }}>{title}</h2>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
