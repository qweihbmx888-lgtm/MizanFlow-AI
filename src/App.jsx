import React, { useMemo, useState } from "react";
import { Activity, BarChart3, Bell, Bot, ChevronDown, CircleDollarSign, Compass, Crown, FileVideo, Globe2, HelpCircle, Home, Lightbulb, Menu, MessageSquareText, Play, Search, Settings2, ShieldCheck, Sparkles, Target, TrendingUp, Upload, Video, WandSparkles, X, Youtube } from "lucide-react";

const nav = [
  { section: "الرئيسية" },
  { label: "نظرة عامة", icon: Home, id: "overview" },
  { label: "تحليل القناة", icon: BarChart3, id: "analytics" },
  { label: "مركز الأرباح", icon: CircleDollarSign, id: "revenue" },
  { section: "أدوات النمو" },
  { label: "تحليل الفيديو", icon: FileVideo, id: "audit" },
  { label: "أفكار المحتوى", icon: Lightbulb, id: "ideas" },
  { label: "المنافسون", icon: Target, id: "competitors" },
  { label: "مساعد الذكاء", icon: Bot, id: "assistant" },
];
const copy = {
  ar: {overview:"نظرة عامة", hello:"مساحة عملك لنمو القناة", connect:"اربط قناتك للبدء", connectDesc:"اعرض بيانات قناتك الحقيقية بأمان عبر تسجيل Google الرسمي. لن نطلب كلمة مرورك أبداً.", connectBtn:"ربط قناة YouTube", later:"استكشف الأدوات أولاً", stats:"مؤشرات القناة", views:"المشاهدات", subs:"المشتركون", watch:"ساعات المشاهدة", income:"الأرباح المقدّرة", noData:"بانتظار ربط القناة", tools:"أدوات تساعدك على النمو", toolsDesc:"ابدأ بتحسين محتواك حتى قبل ربط القناة.", audit:"فحص الفيديو قبل النشر", auditDesc:"راجع البداية والإيقاع والصوت قبل أن تنشر.", ideas:"مولّد أفكار المحتوى", ideasDesc:"حوّل مجال قناتك إلى أفكار قابلة للتنفيذ.", revenue:"خطة تنمية الأرباح", revenueDesc:"اكتشف مصادر دخل مناسبة لجمهورك.", competitors:"مقارنة المنافسين", competitorsDesc:"حلّل القنوات العامة واستلهم فرصاً جديدة.", open:"افتح الأداة", status:"غير متصل", search:"ابحث في الاستديو...", notifications:"الإشعارات", workspace:"مساحة العمل", independent:"أداة مستقلة — غير تابعة لـ YouTube أو Google", preview:"هذه نسخة أولية. لا توجد بيانات قناة أو أرباح معروضة قبل الربط الفعلي.", welcome:"مرحباً بك في MizanFlow", welcomeDesc:"استديو نمو يساعدك على اتخاذ قرارات أفضل لمحتواك ودخلك.", start:"ابدأ الآن", language:"English", footer:"نبني قراراتك على بيانات حقيقية، لا أرقام تجريبية."},
  en: {overview:"Overview", hello:"Your channel growth workspace", connect:"Connect your channel to begin", connectDesc:"See your real channel data securely through official Google sign-in. We will never ask for your password.", connectBtn:"Connect YouTube channel", later:"Explore tools first", stats:"Channel metrics", views:"Views", subs:"Subscribers", watch:"Watch hours", income:"Estimated revenue", noData:"Waiting for channel connection", tools:"Tools to help you grow", toolsDesc:"Start improving your content even before connecting your channel.", audit:"Pre-publish video audit", auditDesc:"Review your hook, pacing and audio before publishing.", ideas:"Content idea studio", ideasDesc:"Turn your channel niche into actionable ideas.", revenue:"Revenue growth plan", revenueDesc:"Explore income streams that fit your audience.", competitors:"Competitor insights", competitorsDesc:"Study public channels and discover new opportunities.", open:"Open tool", status:"Not connected", search:"Search studio...", notifications:"Notifications", workspace:"Workspace", independent:"Independent product — not affiliated with YouTube or Google", preview:"Early preview. No channel or revenue data is shown until a real connection is available.", welcome:"Welcome to MizanFlow", welcomeDesc:"A growth studio to help you make better content and revenue decisions.", start:"Get started", language:"العربية", footer:"Decisions built on real data, never demo numbers."}
};
function App(){
 const [lang,setLang]=useState("ar"); const [active,setActive]=useState("overview"); const [mobile,setMobile]=useState(false); const [connected,setConnected]=useState(false);
 const t=copy[lang]; const rtl=lang==="ar";
 const tools=useMemo(()=>[
  {id:"audit",icon:FileVideo,title:t.audit,desc:t.auditDesc,tag:rtl?"قبل النشر":"Pre-publish"},
  {id:"ideas",icon:Lightbulb,title:t.ideas,desc:t.ideasDesc,tag:rtl?"تخطيط":"Planning"},
  {id:"revenue",icon:CircleDollarSign,title:t.revenue,desc:t.revenueDesc,tag:rtl?"الدخل":"Revenue"},
  {id:"competitors",icon:Target,title:t.competitors,desc:t.competitorsDesc,tag:rtl?"بحث":"Research"}
 ],[t,rtl]);
 const title=nav.find(n=>n.id===active)?.label || t.overview;
 return <div className={rtl?"app rtl":"app"} dir={rtl?"rtl":"ltr"}>
  <aside className={mobile?"sidebar mobile-open":"sidebar"}>
   <div className="brand"><div className="brand-mark"><Sparkles size={22}/></div><div><b>MizanFlow</b><small>CREATOR GROWTH STUDIO</small></div><button className="close-mobile" onClick={()=>setMobile(false)}><X/></button></div>
   <div className="channel-card"><div className="channel-icon"><Youtube/></div><div><b>{t.workspace}</b><small>{t.status}</small></div><span className="status-dot"/></div>
   <nav>{nav.map((n,i)=>n.section?<div className="nav-section" key={i}>{n.section}</div>:<button key={n.id} className={"nav-item "+(active===n.id?"active":"")} onClick={()=>{setActive(n.id);setMobile(false)}}><n.icon size={18}/><span>{n.label}</span>{n.id==="assistant"&&<span className="new-pill">AI</span>}</button>)}</nav>
   <div className="sidebar-bottom"><div className="secure"><ShieldCheck size={17}/><span>{rtl?"خصوصيتك أولاً":"Privacy first"}</span></div><div className="user-row"><div className="avatar">M</div><div><b>MizanFlow AI</b><small>Free workspace</small></div><Settings2 size={17}/></div></div>
  </aside>
  {mobile&&<button className="scrim" onClick={()=>setMobile(false)} aria-label="Close menu"/>}
  <main className="main">
   <header className="topbar"><div className="top-left"><button className="icon-btn mobile-menu" onClick={()=>setMobile(true)}><Menu/></button><div className="breadcrumb">{rtl?"استديو صناع المحتوى":"Creator Studio"} <span>/</span> {title}</div></div><div className="top-actions"><div className="searchbox"><Search size={16}/><input placeholder={t.search}/><kbd>⌘ K</kbd></div><button className="icon-btn" title={t.notifications}><Bell size={18}/></button><button className="lang-btn" onClick={()=>setLang(rtl?"en":"ar")}><Globe2 size={16}/>{t.language}</button><div className="profile">M</div></div></header>
   <div className="content">
    <div className="welcome-row"><div><div className="eyebrow"><span className="live-dot"/> {rtl?"لوحة تحكم صانع المحتوى":"CREATOR COMMAND CENTER"}</div><h1>{active==="overview"?t.hello:title}</h1><p>{t.welcomeDesc}</p></div><button className="primary-btn" onClick={()=>setActive("audit")}><Sparkles size={17}/>{t.start}</button></div>
    {active==="overview"?<>
     <section className="connect-banner"><div className="banner-orb"><Youtube size={34}/></div><div className="banner-copy"><span className="banner-label">{rtl?"الخطوة الأولى":"FIRST STEP"}</span><h2>{t.connect}</h2><p>{t.connectDesc}</p><div className="banner-actions"><button className="white-btn" onClick={()=>setConnected(true)}><Youtube size={17}/>{t.connectBtn}</button><button className="text-btn" onClick={()=>setActive("audit")}>{t.later} <span>←</span></button></div>{connected&&<small className="inline-note">{rtl?"سيتم تفعيل الربط الرسمي بعد إعداد OAuth والتحقق من الصلاحيات. لم يتم الاتصال بعد.":"Official OAuth setup is still required. No connection has been made yet."}</small>}</div><div className="banner-art"><div className="ring ring-one"/><div className="ring ring-two"/><div className="play-orb"><Play fill="currentColor" size={25}/></div></div></section>
     <div className="section-head"><div><h2>{t.stats}</h2><p>{t.noData}</p></div><span className="muted-chip"><Activity size={14}/>{t.status}</span></div>
     <div className="metric-grid">{[[EyeIcon,t.views,"—"],[TrendingUp,t.subs,"—"],[BarChart3,t.watch,"—"],[CircleDollarSign,t.income,"—"]].map(([Icon,label,value])=><div className="metric-card" key={label}><div className="metric-top"><span>{label}</span><Icon size={18}/></div><strong>{value}</strong><small>{t.noData}</small></div>)}</div>
     <div className="section-head tools-heading"><div><h2>{t.tools}</h2><p>{t.toolsDesc}</p></div><span className="all-tools">{rtl?"4 أدوات متاحة":"4 tools available"}</span></div>
     <div className="tool-grid">{tools.map((tool,i)=><article className="tool-card" key={tool.id}><div className={"tool-icon icon-"+i}><tool.icon size={21}/></div><span className="tool-tag">{tool.tag}</span><h3>{tool.title}</h3><p>{tool.desc}</p><button className="tool-link" onClick={()=>setActive(tool.id)}>{t.open}<span>←</span></button></article>)}</div>
    </>:<section className="tool-detail"><div className="detail-icon"><WandSparkles size={28}/></div><div className="eyebrow">{rtl?"أداة من أدوات الاستديو":"STUDIO TOOL"}</div><h2>{title}</h2><p>{tools.find(x=>x.id===active)?.desc || t.welcomeDesc}</p><div className="empty-workspace"><div className="empty-symbol"><Sparkles size={27}/></div><h3>{rtl?"هذه الأداة ضمن خطة النسخة الأولى":"This tool is planned for the first release"}</h3><p>{rtl?"الواجهة جاهزة مبدئياً، لكن التحليل الذكي والبيانات الحقيقية يحتاجان إلى ربط خدماتهما واختبارهما. لن نعرض نتائج وهمية.":"The interface is an initial shell. Real analysis and data require service integration and testing. No fabricated results will be displayed."}</p><button className="outline-btn" onClick={()=>setActive("overview")}>{rtl?"العودة إلى الرئيسية":"Back to overview"}</button></div></section>}
    <footer><span>{t.independent}</span><span>{t.footer}</span><span>© 2026 MizanFlow AI</span></footer>
   </div>
  </main>
 </div>;
}
function EyeIcon(props){return <Activity {...props}/>;}
export default App;
