import React, { useMemo, useState } from "react";

const i18n = {
  zh: {
    langName: "中文",
    nav: { home: "首页", about: "关于我", services: "服务与报价", contact: "联系我" },
    hero: {
      title: "你好，我是 Shang Jinyi",
      subtitle:
        "自由职业者 / 接单中。擅长：产品设计、平面设计、翻译（中/英/德）、轻量级网站搭建。支持中文、英文、德文沟通。",
      ctaPrimary: "下载简历",
      ctaSecondary: "给我发邮件",
    },
    about: {
      title: "关于我",
      body:
        "我目前居住在德国，提供远程与本地服务。过往合作包括品牌升级、社交媒体物料、网站落地页与多语言翻译（中/英/德）。沟通以 Email/WhatsApp/微信为主，交付高效透明。",
      facts: [
        "可开发票 / 可签合同",
        "时区：CET/CEST（德国时间）",
        "工作日 24 小时内回复",
      ],
    },
    services: {
      title: "服务与报价",
      note: "以下为常用套餐，可按需定制。价格为含税参考价。",
      items: [
        {
          name: "品牌与平面设计",
          price: "€180 起/项目",
          features: ["Logo/名片/海报", "社媒模板", "2 次迭代修改"],
        },
        {
          name: "多语言翻译（中/英/德）",
          price: "€0.08 起/词",
          features: ["正式文书/简历", "市场与广告文案", "术语表可选"],
        },
        {
          name: "网站落地页（1–3屏）",
          price: "€260 起/站",
          features: ["响应式设计", "部署到 Vercel", "基础 SEO"],
        },
      ],
    },
    contact: {
      title: "联系我",
      desc:
        "欢迎介绍你的需求、预算范围与时间节点。我会在 24 小时内回复。也可直接邮件至：shangjinyi2233@gmail.com",
      form: {
        name: "你的名字",
        email: "邮箱",
        message: "项目需求/留言",
        send: "发送",
        success: "已提交，感谢你的联系！",
      },
    },
    footer: "© " + new Date().getFullYear() + " Shang Jinyi. 保留所有权利。",
  },
  en: {
    langName: "English",
    nav: { home: "Home", about: "About", services: "Services", contact: "Contact" },
    hero: {
      title: "Hi, I'm Shang Jinyi",
      subtitle:
        "Freelancer — open for work. Product/graphic design, CN/EN/DE translation, and lightweight websites.",
      ctaPrimary: "Download CV",
      ctaSecondary: "Email Me",
    },
    about: {
      title: "About",
      body:
        "Based in Germany. I support individuals and small teams with branding, print & social assets, landing pages, and CN/EN/DE translation. Clear scope and fast iteration.",
      facts: [
        "Invoice available / Contract ready",
        "Timezone: CET/CEST (Germany)",
        "Response within 24h on business days",
      ],
    },
    services: {
      title: "Services & Pricing",
      note: "Typical packages. Tailored quotes available. Prices are indicative incl. VAT.",
      items: [
        {
          name: "Branding & Graphic Design",
          price: "from €180 / project",
          features: ["Logo/Business card/Poster", "Social templates", "2 revision rounds"],
        },
        {
          name: "Translation (CN/EN/DE)",
          price: "from €0.08 / word",
          features: ["Formal docs / CV", "Marketing copy", "Optional glossary"],
        },
        {
          name: "Landing Page (1–3 sections)",
          price: "from €260 / site",
          features: ["Responsive", "Vercel deployment", "Basic SEO"],
        },
      ],
    },
    contact: {
      title: "Contact",
      desc:
        "Tell me about your project, budget, and timeline. I'll reply within 24h. Or email: shangjinyi2233@gmail.com",
      form: {
        name: "Your Name",
        email: "Email",
        message: "Project details / Message",
        send: "Send",
        success: "Thanks! Your message was sent.",
      },
    },
    footer: "© " + new Date().getFullYear() + " Shang Jinyi. All rights reserved.",
  },
  de: {
    langName: "Deutsch",
    nav: { home: "Start", about: "Über mich", services: "Leistungen", contact: "Kontakt" },
    hero: {
      title: "Hallo, ich bin Shang Jinyi",
      subtitle:
        "Freelancer – verfügbar. Produkt-/Grafikdesign, Übersetzungen (ZH/EN/DE) und leichte Websites.",
      ctaPrimary: "Lebenslauf herunterladen",
      ctaSecondary: "E-Mail senden",
    },
    about: {
      title: "Über mich",
      body:
        "Sitz in Deutschland. Ich unterstütze Einzelpersonen und kleine Teams bei Branding, Print & Social Assets, Landing Pages und Übersetzungen (ZH/EN/DE).",
      facts: [
        "Rechnung/Vertrag möglich",
        "Zeitzone: CET/CEST (Deutschland)",
        "Antwort innerhalb von 24 Std. an Werktagen",
      ],
    },
    services: {
      title: "Leistungen & Preise",
      note: "Typische Pakete. Individuelle Angebote verfügbar. Preise inkl. MwSt. als Richtwert.",
      items: [
        {
          name: "Branding & Grafikdesign",
          price: "ab €180 / Projekt",
          features: ["Logo/Visitenkarte/Poster", "Social Templates", "2 Korrekturen"],
        },
        {
          name: "Übersetzung (ZH/EN/DE)",
          price: "ab €0.08 / Wort",
          features: ["Formale Unterlagen / CV", "Marketing-Texte", "Optionales Glossar"],
        },
        {
          name: "Landingpage (1–3 Abschnitte)",
          price: "ab €260 / Seite",
          features: ["Responsive", "Vercel-Deployment", "Basis-SEO"],
        },
      ],
    },
    contact: {
      title: "Kontakt",
      desc:
        "Beschreibe kurz dein Projekt, Budget und Zeitplan. Antwort innerhalb von 24 Std. Oder per E‑Mail: shangjinyi2233@gmail.com",
      form: {
        name: "Dein Name",
        email: "E‑Mail",
        message: "Projekt / Nachricht",
        send: "Senden",
        success: "Danke! Nachricht gesendet.",
      },
    },
    footer: "© " + new Date().getFullYear() + " Shang Jinyi. Alle Rechte vorbehalten.",
  },
};

export default function App() {
  const [lang, setLang] = useState("zh");
  const t = useMemo(() => i18n[lang], [lang]);

  const CV_URL = "#"; // TODO: 替换为你的简历 PDF 链接（放到 /public 后可直接引用）
  const EMAIL = "mailto:shangjinyi2233@gmail.com";
  const FORMSPREE_ACTION = "https://formspree.io/f/yourFormId"; // TODO: 替换成你的 Formspree 表单地址

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 text-gray-800">
      <header className="sticky top-0 z-30 backdrop-blur bg-white/70 border-b">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#home" className="font-bold text-lg">Shang Jinyi</a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#home" className="hover:opacity-80">{t.nav.home}</a>
            <a href="#about" className="hover:opacity-80">{t.nav.about}</a>
            <a href="#services" className="hover:opacity-80">{t.nav.services}</a>
            <a href="#contact" className="hover:opacity-80">{t.nav.contact}</a>
          </nav>
          <div className="flex items-center gap-2">
            {Object.keys(i18n).map((code) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                className={`px-3 py-1 rounded-full text-sm border ${
                  lang === code ? "bg-gray-900 text-white" : "hover:bg-gray-100"
                }`}
                aria-pressed={lang === code}
              >
                {i18n[code].langName}
              </button>
            ))}
          </div>
        </div>
      </header>

      <section id="home" className="max-w-5xl mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-5 gap-8 items-center">
          <div className="md:col-span-3">
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">{t.hero.title}</h1>
            <p className="mt-4 text-gray-600 md:text-lg">{t.hero.subtitle}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={CV_URL} className="px-5 py-3 rounded-xl bg-gray-900 text-white hover:opacity-90" download>
                {t.hero.ctaPrimary}
              </a>
              <a href={EMAIL} className="px-5 py-3 rounded-xl border hover:bg-gray-50">
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="w-full aspect-square rounded-3xl bg-gradient-to-br from-gray-200 to-gray-100 flex items-center justify-center text-gray-500">
              <span className="text-sm">在这里放你的头像 / 作品拼图</span>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold">{t.about.title}</h2>
        <p className="mt-4 text-gray-700 leading-relaxed">{t.about.body}</p>
        <ul className="mt-4 grid md:grid-cols-3 gap-3">
          {t.about.facts.map((f, i) => (
            <li key={i} className="p-4 rounded-2xl border bg-white">✅ {f}</li>
          ))}
        </ul>
      </section>

      <section id="services" className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold">{t.services.title}</h2>
        <p className="mt-2 text-gray-600">{t.services.note}</p>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {t.services.items.map((s, i) => (
            <div key={i} className="rounded-2xl border bg-white p-6 flex flex-col">
              <h3 className="font-semibold text-lg">{s.name}</h3>
              <div className="text-2xl font-extrabold mt-2">{s.price}</div>
              <ul className="mt-4 space-y-2 text-sm text-gray-700">
                {s.features.map((f, j) => (
                  <li key={j}>• {f}</li>
                ))}
              </ul>
              <a href="#contact" className="mt-6 inline-block text-center px-4 py-2 rounded-xl border hover:bg-gray-50">
                {lang === "zh" ? "咨询此套餐" : lang === "en" ? "Ask about this" : "Anfragen"}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold">{t.contact.title}</h2>
        <p className="mt-2 text-gray-600">{t.contact.desc}</p>

        <form action={FORMSPREE_ACTION} method="POST" className="mt-6 grid gap-4 md:grid-cols-2"
          onSubmit={(e)=>{
            const form = e.currentTarget;
            const name = form.elements.namedItem('name')?.value?.trim();
            const email = form.elements.namedItem('email')?.value?.trim();
            const msg = form.elements.namedItem('message')?.value?.trim();
            if(!name || !email || !msg){
              e.preventDefault();
              alert(lang==='zh'? '请完整填写信息' : lang==='en'? 'Please complete the form' : 'Bitte alle Felder ausfüllen');
            }
          }}>
          <div className="flex flex-col gap-2">
            <label className="text-sm">{t.contact.form.name}</label>
            <input name="name" required className="px-3 py-3 rounded-xl border bg-white" placeholder="Lukas" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm">{t.contact.form.email}</label>
            <input name="email" type="email" required className="px-3 py-3 rounded-xl border bg-white" placeholder="you@example.com" />
          </div>
          <div className="md:col-span-2 flex flex-col gap-2">
            <label className="text-sm">{t.contact.form.message}</label>
            <textarea name="message" rows={5} required className="px-3 py-3 rounded-xl border bg-white" placeholder="项目背景 / 目标 / 预算范围 / 时间节点"></textarea>
          </div>
          <div className="md:col-span-2">
            <button className="px-5 py-3 rounded-xl bg-gray-900 text-white hover:opacity-90" type="submit">
              {t.contact.form.send}
            </button>
          </div>
        </form>
      </section>

      <footer className="border-t py-8 mt-8">
        <div className="max-w-5xl mx-auto px-4 text-sm text-gray-500">{t.footer}</div>
      </footer>
    </div>
  );
}
