import React, { useEffect, useRef, useState } from "react";
import { Canvas, Rect, Circle, IText, FabricImage, Line, Polygon } from "fabric";
import {
  MousePointer2, Type, Square, Circle as CircleIcon, ImagePlus, Download, Undo2, Redo2,
  Copy, Trash2, Layers3, Sparkles, WandSparkles, LayoutTemplate, Shapes, Palette,
  ChevronUp, ChevronDown, AlignCenter, AlignLeft, AlignRight, Bold, Italic, Save, Plus, Minus, Eye, Triangle, Star, Upload
} from "lucide-react";
import "./CreativeStudio.css";

const W = 900, H = 600;
const uid = () => Math.random().toString(36).slice(2, 9);

export default function CreativeStudio({ lang = "ar", apiKey = "" }) {
  const ar = lang === "ar";
  const canvasEl = useRef(null);
  const editor = useRef(null);
  const history = useRef([]);
  const historyIndex = useRef(-1);
  const restoring = useRef(false);
  const uploadRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState("manual");
  const [tool, setTool] = useState("select");
  const [selected, setSelected] = useState(null);
  const [layers, setLayers] = useState([]);
  const [zoom, setZoom] = useState(70);
  const [prompt, setPrompt] = useState("");
  const [notice, setNotice] = useState("");
  const [aiBusy, setAiBusy] = useState(false);
  const [projectName, setProjectName] = useState(ar ? "تصميم بدون عنوان" : "Untitled design");
  const [pages, setPages] = useState([1]);
  const [page, setPage] = useState(1);
  const pageDocs = useRef({ 1: null });

  const t = ar ? {
    title:"استديو التصميم", subtitle:"مساحة إبداعية متكاملة لصناعة محتوى بصري احترافي",
    manual:"تصميم يدوي", ai:"بالذكاء الاصطناعي", hybrid:"يدوي + AI",
    templates:"القوالب", elements:"العناصر", text:"النصوص", uploads:"التحميلات",
    properties:"خصائص العنصر", layers:"الطبقات", addText:"إضافة عنوان", addSub:"إضافة نص فرعي",
    addRect:"مستطيل", addCircle:"دائرة", addImage:"رفع صورة", background:"لون الخلفية",
    export:"تنزيل التصميم", undo:"تراجع", redo:"إعادة", delete:"حذف العنصر",
    empty:"ابدأ تصميمك من هنا", emptyHint:"أضف نصاً أو شكلاً أو صورة، ثم حرّك العناصر وعدّلها بحرية.",
    prompt:"صف التصميم الذي تريد إنشاءه", promptHint:"مثلاً: إعلان أنيق لمقهى جديد بألوان بنية وذهبية...",
    generate:"إنشاء بالذكاء الاصطناعي", aiInfo:"اكتب وصف التصميم وسينشئ لك الذكاء الاصطناعي تخطيطاً قابلاً للتحرير داخل مساحة العمل.",
    aiSoon:"ربط الذكاء الاصطناعي قيد التجهيز", name:"اسم التصميم", page:"صفحة",
    addPage:"إضافة صفحة", duplicate:"نسخ", noSelection:"اختر عنصراً لتعديل خصائصه",
    color:"اللون", fontSize:"حجم الخط", opacity:"الشفافية", fill:"لون التعبئة",
    saved:"يُحفظ مشروعك محلياً في هذا الجهاز", templatesHint:"اختر قالباً كبداية",
    templateSocial:"منشور اجتماعي", templateStory:"قصة عمودية", templatePromo:"عرض ترويجي",
    templateQuote:"اقتباس ملهم", templateThumb:"صورة مصغرة", clear:"مسح التصميم",
    bringFront:"للأمام", sendBack:"للخلف", zoomIn:"تكبير", zoomOut:"تصغير",
  } : {
    title:"Creative Studio", subtitle:"A complete visual workspace for professional content",
    manual:"Manual design", ai:"AI design", hybrid:"Manual + AI",
    templates:"Templates", elements:"Elements", text:"Text", uploads:"Uploads",
    properties:"Element properties", layers:"Layers", addText:"Add heading", addSub:"Add subheading",
    addRect:"Rectangle", addCircle:"Circle", addImage:"Upload image", background:"Background color",
    export:"Download design", undo:"Undo", redo:"Redo", delete:"Delete element",
    empty:"Start designing here", emptyHint:"Add text, shapes or images, then move and edit every element.",
    prompt:"Describe the design you want", promptHint:"e.g. An elegant launch ad for a new coffee shop...",
    generate:"Generate with AI", aiInfo:"Describe your design and AI will build an editable layout directly on the canvas.",
    aiSoon:"Secure AI connection is being prepared", name:"Design name", page:"Page",
    addPage:"Add page", duplicate:"Duplicate", noSelection:"Select an element to edit its properties",
    color:"Color", fontSize:"Font size", opacity:"Opacity", fill:"Fill color",
    saved:"Your project is saved locally on this device", templatesHint:"Choose a template to start",
    templateSocial:"Social post", templateStory:"Story", templatePromo:"Promotion",
    templateQuote:"Quote", templateThumb:"Thumbnail", clear:"Clear design",
    bringFront:"Bring forward", sendBack:"Send backward", zoomIn:"Zoom in", zoomOut:"Zoom out",
  };

  useEffect(() => {
    if (!canvasEl.current || editor.current) return;
    const c = new Canvas(canvasEl.current, {
      width: W, height: H, backgroundColor: "#ffffff",
      preserveObjectStacking: true, selection: true, stopContextMenu: true,
      fireRightClick: true
    });
    editor.current = c;
    const update = () => {
      const active = c.getActiveObject();
      setSelected(active ? { id: active.id || "", type: active.type || "object",
        text: active.text || "", fill: typeof active.fill === "string" ? active.fill : "#ffffff",
        fontSize: active.fontSize || 32, opacity: active.opacity ?? 1, fontFamily:active.fontFamily || "Noto Sans Arabic", fontWeight:active.fontWeight || "normal", fontStyle:active.fontStyle || "normal", textAlign:active.textAlign || "center", stroke:typeof active.stroke === "string" ? active.stroke : "#000000", strokeWidth:active.strokeWidth || 0, isText:["i-text","text","textbox"].includes(active.type) } : null);
      setLayers(c.getObjects().map((o, i) => ({ id:o.id || String(i), name:o.name || o.text || (o.type === "image" ? (ar ? "صورة" : "Image") : o.type === "rect" ? (ar ? "مستطيل" : "Rectangle") : o.type === "circle" ? (ar ? "دائرة" : "Circle") : (ar ? "عنصر" : "Object")), index:i })).reverse());
    };
    const saveHistory = () => {
      if (restoring.current) return;
      const json = JSON.stringify(c.toJSON(["id","name"]));
      const arr = history.current.slice(0, historyIndex.current + 1);
      if (arr[arr.length - 1] !== json) {
        arr.push(json);
        if (arr.length > 40) arr.shift();
        history.current = arr;
        historyIndex.current = arr.length - 1;
      }
      pageDocs.current[page] = JSON.parse(json);
      try { localStorage.setItem("mizanflow-design-v1", JSON.stringify({ pages: pageDocs.current, currentPage: page, projectName })); } catch { setNotice(ar ? "مساحة التخزين ممتلئة؛ نزّل نسخة من المشروع" : "Storage is full; export a project backup"); }
      update();
    };
    c.on("selection:created", update); c.on("selection:updated", update); c.on("selection:cleared", update);
    c.on("object:added", saveHistory); c.on("object:modified", saveHistory); c.on("object:removed", saveHistory); c.on("text:changed", saveHistory);
    const saved = localStorage.getItem("mizanflow-design-v1");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.pages) {
          if(parsed.projectName) setProjectName(parsed.projectName);
          pageDocs.current = parsed.pages;
          const ids = Object.keys(parsed.pages).map(Number).filter(Number.isFinite).sort((a,b)=>a-b);
          if (ids.length) { setPages(ids); const current = ids.includes(parsed.currentPage) ? parsed.currentPage : ids[0]; setPage(current); if (parsed.pages[current]) c.loadFromJSON(parsed.pages[current]).then(()=>{c.renderAll();update();saveHistory();}); else saveHistory(); }
          else saveHistory();
        } else {
          pageDocs.current = { 1: parsed };
          c.loadFromJSON(parsed).then(() => { c.renderAll(); update(); saveHistory(); }).catch(() => saveHistory());
        }
      } catch { saveHistory(); }
    } else saveHistory();
    setReady(true);
    return () => { c.dispose(); editor.current = null; };
  }, []);

  const canvas = () => editor.current;
  const record = () => {
    const c = canvas(); if (!c) return;
    const json = JSON.stringify(c.toJSON(["id","name"]));
    const arr = history.current.slice(0, historyIndex.current + 1);
    if (arr[arr.length - 1] !== json) { arr.push(json); history.current = arr; historyIndex.current = arr.length - 1; }
    pageDocs.current[page] = JSON.parse(json);
    localStorage.setItem("mizanflow-design-v1", JSON.stringify({ pages: pageDocs.current, currentPage: page, projectName }));
    setLayers(c.getObjects().map((o,i)=>({id:o.id||String(i),name:o.name||o.text||o.type,index:i})).reverse());
  };
  const addText = (text, size=48, color="#202033", weight="bold") => {
    const c=canvas(); if(!c)return;
    const obj=new IText(text,{left:W/2-180,top:H/2-30,fontFamily:"Noto Sans Arabic",fontSize:size,fontWeight:weight,fill:color,
      originX:"center",originY:"center",textAlign:"center",editable:true});
    obj.id=uid(); obj.name=text; c.add(obj); c.setActiveObject(obj); c.renderAll(); record();
  };
  const addRect = () => { const c=canvas(); if(!c)return; const o=new Rect({left:W/2-110,top:H/2-70,width:220,height:140,fill:"#8068f5",rx:18,ry:18});o.id=uid();o.name=ar?"مستطيل":"Rectangle";c.add(o);c.setActiveObject(o);c.renderAll();record(); };
  const addCircle = () => { const c=canvas(); if(!c)return; const o=new Circle({left:W/2-65,top:H/2-65,radius:65,fill:"#f3a64a"});o.id=uid();o.name=ar?"دائرة":"Circle";c.add(o);c.setActiveObject(o);c.renderAll();record(); };
  const addTriangle = () => { const c=canvas();if(!c)return;const o=new Polygon([{x:0,y:110},{x:100,y:0},{x:200,y:110}],{left:W/2-100,top:H/2-55,fill:"#39b8a2"});o.id=uid();o.name=ar?"مثلث":"Triangle";c.add(o);c.setActiveObject(o);c.renderAll();record(); };
  const addStar = () => { const c=canvas();if(!c)return;const pts=Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5;const r=i%2?42:90;return{x:90+Math.cos(a)*r,y:90+Math.sin(a)*r};});const o=new Polygon(pts,{left:W/2-90,top:H/2-90,fill:"#f3b84b"});o.id=uid();o.name=ar?"نجمة":"Star";c.add(o);c.setActiveObject(o);c.renderAll();record(); };
  const duplicateSelected=()=>{const c=canvas(),o=c?.getActiveObject();if(!o)return;o.clone().then(copy=>{copy.set({left:(o.left||0)+24,top:(o.top||0)+24});copy.id=uid();copy.name=(o.name||"Object")+" copy";c.add(copy);c.setActiveObject(copy);c.renderAll();record();});};
  const exportProject=()=>{const c=canvas();if(!c)return;pageDocs.current[page]=c.toJSON(["id","name"]);const data={version:1,projectName,pages:pageDocs.current,currentPage:page};const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=(projectName||"mizanflow-project")+".mizanflow.json";a.click();URL.revokeObjectURL(url);};
  const importProject=async file=>{if(!file)return;try{const data=JSON.parse(await file.text());if(!data.pages||typeof data.pages!=="object")throw new Error("invalid");const ids=Object.keys(data.pages).map(Number).filter(Number.isFinite).sort((a,b)=>a-b);if(!ids.length)throw new Error("empty");pageDocs.current=data.pages;setPages(ids);const next=ids.includes(data.currentPage)?data.currentPage:ids[0];setPage(next);setProjectName(data.projectName||"MizanFlow project");const c=canvas();c.clear();if(data.pages[next])await c.loadFromJSON(data.pages[next]);c.renderAll();setSelected(null);setLayers(c.getObjects().map((o,i)=>({id:o.id||String(i),name:o.name||o.text||o.type,index:i})).reverse());history.current=[];historyIndex.current=-1;record();setNotice(ar?"تم استيراد المشروع":"Project imported");}catch{setNotice(ar?"ملف المشروع غير صالح":"Invalid project file");}};

  const addImage = async file => { const c=canvas(); if(!c||!file)return; const url=URL.createObjectURL(file); try { const img=await FabricImage.fromURL(url); img.scaleToWidth(Math.min(420,img.width||420));img.set({left:W/2-(img.getScaledWidth()/2),top:H/2-(img.getScaledHeight()/2)});img.id=uid();img.name=file.name;c.add(img);c.setActiveObject(img);c.renderAll();record(); } finally { URL.revokeObjectURL(url); } };
  const applyTemplate = kind => {
    const c=canvas(); if(!c)return; c.clear(); c.backgroundColor="#fff";
    const add=(obj,name)=>{obj.id=uid();obj.name=name;c.add(obj);};
    if(kind==="story"){c.backgroundColor="#17162e";add(new Rect({left:48,top:50,width:804,height:500,fill:"#6e56d9",rx:35,ry:35}),"Background");add(new IText(ar?"قصة تستحق المشاهدة":"A STORY WORTH SHARING",{left:90,top:180,width:720,fontSize:60,fontWeight:"bold",fill:"#fff",textAlign:"center"}),"Headline");add(new IText(ar?"اكتب رسالتك هنا":"Your message goes here",{left:140,top:300,width:620,fontSize:28,fill:"#f2dfff",textAlign:"center"}),"Subtitle");}
    else if(kind==="promo"){c.backgroundColor="#fff7ed";add(new Circle({left:610,top:60,radius:190,fill:"#f4b45e"}),"Accent");add(new IText(ar?"عرض خاص":"SPECIAL OFFER",{left:70,top:130,width:650,fontSize:64,fontWeight:"bold",fill:"#34241a"}),"Headline");add(new IText(ar?"لفترة محدودة فقط":"LIMITED TIME ONLY",{left:75,top:235,width:600,fontSize:30,fill:"#9a5b2b"}),"Subtitle");add(new Rect({left:75,top:340,width:250,height:75,fill:"#2e604a",rx:16,ry:16}),"Button");add(new IText(ar?"اطلب الآن":"ORDER NOW",{left:95,top:358,fontSize:28,fontWeight:"bold",fill:"#fff"}),"CTA");}
    else if(kind==="quote"){c.backgroundColor="#f4f0e8";add(new IText("“",{left:90,top:60,fontSize:170,fill:"#9b7a58"}),"Quote mark");add(new IText(ar?"الأفكار العظيمة تبدأ بخطوة":"Great ideas begin with a single step",{left:100,top:210,width:700,fontSize:46,fontWeight:"bold",fill:"#332f2b",textAlign:"center"}),"Quote");add(new IText(ar?"— اكتب اسمك هنا":"— YOUR NAME",{left:250,top:390,width:400,fontSize:22,fill:"#8c7159",textAlign:"center"}),"Attribution");}
    else if(kind==="thumb"){c.backgroundColor="#10182b";add(new Circle({left:630,top:60,radius:150,fill:"#8b70ff"}),"Accent");add(new IText(ar?"لا تفوّت هذا السر!":"YOU NEED TO KNOW THIS",{left:45,top:170,width:810,fontSize:62,fontWeight:"bold",fill:"#fff",textAlign:"center",stroke:"#111",strokeWidth:1}),"Headline");add(new IText(ar?"اكتب عنوان الفيديو":"VIDEO TITLE",{left:140,top:330,width:620,fontSize:32,fontWeight:"bold",fill:"#ffd36b",textAlign:"center"}),"Subtitle");}
    else {c.backgroundColor="#f0f4ff";add(new Rect({left:35,top:35,width:830,height:530,fill:"#fff",rx:26,ry:26,shadow:{color:"rgba(30,40,80,.12)",blur:24,offsetX:0,offsetY:12}}),"Card");add(new Rect({left:35,top:35,width:830,height:13,fill:"#7765e8",rx:6,ry:6}),"Top accent");add(new IText(ar?"فكرتك تستحق أن تُرى":"YOUR IDEA DESERVES TO BE SEEN",{left:80,top:190,width:740,fontSize:54,fontWeight:"bold",fill:"#22233b",textAlign:"center"}),"Headline");add(new IText(ar?"أضف رسالتك وصورتك هنا":"Add your message and image here",{left:110,top:290,width:680,fontSize:26,fill:"#6d7188",textAlign:"center"}),"Subtitle");}
    c.renderAll();record();
  };
  const historyMove = async dir => { const c=canvas();const next=historyIndex.current+dir;if(!c||next<0||next>=history.current.length)return;historyIndex.current=next;restoring.current=true;await c.loadFromJSON(JSON.parse(history.current[next]));c.renderAll();restoring.current=false;record(); };
  const changeProp=(key,value)=>{const c=canvas(),o=c?.getActiveObject();if(!o)return;o.set(key,value);o.setCoords();c.renderAll();record();setSelected(s=>({...s,[key==="fill"?"fill":key]:value}));};
  const removeSelected=()=>{const c=canvas(),o=c?.getActiveObject();if(o){c.remove(o);c.discardActiveObject();c.renderAll();record();setSelected(null);}};
  const moveLayer=dir=>{const c=canvas(),o=c?.getActiveObject();if(!o)return;dir>0?c.bringObjectForward(o):c.sendObjectBackwards(o);c.renderAll();record();};
  const exportImage=()=>{const c=canvas();if(!c)return;const data=c.toDataURL({format:"png",multiplier:2});const a=document.createElement("a");a.href=data;a.download=(projectName||"mizanflow-design")+".png";a.click();};
  const saveProject=()=>{const c=canvas();if(c){pageDocs.current[page]=c.toJSON(["id","name"]);localStorage.setItem("mizanflow-design-v1",JSON.stringify({pages:pageDocs.current,currentPage:page,projectName}));setNotice(ar?"تم حفظ التصميم على هذا الجهاز":"Design saved on this device");}};
  const setBackground=color=>{const c=canvas();if(c){c.backgroundColor=color;c.renderAll();record();}};
  const runAIDesign = async () => {
    if (!prompt.trim()) return;
    if (!apiKey) { setNotice(ar ? "أضف مفتاح Gemini من الإعدادات أولاً." : "Add your Gemini API key in Settings first."); return; }
    setAiBusy(true); setNotice("");
    try {
      const instruction = `Create a polished, editable graphic design scene for a creator design editor. User brief: ${prompt.trim()}.
Reply with ONLY valid JSON, no markdown, using this exact schema:
{"background":"#ffffff","elements":[{"type":"text","text":"exact visible copy","x":450,"y":150,"width":760,"fontSize":54,"color":"#172033","weight":"bold","align":"center"},{"type":"rect","x":450,"y":300,"width":260,"height":90,"color":"#6c5ce7","radius":18},{"type":"circle","x":740,"y":120,"radius":65,"color":"#f4b860"}]}
Canvas is 900x600. Coordinates are centers. Use 3-9 elements, strong visual hierarchy, deliberate spacing, accessible contrast, Arabic-friendly short copy. If the user specifies exact text, reproduce it exactly. Do not add unsupported facts, prices, dates or brand claims. Use only text, rect and circle. All colors must be hex. Keep every element inside canvas. Return JSON only.`;
      const response = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
        method:"POST", headers:{"Content-Type":"application/json","x-goog-api-key":apiKey},
        body:JSON.stringify({model:"gemini-3.5-flash-lite",input:instruction,generation_config:{temperature:0.55,max_output_tokens:1800}})
      });
      const payload = await response.json().catch(()=>({}));
      if (!response.ok) throw new Error(payload?.error?.message || `Gemini API error (${response.status})`);
      const raw = typeof payload?.output_text === "string" ? payload.output_text.trim() : "";
      const cleaned = raw.replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/,"");
      const scene = JSON.parse(cleaned);
      if (!Array.isArray(scene.elements) || scene.elements.length < 1) throw new Error("The AI returned an empty design.");
      const c=canvas(); if(!c) return;
      c.clear(); c.backgroundColor=/^#[0-9a-f]{6}$/i.test(scene.background||"")?scene.background:"#ffffff";
      for (const item of scene.elements.slice(0,18)) {
        const x=Math.max(0,Math.min(W,Number(item.x)||W/2)), y=Math.max(0,Math.min(H,Number(item.y)||H/2));
        const color=/^#[0-9a-f]{6}$/i.test(item.color||"")?item.color:"#333333";
        let obj=null;
        if(item.type==="text" && typeof item.text==="string") {
          obj=new IText(item.text.slice(0,180),{left:x,top:y,width:Math.max(100,Math.min(820,Number(item.width)||600)),fontFamily:"Noto Sans Arabic",fontSize:Math.max(14,Math.min(110,Number(item.fontSize)||32)),fontWeight:item.weight==="bold"?"bold":"normal",fill:color,originX:"center",originY:"center",textAlign:["left","right","center"].includes(item.align)?item.align:"center"});
        } else if(item.type==="rect") {
          obj=new Rect({left:x-Math.max(20,Math.min(820,Number(item.width)||180))/2,top:y-Math.max(20,Math.min(560,Number(item.height)||80))/2,width:Math.max(20,Math.min(820,Number(item.width)||180)),height:Math.max(20,Math.min(560,Number(item.height)||80)),fill:color,rx:Math.max(0,Math.min(40,Number(item.radius)||0)),ry:Math.max(0,Math.min(40,Number(item.radius)||0))});
        } else if(item.type==="circle") {
          const radius=Math.max(8,Math.min(240,Number(item.radius)||45));
          obj=new Circle({left:x-radius,top:y-radius,radius,fill:color});
        }
        if(obj){obj.id=uid();obj.name=item.type==="text"?(item.text.slice(0,28)):item.type;c.add(obj);}
      }
      c.renderAll(); if(c.getObjects().length){c.setActiveObject(c.getObjects()[c.getObjects().length-1]);}
      record(); setMode("manual"); setNotice(ar?"تم إنشاء تصميم قابل للتحرير. يمكنك تحديد أي عنصر وتعديله.":"Editable design created. Select any element to customize it.");
    } catch(error) {
      setNotice((ar?"تعذر إنشاء التصميم: ":"Could not create design: ")+error.message);
    } finally { setAiBusy(false); }
  };
  const clearCanvas=()=>{const c=canvas();if(!c)return;c.clear();c.backgroundColor="#ffffff";c.discardActiveObject();c.renderAll();setSelected(null);record();setNotice(ar?"تم مسح الصفحة الحالية":"Current page cleared");};
  const switchPage=async next=>{const c=canvas();if(!c||next===page)return;pageDocs.current[page]=c.toJSON(["id","name"]);setPage(next);c.clear();c.backgroundColor="#fff";if(pageDocs.current[next])await c.loadFromJSON(pageDocs.current[next]);c.renderAll();pageDocs.current[next]=c.toJSON(["id","name"]);localStorage.setItem("mizanflow-design-v1",JSON.stringify({pages:pageDocs.current,currentPage:next,projectName}));setSelected(null);setLayers(c.getObjects().map((o,i)=>({id:o.id||String(i),name:o.name||o.text||o.type,index:i})).reverse());};
  const addPage=async()=>{const next=Math.max(...pages)+1;const c=canvas();if(c){pageDocs.current[page]=c.toJSON(["id","name"]);c.clear();c.backgroundColor="#fff";c.renderAll();pageDocs.current[next]=c.toJSON(["id","name"]);localStorage.setItem("mizanflow-design-v1",JSON.stringify({pages:pageDocs.current,currentPage:next,projectName}));setLayers([]);setSelected(null);}setPages(p=>[...p,next]);setPage(next);};
  const scaleCanvas=delta=>{const next=Math.max(40,Math.min(120,zoom+delta));setZoom(next);const c=canvas();if(c){c.setZoom(next/70);c.requestRenderAll();}};
  useEffect(()=>{const onKeyDown=e=>{const target=e.target;const typing=target&&(target.tagName==="INPUT"||target.tagName==="TEXTAREA"||target.isContentEditable);if(typing)return;const mod=e.ctrlKey||e.metaKey;if(mod&&e.key.toLowerCase()==="z"){e.preventDefault();historyMove(e.shiftKey?1:-1);}else if(mod&&e.key.toLowerCase()==="y"){e.preventDefault();historyMove(1);}else if(mod&&e.key.toLowerCase()==="d"){e.preventDefault();duplicateSelected();}else if(e.key==="Delete"||e.key==="Backspace"){e.preventDefault();removeSelected();}};window.addEventListener("keydown",onKeyDown);return()=>window.removeEventListener("keydown",onKeyDown);});

  return <section className="creative-studio" dir={ar?"rtl":"ltr"}>
    <header className="cs-header">
      <div className="cs-brand"><span className="cs-brand-icon"><Sparkles size={18}/></span><div><b>{t.title}</b><small>{projectName}</small></div></div>
      <input className="cs-project-name" aria-label={t.name} value={projectName} onChange={e=>{const value=e.target.value;setProjectName(value);try{localStorage.setItem("mizanflow-design-v1",JSON.stringify({pages:pageDocs.current,currentPage:page,projectName:value}));}catch{setNotice(ar?"تعذر حفظ اسم المشروع":"Could not save project name");}}}/><label className="cs-import-project" title={ar?"استيراد مشروع":"Import project"}><Upload size={15}/><input type="file" accept=".json,.mizanflow.json,application/json" onChange={e=>{importProject(e.target.files?.[0]);e.target.value="";}}/></label>
      <div className="cs-header-actions"><button onClick={()=>historyMove(-1)} title={t.undo}><Undo2/></button><button onClick={()=>historyMove(1)} title={t.redo}><Redo2/></button><button className="cs-save" onClick={saveProject}><Save size={16}/>{ar?"حفظ":"Save"}</button><button className="cs-save" onClick={exportProject} title={ar?"تصدير ملف قابل للاستيراد":"Export editable project"}><Download size={16}/>{ar?"ملف":"Project"}</button><button className="cs-export" onClick={exportImage}><Download size={16}/>{t.export}</button></div>
    </header>
    <div className="cs-modebar">
      {[["manual",MousePointer2,t.manual],["ai",WandSparkles,t.ai],["hybrid",Sparkles,t.hybrid]].map(([id,Icon,label])=><button key={id} className={mode===id?"active":""} onClick={()=>setMode(id)}><Icon size={16}/>{label}</button>)}
      <span className="cs-save-note"><span/> {t.saved}</span>
    </div>
    <div className="cs-workspace">
      <aside className="cs-left">
        <button className={tool==="templates"?"active":""} onClick={()=>setTool("templates")}><LayoutTemplate/><span>{t.templates}</span></button>
        <button className={tool==="elements"?"active":""} onClick={()=>setTool("elements")}><Shapes/><span>{t.elements}</span></button>
        <button className={tool==="text"?"active":""} onClick={()=>setTool("text")}><Type/><span>{t.text}</span></button>
        <button className={tool==="uploads"?"active":""} onClick={()=>setTool("uploads")}><ImagePlus/><span>{t.uploads}</span></button>
      </aside>
      <aside className="cs-library">
        {tool==="templates"&&<><h3>{t.templates}</h3><p>{t.templatesHint}</p><button onClick={()=>applyTemplate("social")}><span className="cs-thumb social"/> {t.templateSocial}</button><button onClick={()=>applyTemplate("story")}><span className="cs-thumb story"/> {t.templateStory}</button><button onClick={()=>applyTemplate("promo")}><span className="cs-thumb promo"/> {t.templatePromo}</button><button onClick={()=>applyTemplate("quote")}><span className="cs-thumb quote"/> {t.templateQuote}</button><button onClick={()=>applyTemplate("thumb")}><span className="cs-thumb thumb"/> {t.templateThumb}</button></>}
        {tool==="elements"&&<><h3>{t.elements}</h3><button onClick={addRect}><Square/>{t.addRect}</button><button onClick={addCircle}><CircleIcon/>{t.addCircle}</button><button onClick={addTriangle}><Triangle/>{ar?"مثلث":"Triangle"}</button><button onClick={addStar}><Star/>{ar?"نجمة":"Star"}</button><button onClick={()=>{const c=canvas();if(c){const o=new Line([120,120,450,120],{stroke:"#6d5dfc",strokeWidth:8});o.id=uid();o.name=ar?"خط":"Line";c.add(o);c.setActiveObject(o);c.renderAll();record();}}}><Minus/>{ar?"خط":"Line"}</button></>}
        {tool==="text"&&<><h3>{t.text}</h3><button onClick={()=>addText(ar?"عنوانك هنا":"Your headline",54)}><Type/>{t.addText}</button><button onClick={()=>addText(ar?"أضف وصفاً أو رسالة":"Add a subtitle or message",28,"#5c6075","normal")}><AlignCenter/>{t.addSub}</button></>}
        {tool==="uploads"&&<><h3>{t.uploads}</h3><button onClick={()=>uploadRef.current?.click()}><ImagePlus/>{t.addImage}</button><input ref={uploadRef} hidden type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>{addImage(e.target.files?.[0]);e.target.value="";}}/></>}
      </aside>
      <main className="cs-main">
        <div className="cs-canvas-toolbar"><span>{t.page} {page}</span><div><button onClick={()=>scaleCanvas(-10)} title={t.zoomOut}><Minus/></button><span>{zoom}%</span><button onClick={()=>scaleCanvas(10)} title={t.zoomIn}><Plus/></button><button onClick={clearCanvas} title={t.clear}><Trash2 size={14}/>{t.clear}</button><button onClick={()=>addPage()} title={t.addPage}><Plus size={15}/>{t.addPage}</button></div></div>
        <div className="cs-stage"><div className="cs-canvas-frame"><canvas ref={canvasEl}/></div></div>
        <div className="cs-page-strip">{pages.map(n=><button key={n} className={page===n?"active":""} onClick={()=>switchPage(n)}>{n}</button>)}<button onClick={addPage}><Plus size={14}/></button></div>
        <p className="cs-hint">{t.emptyHint}</p>
      </main>
      <aside className="cs-right">
        <h3>{t.properties}</h3>
        {selected?<><div className="cs-prop-label">{selected.type}</div><label>{t.color}<input type="color" value={/^#[0-9a-f]{6}$/i.test(selected.fill)?selected.fill:"#333333"} onChange={e=>changeProp("fill",e.target.value)}/></label>
          {selected.isText?<><label>{ar?"نوع الخط":"Font family"}<select value={selected.fontFamily} onChange={e=>changeProp("fontFamily",e.target.value)}><option value="Noto Sans Arabic">Noto Sans Arabic</option><option value="Arial">Arial</option><option value="Inter">Inter</option><option value="Georgia">Georgia</option><option value="Tahoma">Tahoma</option></select></label><div className="cs-text-style"><button className={selected.fontWeight==="bold"?"active":""} onClick={()=>changeProp("fontWeight",selected.fontWeight==="bold"?"normal":"bold")}><Bold size={15}/></button><button className={selected.fontStyle==="italic"?"active":""} onClick={()=>changeProp("fontStyle",selected.fontStyle==="italic"?"normal":"italic")}><Italic size={15}/></button><button className={selected.textAlign==="right"?"active":""} onClick={()=>changeProp("textAlign","right")}><AlignRight size={15}/></button><button className={selected.textAlign==="center"?"active":""} onClick={()=>changeProp("textAlign","center")}><AlignCenter size={15}/></button><button className={selected.textAlign==="left"?"active":""} onClick={()=>changeProp("textAlign","left")}><AlignLeft size={15}/></button></div><label>{ar?"لون الحد":"Outline"}<input type="color" value={/^#[0-9a-f]{6}$/i.test(selected.stroke)?selected.stroke:"#000000"} onChange={e=>changeProp("stroke",e.target.value)}/></label><label>{ar?"سُمك الحد":"Outline width"}<input type="range" min="0" max="8" value={selected.strokeWidth} onChange={e=>changeProp("strokeWidth",Number(e.target.value))}/><small>{selected.strokeWidth}px</small></label><label>{t.fontSize}<input type="range" min="12" max="120" value={selected.fontSize} onChange={e=>changeProp("fontSize",Number(e.target.value))}/><small>{selected.fontSize}px</small></label></>:null}
          <label>{t.opacity}<input type="range" min="0.1" max="1" step="0.05" value={selected.opacity} onChange={e=>changeProp("opacity",Number(e.target.value))}/></label>
          <div className="cs-layer-actions"><button onClick={duplicateSelected}><Copy size={14}/>{ar?"نسخ":"Duplicate"}</button><button onClick={()=>moveLayer(1)}><ChevronUp/>{t.bringFront}</button><button onClick={()=>moveLayer(-1)}><ChevronDown/>{t.sendBack}</button><button onClick={removeSelected} className="danger"><Trash2/>{t.delete}</button></div>
        </>:<p className="cs-no-selection">{t.noSelection}</p>}
        <div className="cs-panel-divider"/>
        <h3><Layers3 size={16}/>{t.layers}</h3>
        <div className="cs-layer-list">{layers.map(l=><button key={l.id} onClick={()=>{const c=canvas();const o=c?.getObjects().find(x=>x.id===l.id);if(o){c.setActiveObject(o);c.renderAll();}}}><span><Eye size={13}/>{l.name}</span><small>{l.index+1}</small></button>)}</div>
        <div className="cs-panel-divider"/>
        <h3><Palette size={16}/>{t.background}</h3><input className="cs-bg-color" type="color" defaultValue="#ffffff" onChange={e=>setBackground(e.target.value)}/>
      </aside>
    </div>
    {mode!=="manual"&&<div className="cs-ai-drawer"><div><Sparkles size={19}/><strong>{mode==="ai"?t.ai:t.hybrid}</strong><span>{t.aiInfo}</span></div><textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder={t.promptHint}/><button disabled={!prompt.trim() || aiBusy} onClick={runAIDesign}><WandSparkles size={16}/>{aiBusy?(ar?"جارٍ إنشاء التصميم...":"Creating design..."):t.generate}</button></div>}
    {notice&&<div className="cs-toast" onClick={()=>setNotice("")}>{notice} ×</div>}
  </section>;
}
