import React, { useEffect, useRef, useState } from "react";
import { ImagePlus, Download, RotateCcw, RotateCw, FlipHorizontal, FlipVertical, Type, SlidersHorizontal, Sparkles, X, Upload } from "lucide-react";
import "./ImageStudio.css";

const initial = { brightness: 100, contrast: 100, saturation: 100, blur: 0 };

export default function ImageStudio({ lang = "ar" }) {
  const ar = lang === "ar";
  const canvasRef = useRef(null);
  const imageRef = useRef(null);
  const fileRef = useRef(null);
  const [fileUrl, setFileUrl] = useState("");
  const [fileName, setFileName] = useState("");
  const [settings, setSettings] = useState(initial);
  const [rotation, setRotation] = useState(0);
  const [flipX, setFlipX] = useState(false);
  const [flipY, setFlipY] = useState(false);
  const [overlayText, setOverlayText] = useState("");
  const [textColor, setTextColor] = useState("#ffffff");
  const [textSize, setTextSize] = useState(48);

  const labels = ar ? {
    title: "استديو الصور الاحترافي", desc: "حرّر صورك وصمّم صوراً جاهزة للنشر دون رفعها إلى خادم.",
    upload: "اختر صورة", choose: "اضغط لاختيار صورة من جهازك", hint: "PNG أو JPG أو WebP",
    adjustments: "تحسين الصورة", brightness: "السطوع", contrast: "التباين", saturation: "تشبع الألوان", blur: "التمويه",
    transform: "التحويل", rotateLeft: "تدوير لليسار", rotateRight: "تدوير لليمين", flipH: "قلب أفقي", flipV: "قلب عمودي",
    text: "إضافة نص", textPlaceholder: "اكتب النص الذي تريد إضافته للصورة", color: "لون النص", size: "حجم النص",
    download: "حفظ الصورة", reset: "إعادة ضبط", empty: "ستظهر صورتك هنا", privacy: "تتم المعالجة داخل المتصفح. لا نرفع صورك إلى خوادمنا.",
    loaded: "الصورة جاهزة للتحرير", unsupported: "اختر صورة بصيغة مدعومة."
  } : {
    title: "Professional Image Studio", desc: "Edit images and create publish-ready visuals without uploading them to a server.",
    upload: "Choose image", choose: "Tap to choose an image from your device", hint: "PNG, JPG or WebP",
    adjustments: "Image adjustments", brightness: "Brightness", contrast: "Contrast", saturation: "Saturation", blur: "Blur",
    transform: "Transform", rotateLeft: "Rotate left", rotateRight: "Rotate right", flipH: "Flip horizontal", flipV: "Flip vertical",
    text: "Add text", textPlaceholder: "Type the text to place on your image", color: "Text color", size: "Text size",
    download: "Save image", reset: "Reset", empty: "Your image will appear here", privacy: "Processing happens in your browser. Your images are not uploaded to our servers.",
    loaded: "Image ready to edit", unsupported: "Choose a supported image file."
  };

  useEffect(() => {
    if (!fileUrl) return;
    const img = new Image();
    img.onload = () => { imageRef.current = img; draw(); };
    img.src = fileUrl;
    return () => { imageRef.current = null; };
  }, [fileUrl]);

  useEffect(() => { draw(); }, [settings, rotation, flipX, flipY, overlayText, textColor, textSize]);

  function draw() {
    const canvas = canvasRef.current;
    const img = imageRef.current;
    if (!canvas || !img) return;
    const sideways = Math.abs(rotation % 180) === 90;
    const maxSide = 2400;
    const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));
    canvas.width = sideways ? h : w;
    canvas.height = sideways ? w : h;
    const ctx = canvas.getContext("2d");
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(rotation * Math.PI / 180);
    ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);
    ctx.filter = `brightness(${settings.brightness}%) contrast(${settings.contrast}%) saturate(${settings.saturation}%) blur(${settings.blur}px)`;
    ctx.drawImage(img, -w / 2, -h / 2, w, h);
    ctx.filter = "none";
    if (overlayText.trim()) {
      const size = Math.max(12, Math.round(textSize * scale));
      ctx.font = `800 ${size}px Arial, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "rgba(0,0,0,.72)";
      ctx.lineWidth = Math.max(3, size * .12);
      ctx.fillStyle = textColor;
      ctx.strokeText(overlayText, 0, h * .34, w * .88);
      ctx.fillText(overlayText, 0, h * .34, w * .88);
    }
    ctx.restore();
  }

  function loadFile(file) {
    if (!file || !file.type.startsWith("image/")) return;
    const next = URL.createObjectURL(file);
    setFileUrl(old => { if (old) URL.revokeObjectURL(old); return next; });
    setFileName(file.name.replace(/\.[^.]+$/, ""));
    setSettings(initial); setRotation(0); setFlipX(false); setFlipY(false); setOverlayText("");
  }

  function reset() {
    setSettings(initial); setRotation(0); setFlipX(false); setFlipY(false); setOverlayText("");
  }

  function download() {
    const canvas = canvasRef.current;
    if (!canvas || !imageRef.current) return;
    canvas.toBlob(blob => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = `${fileName || "mizanflow-image"}-edited.png`;
      document.body.appendChild(a); a.click(); a.remove();
      URL.revokeObjectURL(url);
    }, "image/png");
  }

  return <section className="image-studio">
    <div className="image-studio-heading">
      <div><span className="image-studio-kicker"><Sparkles size={14}/> MIZANFLOW CREATIVE TOOLS</span><h1>{labels.title}</h1><p>{labels.desc}</p></div>
      <button className="image-upload-btn" onClick={() => fileRef.current?.click()}><ImagePlus size={17}/>{labels.upload}</button>
      <input ref={fileRef} hidden type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={e => loadFile(e.target.files?.[0])}/>
    </div>

    {!fileUrl ? <button className="image-empty-state" onClick={() => fileRef.current?.click()}>
      <span className="image-empty-icon"><Upload size={27}/></span><strong>{labels.choose}</strong><small>{labels.hint}</small>
    </button> : <div className="image-editor-layout">
      <div className="image-canvas-panel">
        <div className="image-canvas-top"><span>{fileName}</span><button onClick={() => {setFileUrl("");setFileName("");}} aria-label="Close image"><X size={16}/></button></div>
        <div className="image-canvas-wrap"><canvas ref={canvasRef}/></div>
        <div className="image-canvas-actions"><span>{labels.loaded}</span><button className="image-save-btn" onClick={download}><Download size={16}/>{labels.download}</button></div>
      </div>
      <aside className="image-tools-panel">
        <div className="image-tool-section"><h3><SlidersHorizontal size={16}/>{labels.adjustments}</h3>
          {[[ "brightness", labels.brightness, 0, 200 ],[ "contrast", labels.contrast, 0, 200 ],[ "saturation", labels.saturation, 0, 200 ],[ "blur", labels.blur, 0, 10 ]].map(([key,label,min,max]) => <label className="image-range" key={key}><span>{label}<b>{settings[key]}{key === "blur" ? "px" : "%"}</b></span><input type="range" min={min} max={max} value={settings[key]} onChange={e => setSettings(v => ({...v,[key]:Number(e.target.value)}))}/></label>)}
        </div>
        <div className="image-tool-section"><h3><RotateCw size={16}/>{labels.transform}</h3><div className="image-transform-grid">
          <button onClick={() => setRotation(v => (v + 270) % 360)}><RotateCcw size={17}/>{labels.rotateLeft}</button>
          <button onClick={() => setRotation(v => (v + 90) % 360)}><RotateCw size={17}/>{labels.rotateRight}</button>
          <button onClick={() => setFlipX(v => !v)}><FlipHorizontal size={17}/>{labels.flipH}</button>
          <button onClick={() => setFlipY(v => !v)}><FlipVertical size={17}/>{labels.flipV}</button>
        </div></div>
        <div className="image-tool-section"><h3><Type size={16}/>{labels.text}</h3>
          <input className="image-text-input" value={overlayText} onChange={e => setOverlayText(e.target.value)} placeholder={labels.textPlaceholder}/>
          <div className="image-text-options"><label>{labels.color}<input type="color" value={textColor} onChange={e => setTextColor(e.target.value)}/></label><label>{labels.size}<input type="range" min="20" max="100" value={textSize} onChange={e => setTextSize(Number(e.target.value))}/></label></div>
        </div>
        <button className="image-reset-btn" onClick={reset}><RotateCcw size={15}/>{labels.reset}</button>
      </aside>
    </div>}
    <p className="image-privacy-note"><span/> {labels.privacy}</p>
  </section>;
}
