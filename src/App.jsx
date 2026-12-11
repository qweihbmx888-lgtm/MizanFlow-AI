import React, { useMemo, useState } from "react";
import CreativeStudio from "./CreativeStudio.jsx";
import {
  Activity, ArrowDownLeft, ArrowUpRight, BadgeDollarSign, BarChart3, Image as ImageIcon,
  BookOpen, Bot, Check, ChevronLeft, CircleHelp, Clapperboard, Copy,
  FileText, Globe2, Lightbulb, Link2, LockKeyhole, Menu, Play,
  Rocket, Save, Settings, ShieldCheck, Sparkles, Target, TrendingUp,
  Video, WandSparkles, X, Youtube
} from "lucide-react";

const translations = {
  ar: {
    imageEditor: "استديو الصور", app: "MizanFlow AI", studio: "منصة صناع المحتوى الذكية", overview: "نظرة عامة",
    ideas: "مختبر الأفكار", coach: "مدرب الفيديو", titles: "العناوين والوصف",
    revenue: "مركز الأرباح", settings: "الإعدادات", connect: "ربط قناة YouTube",
    notConnected: "القناة غير متصلة", realData: "لا توجد بيانات قناة بعد",
    connectHint: "اربط قناتك لاحقاً لعرض بياناتك الحقيقية بعد إعداد OAuth الرسمي.",
    welcome: "حوّل محتواك إلى نمو مدروس", subtitle: "أدوات عملية تساعدك على تحسين المحتوى واكتشاف فرص دخل جديدة.",
    start: "ابدأ بمساعد الذكاء الاصطناعي", aiReady: "مساعد الذكاء الاصطناعي",
    aiMissing: "أضف مفتاح Gemini في الإعدادات لتفعيل المساعد.",
    channel: "القناة", views: "المشاهدات", subs: "المشتركون", earnings: "الأرباح",
    waiting: "بانتظار ربط القناة", noStats: "لا نعرض أرقاماً تجريبية. ستظهر بياناتك هنا بعد الربط.",
    quick: "ابدأ من هنا", quickHint: "اختر المهمة التي تحتاجها الآن",
    ideaTitle: "اكتشف فكرة محتوى", ideaDesc: "أفكار مصممة لجمهورك وهدف قناتك.",
    auditTitle: "راجع فكرة فيديو", auditDesc: "تقييم الوعد، البداية، الوضوح وقابلية الاحتفاظ.",
    titleTitle: "حسّن العنوان والوصف", titleDesc: "اقتراحات قابلة للاختبار وليست وعوداً بالمشاهدات.",
    moneyTitle: "احسب فرص دخلك", moneyDesc: "قدّر الإعلانات والرعايات ومصادر الدخل الأخرى.",
    create: "إنشاء أفكار", topic: "ما المجال أو الموضوع الذي تصنع محتوى عنه؟",
    audience: "من جمهورك المستهدف؟", goal: "ما هدف الفيديو؟", goalGrow: "زيادة المشاهدات",
    goalSubs: "زيادة المشتركين", goalSales: "زيادة المبيعات", goalTrust: "بناء الثقة",
    generate: "حلّل باستخدام Gemini", working: "يعمل الآن...", result: "النتيجة",
    topicPlaceholder: "مثلاً: تعليم الإنجليزية للمبتدئين", audiencePlaceholder: "مثلاً: شباب عرب من 18 إلى 30 سنة",
    videoName: "عنوان الفيديو الحالي أو فكرته", hook: "ماذا سيقول الفيديو في أول 5–15 ثانية؟",
    script: "ملخص النص أو محتوى الفيديو", videoNamePh: "اكتب عنواناً مبدئياً", hookPh: "اكتب المقدمة كما ستقولها",
    scriptPh: "الصق النص أو اكتب ملخصاً. لا تضع رابطاً خاصاً أو كلمة مرور.",
    audit: "حلّل الفيديو", titleInput: "موضوع الفيديو", titleInputPh: "مثلاً: 5 أخطاء تمنعك من تعلم الإنجليزية",
    titleStyle: "أسلوب العنوان", styleCurious: "فضولي", styleDirect: "مباشر", styleSearch: "مناسب للبحث",
    buildPack: "أنشئ حزمة النشر", viewsInput: "المشاهدات الشهرية", rpmInput: "RPM بالدولار لكل 1000 مشاهدة",
    sponsorInput: "دخل الرعايات الشهري ($)", otherInput: "مصادر دخل أخرى ($)", calculate: "احسب التقدير",
    estimate: "إجمالي الدخل التقديري", adEstimate: "تقدير الإعلانات", otherIncome: "الرعايات والدخل الآخر",
    estimateNote: "هذا تقدير حسابي مبني على الأرقام التي أدخلتها، وليس بيانات YouTube أو وعداً بالدخل.",
    setup: "إعداد المساعد", apiKey: "مفتاح Gemini API", saveKey: "حفظ لهذا التبويب",
    removeKey: "حذف المفتاح", keyHint: "أدخل المفتاح داخل جهازك فقط. لا ترسله في المحادثة ولا تضعه في GitHub.",
    keySecurity: "وضع تجريبي: المفتاح يُستخدم من المتصفح مباشرة ويظل في ذاكرة هذا التبويب. لا تستخدم مفتاحاً إنتاجياً أو تنشر هذا الإصدار للعامة قبل نقل الاتصال إلى خادم آمن.",
    keySaved: "تم حفظ المفتاح في هذا التبويب", keyRemoved: "تم حذف المفتاح من هذا التبويب",
    noKey: "أضف مفتاح Gemini أولاً من الإعدادات.", error: "تعذر إكمال الطلب",
    navSoon: "قريباً", official: "مستقل وغير تابع لـ YouTube أو Google.",
    privacy: "لا نطلب كلمة مرور Google. ربط القناة الرسمي غير مفعّل في هذه النسخة.",
    language: "English", back: "العودة", copy: "نسخ النتيجة", copied: "تم النسخ",
    saved: "محفوظ محلياً", noResult: "ستظهر النتيجة هنا بعد تنفيذ التحليل.",
    revenueInfo: "أدخل أرقامك أنت. اترك أي خانة لا تنطبق عليك بصفر.",
    menu: "القائمة", aiPowered: "مدعوم بالذكاء الاصطناعي", manual: "إدخال يدوي",
  },
  en: {
    imageEditor: "Creative Studio", app: "MizanFlow AI", studio: "Creator Intelligence Studio", overview: "Overview",
    ideas: "Idea Lab", coach: "Video Coach", titles: "Titles & Description",
    revenue: "Revenue Center", settings: "Settings", connect: "Connect YouTube",
    notConnected: "Channel not connected", realData: "No channel data yet",
    connectHint: "Connect your channel later after official OAuth setup to show your real data.",
    welcome: "Turn content into measurable growth", subtitle: "Practical tools to improve content and discover new income opportunities.",
    start: "Open AI assistant", aiReady: "AI assistant",
    aiMissing: "Add your Gemini key in Settings to enable the assistant.",
    channel: "Channel", views: "Views", subs: "Subscribers", earnings: "Earnings",
    waiting: "Waiting for channel connection", noStats: "No sample numbers here. Your real data will appear after connection.",
    quick: "Start here", quickHint: "Choose the task you need now",
    ideaTitle: "Find a content idea", ideaDesc: "Ideas shaped for your audience and channel goal.",
    auditTitle: "Review a video concept", auditDesc: "Assess promise, opening, clarity and retention potential.",
    titleTitle: "Improve title & description", titleDesc: "Testable suggestions, not promises of views.",
    moneyTitle: "Estimate income opportunities", moneyDesc: "Estimate ads, sponsorships and other income.",
    create: "Generate ideas", topic: "What topic or niche do you create in?",
    audience: "Who is your target audience?", goal: "What is the video's goal?", goalGrow: "More views",
    goalSubs: "More subscribers", goalSales: "More sales", goalTrust: "Build trust",
    generate: "Analyze with Gemini", working: "Working...", result: "Result",
    topicPlaceholder: "e.g. Teaching English to beginners", audiencePlaceholder: "e.g. Arabic-speaking adults aged 18–30",
    videoName: "Current video title or concept", hook: "What will you say in the first 5–15 seconds?",
    script: "Script summary or video content", videoNamePh: "Enter a draft title", hookPh: "Write your opening as you plan to say it",
    scriptPh: "Paste a transcript or summary. Do not include private links or passwords.",
    audit: "Audit this concept", titleInput: "Video topic", titleInputPh: "e.g. 5 mistakes stopping you from learning English",
    titleStyle: "Title style", styleCurious: "Curiosity", styleDirect: "Direct", styleSearch: "Search-focused",
    buildPack: "Create publishing pack", viewsInput: "Monthly views", rpmInput: "RPM in USD per 1,000 views",
    sponsorInput: "Monthly sponsorship income ($)", otherInput: "Other monthly income ($)", calculate: "Calculate estimate",
    estimate: "Estimated total income", adEstimate: "Estimated ads", otherIncome: "Sponsorships & other",
    estimateNote: "A calculation based on your inputs, not YouTube data or an income guarantee.",
    setup: "Assistant setup", apiKey: "Gemini API key", saveKey: "Save for this tab",
    removeKey: "Remove key", keyHint: "Enter your key on your device only. Never send it in chat or commit it to GitHub.",
    keySecurity: "Prototype mode: the key is used directly by this browser and remains in this tab's session memory. Do not use a production key or publish this build publicly until the API call is moved behind a secure server.",
    keySaved: "Key saved for this tab", keyRemoved: "Key removed from this tab",
    noKey: "Add a Gemini key in Settings first.", error: "Request failed",
    navSoon: "Coming soon", official: "Independent product, not affiliated with YouTube or Google.",
    privacy: "We never ask for your Google password. Official channel connection is not enabled in this build.",
    language: "العربية", back: "Back", copy: "Copy result", copied: "Copied",
    saved: "Saved locally", noResult: "Your result will appear here after analysis.",
    revenueInfo: "Enter your own numbers. Leave any field that does not apply as zero.",
    menu: "Menu", aiPowered: "AI powered", manual: "Manual input",
  }
};

const navigation = [
  ["overview", Activity], ["ideas", Lightbulb], ["coach", Video],
  ["titles", FileText], ["revenue", BadgeDollarSign], ["imageEditor", ImageIcon], ["settings", Settings]
];

async function askGemini(apiKey, prompt) {
  const response = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
    body: JSON.stringify({
      model: "gemini-3.5-flash-lite",
      input: prompt,
      generation_config: { temperature: 0.7, max_output_tokens: 1300 }
    })
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload?.error?.message || `Gemini API error (${response.status})`);
  const text = typeof payload?.output_text === "string" ? payload.output_text.trim() : "";
  if (!text) throw new Error("The model returned an empty response.");
  return text;
}

function Field({ label, value, onChange, placeholder, multiline = false, type = "text", min }) {
  const Tag = multiline ? "textarea" : "input";
  return <label className="field"><span>{label}</span><Tag type={multiline ? undefined : type} min={min} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder || ""} rows={multiline ? 5 : undefined} /></label>;
}

function App() {
  const [lang, setLang] = useState("ar");
  const t = translations[lang];
  const rtl = lang === "ar";
  const [view, setView] = useState("overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [apiKey, setApiKey] = useState(() => sessionStorage.getItem("mizan_gemini_key") || "");
  const [keyDraft, setKeyDraft] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState("");
  const [topic, setTopic] = useState("");
  const [audience, setAudience] = useState("");
  const [goal, setGoal] = useState("growth");
  const [videoName, setVideoName] = useState("");
  const [hook, setHook] = useState("");
  const [script, setScript] = useState("");
  const [titleTopic, setTitleTopic] = useState("");
  const [titleStyle, setTitleStyle] = useState("curious");
  const [views, setViews] = useState("0");
  const [rpm, setRpm] = useState("0");
  const [sponsors, setSponsors] = useState("0");
  const [other, setOther] = useState("0");
  const [calculated, setCalculated] = useState(false);

  const income = useMemo(() => {
    const ads = Math.max(0, Number(views) || 0) / 1000 * Math.max(0, Number(rpm) || 0);
    const extra = Math.max(0, Number(sponsors) || 0) + Math.max(0, Number(other) || 0);
    return { ads, extra, total: ads + extra };
  }, [views, rpm, sponsors, other]);

  async function run(prompt) {
    if (!apiKey) {
      setNotice(t.noKey);
      setView("settings");
      return;
    }
    setBusy(true);
    setNotice("");
    setResult("");
    try {
      const output = await askGemini(apiKey, prompt);
      setResult(output);
    } catch (error) {
      setNotice(`${t.error}: ${error.message}`);
    } finally {
      setBusy(false);
    }
  }

  function generateIdeas() {
    run(`You are an experienced YouTube creator strategist. Reply in ${rtl ? "Arabic" : "English"}. Give 5 original video ideas for this niche: ${topic}. Target audience: ${audience}. Goal: ${goal}. For each idea include a clear viewer promise, a strong opening hook, a suggested format, and why this audience may care. Avoid fake trend claims and guaranteed views. Make the advice practical and specific.`);
  }
  function auditVideo() {
    run(`Act as a rigorous YouTube video development coach. Reply in ${rtl ? "Arabic" : "English"}. Assess this concept using only the supplied information. Title/concept: ${videoName}. Opening 5-15 seconds: ${hook}. Script or summary: ${script}. Give: overall concept score out of 10 with clear caveat, strengths, weaknesses, opening rewrite, retention risks, suggested structure, and 3 concrete improvements before recording. Do not claim to predict views or actual retention.`);
  }
  function makeTitlePack() {
    run(`You are a YouTube packaging editor. Reply in ${rtl ? "Arabic" : "English"}. Topic: ${titleTopic}. Desired title approach: ${titleStyle}. Create 8 distinct title options, explain briefly what each promises, choose the strongest 2 for testing, write a concise description, and suggest relevant search phrases and hashtags. Be accurate, avoid clickbait, false claims, and guaranteed performance.`);
  }

  const money = value => new Intl.NumberFormat(lang === "ar" ? "ar" : "en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(value);
  const nav = (id) => { setView(id); setMobileOpen(false); setResult(""); setNotice(""); };

  function saveKey() {
    const value = keyDraft.trim();
    if (!value) { setNotice(t.noKey); return; }
    sessionStorage.setItem("mizan_gemini_key", value);
    setApiKey(value);
    setKeyDraft("");
    setNotice(t.keySaved);
  }
  function removeKey() {
    sessionStorage.removeItem("mizan_gemini_key");
    setApiKey("");
    setKeyDraft("");
    setNotice(t.keyRemoved);
  }

  const pageTitle = t[view];
  return <div className={`app-shell ${rtl ? "rtl" : "ltr"}`} dir={rtl ? "rtl" : "ltr"}>
    {mobileOpen && <button className="scrim" aria-label="Close menu" onClick={() => setMobileOpen(false)} />}
    <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
      <div className="brand"><div className="brand-mark"><Sparkles size={21} /></div><div><strong>{t.app}</strong><small>{t.studio}</small></div><button className="icon-btn mobile-close" onClick={() => setMobileOpen(false)}><X size={18} /></button></div>
      <div className="channel-card">
        <div className="channel-icon"><Youtube size={22} /></div>
        <div className="channel-text"><strong>{t.notConnected}</strong><small>{t.realData}</small></div>
        <span className="status-dot" />
      </div>
      <nav className="nav-list" aria-label={t.menu}>
        <div className="nav-label">{t.menu}</div>
        {navigation.map(([id, Icon]) => <button key={id} className={`nav-item ${view === id ? "active" : ""}`} onClick={() => nav(id)}><Icon size={18} /><span>{t[id]}</span>{id === "overview" && <span className="nav-accent" />}</button>)}
      </nav>
      <div className="sidebar-bottom"><div className="secure-note"><ShieldCheck size={16} /><span>{t.official}</span></div><p>{t.privacy}</p></div>
    </aside>

    <main className="main-area">
      <header className="topbar">
        <div className="top-left"><button className="icon-btn mobile-menu" onClick={() => setMobileOpen(true)}><Menu size={20} /></button><div className="crumb"><span>{t.studio}</span><ChevronLeft size={14} /><strong>{pageTitle}</strong></div></div>
        <div className="top-actions"><span className={`ai-status ${apiKey ? "ready" : ""}`}><span />{apiKey ? t.aiReady : t.aiMissing}</span><button className="language-btn" onClick={() => setLang(lang === "ar" ? "en" : "ar")}><Globe2 size={16} />{t.language}</button></div>
      </header>

      <div className="content">
        {view === "overview" && <>
          <section className="hero">
            <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-pulse" />MIZANFLOW  /  CREATOR INTELLIGENCE</div><h1>{t.welcome}</h1><p>{t.subtitle}</p><button className="primary-btn" onClick={() => nav("ideas")}><Sparkles size={17} />{t.start}<ArrowUpRight size={16} /></button></div>
            <div className="hero-art"><div className="orb orb-one" /><div className="orb orb-two" /><div className="hero-ring ring-one" /><div className="hero-ring ring-two" /><div className="hero-center"><Play size={30} fill="currentColor" /></div><div className="float-card float-growth"><TrendingUp size={17} /><span>Creator Growth</span></div><div className="float-card float-ai"><WandSparkles size={17} /><span>AI Assistant</span></div></div>
          </section>

          <section className="metrics-grid">
            {[[Youtube,t.channel],[EyeIcon,t.views],[UsersIcon,t.subs],[BadgeDollarSign,t.earnings]].map(([Icon,label]) => <div className="metric-card" key={label}><div className="metric-top"><span>{label}</span><Icon size={18} /></div><strong className="metric-empty">—</strong><small>{t.waiting}</small></div>)}
          </section>
          <div className="section-heading"><div><h2>{t.quick}</h2><p>{t.quickHint}</p></div><span className="small-tag">{t.aiPowered}</span></div>
          <section className="quick-grid">
            <button className="quick-card" onClick={() => nav("ideas")}><div className="quick-icon violet"><Lightbulb size={21} /></div><strong>{t.ideaTitle}</strong><p>{t.ideaDesc}</p><span className="card-link">{t.create}<ArrowUpLeft size={15} /></span></button>
            <button className="quick-card" onClick={() => nav("coach")}><div className="quick-icon blue"><Video size={21} /></div><strong>{t.auditTitle}</strong><p>{t.auditDesc}</p><span className="card-link">{t.audit}<ArrowUpLeft size={15} /></span></button>
            <button className="quick-card" onClick={() => nav("titles")}><div className="quick-icon amber"><FileText size={21} /></div><strong>{t.titleTitle}</strong><p>{t.titleDesc}</p><span className="card-link">{t.buildPack}<ArrowUpLeft size={15} /></span></button>
            <button className="quick-card" onClick={() => nav("revenue")}><div className="quick-icon green"><BadgeDollarSign size={21} /></div><strong>{t.moneyTitle}</strong><p>{t.moneyDesc}</p><span className="card-link">{t.calculate}<ArrowUpLeft size={15} /></span></button>
          </section>
          <section className="empty-channel"><div className="empty-icon"><Link2 size={23} /></div><div><strong>{t.notConnected}</strong><p>{t.noStats}</p></div><button className="secondary-btn" onClick={() => setNotice(t.connectHint)}>{t.connect}<ArrowDownLeft size={15} /></button></section>
          {notice && <div className="notice" role="status">{notice}</div>}
        </>}

        {view === "ideas" && <ToolPage icon={<Lightbulb size={22}/>} title={t.ideaTitle} description={t.ideaDesc} tag={t.aiPowered}>
          <div className="form-grid"><Field label={t.topic} value={topic} onChange={setTopic} placeholder={t.topicPlaceholder}/><Field label={t.audience} value={audience} onChange={setAudience} placeholder={t.audiencePlaceholder}/></div>
          <label className="field"><span>{t.goal}</span><select value={goal} onChange={e => setGoal(e.target.value)}><option value="growth">{t.goalGrow}</option><option value="subscribers">{t.goalSubs}</option><option value="sales">{t.goalSales}</option><option value="trust">{t.goalTrust}</option></select></label>
          <button className="primary-btn action-btn" disabled={busy || !topic.trim()} onClick={generateIdeas}><Sparkles size={17}/>{busy ? t.working : t.generate}</button>
        </ToolPage>}

        {view === "coach" && <ToolPage icon={<Video size={22}/>} title={t.auditTitle} description={t.auditDesc} tag={t.aiPowered}>
          <Field label={t.videoName} value={videoName} onChange={setVideoName} placeholder={t.videoNamePh}/>
          <Field label={t.hook} value={hook} onChange={setHook} placeholder={t.hookPh} multiline/>
          <Field label={t.script} value={script} onChange={setScript} placeholder={t.scriptPh} multiline/>
          <p className="helper-line"><ShieldCheck size={15}/>{rtl ? "التحليل يعتمد على النص الذي تدخله فقط، ولا يقرأ أداء فيديو منشور." : "This review uses only the text you provide; it does not read published video performance."}</p>
          <button className="primary-btn action-btn" disabled={busy || !videoName.trim()} onClick={auditVideo}><Sparkles size={17}/>{busy ? t.working : t.audit}</button>
        </ToolPage>}

        {view === "titles" && <ToolPage icon={<FileText size={22}/>} title={t.titleTitle} description={t.titleDesc} tag={t.aiPowered}>
          <Field label={t.titleInput} value={titleTopic} onChange={setTitleTopic} placeholder={t.titleInputPh}/>
          <label className="field"><span>{t.titleStyle}</span><select value={titleStyle} onChange={e => setTitleStyle(e.target.value)}><option value="curious">{t.styleCurious}</option><option value="direct">{t.styleDirect}</option><option value="search">{t.styleSearch}</option></select></label>
          <button className="primary-btn action-btn" disabled={busy || !titleTopic.trim()} onClick={makeTitlePack}><WandSparkles size={17}/>{busy ? t.working : t.buildPack}</button>
        </ToolPage>}

        {view === "revenue" && <ToolPage icon={<BadgeDollarSign size={22}/>} title={t.moneyTitle} description={t.moneyDesc} tag={t.manual}>
          <p className="helper-line"><CircleHelp size={15}/>{t.revenueInfo}</p>
          <div className="form-grid"><Field type="number" min="0" label={t.viewsInput} value={views} onChange={v => {setViews(v);setCalculated(false);}}/><Field type="number" min="0" label={t.rpmInput} value={rpm} onChange={v => {setRpm(v);setCalculated(false);}}/><Field type="number" min="0" label={t.sponsorInput} value={sponsors} onChange={v => {setSponsors(v);setCalculated(false);}}/><Field type="number" min="0" label={t.otherInput} value={other} onChange={v => {setOther(v);setCalculated(false);}}/></div>
          <button className="primary-btn action-btn" onClick={() => setCalculated(true)}><BarChart3 size={17}/>{t.calculate}</button>
          {calculated && <div className="income-result"><small>{t.estimate}</small><strong>{money(income.total)}</strong><div className="income-breakdown"><span>{t.adEstimate}<b>{money(income.ads)}</b></span><span>{t.otherIncome}<b>{money(income.extra)}</b></span></div><p>{t.estimateNote}</p></div>}
        </ToolPage>}

        {view === "imageEditor" && <CreativeStudio lang={lang} apiKey={apiKey} />}

        {view === "settings" && <ToolPage icon={<Settings size={22}/>} title={t.setup} description={t.keyHint} tag="GEMINI API">
          <Field type="password" label={t.apiKey} value={keyDraft} onChange={setKeyDraft} placeholder="Paste your Gemini API key" />
          <div className="settings-actions"><button className="primary-btn" onClick={saveKey}><Save size={16}/>{t.saveKey}</button><button className="secondary-btn danger-btn" onClick={removeKey}><X size={16}/>{t.removeKey}</button></div>
          <div className="security-box"><LockKeyhole size={18}/><p>{t.keySecurity}</p></div>
          <div className="connection-state"><span className={apiKey ? "connected" : ""} />{apiKey ? (rtl ? "المفتاح موجود في هذا التبويب" : "Key present in this tab") : (rtl ? "لم تتم إضافة مفتاح" : "No key added")}</div>
        </ToolPage>}

        {(notice || result || ["ideas","coach","titles"].includes(view)) && view !== "overview" && view !== "settings" && view !== "revenue" && <section className="result-card"><div className="result-heading"><div><span className="result-spark"><Sparkles size={16}/></span><strong>{t.result}</strong></div>{result && <button className="copy-btn" onClick={() => {navigator.clipboard?.writeText(result);setNotice(t.copied);}}><Copy size={15}/>{t.copy}</button>}</div>{notice && <div className="notice error-notice">{notice}</div>}{result ? <div className="result-text">{result}</div> : !notice && <p className="result-placeholder">{t.noResult}</p>}</section>}
        {notice && view === "settings" && <div className="notice">{notice}</div>}
        {view === "revenue" && notice && <div className="notice">{notice}</div>}
        <footer className="footer"><span>{t.official}</span><span>© 2026 MizanFlow</span></footer>
      </div>
    </main>
  </div>;
}

function ToolPage({ icon, title, description, tag, children }) {
  return <><section className="page-intro"><div className="page-icon">{icon}</div><div><div className="eyebrow">MIZANFLOW WORKSPACE</div><h1>{title}</h1><p>{description}</p></div><span className="small-tag">{tag}</span></section><section className="tool-panel">{children}</section></>;
}
function EyeIcon(props) { return <Activity {...props}/>; }
function UsersIcon(props) { return <Target {...props}/>; }
function ArrowUpLeft(props) { return <ArrowUpRight {...props}/>; }

export default App;