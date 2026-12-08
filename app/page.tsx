"use client";

import { useState } from "react";

type Result = { ok: boolean; error?: string; message?: string; clipUrl?: string };

export default function Home() {
  const [url, setUrl] = useState("");
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const ar = lang === "ar";

  async function checkClip() {
    setResult(null);
    if (!url.trim()) {
      setResult({ ok: false, error: ar ? "من فضلك الصق رابط كليب Kick." : "Please paste a Kick clip URL." });
      return;
    }
    setBusy(true);
    try {
      const response = await fetch("/api/clip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() })
      });
      const data = await response.json();
      setResult(data);
    } catch {
      setResult({ ok: false, error: ar ? "تعذر الاتصال بالخادم. حاول مرة أخرى." : "Could not reach the server. Please try again." });
    } finally {
      setBusy(false);
    }
  }

  async function paste() {
    try {
      const value = await navigator.clipboard.readText();
      if (value) { setUrl(value); setResult(null); }
    } catch {
      setResult({ ok: false, error: ar ? "السماح بالوصول للحافظة غير متاح. الصق الرابط يدويًا." : "Clipboard access is unavailable. Paste the link manually." });
    }
  }

  return (
    <main className="page" dir={ar ? "rtl" : "ltr"}>
      <nav className="nav">
        <a className="brand" href="#"><span className="brand-mark">K</span><span>KICK <b>CLIP</b> DOWNLOADER</span></a>
        <button className="lang" onClick={() => { setLang(ar ? "en" : "ar"); setResult(null); }}>{ar ? "English" : "العربية"}</button>
      </nav>

      <section className="hero">
        <div className="eyebrow"><span className="pulse" /> {ar ? "أداة مجانية لكليبات Kick" : "FREE KICK CLIP HELPER"}</div>
        <h1>{ar ? <>احفظ كليبات <em>Kick</em> بسهولة</> : <>Save Kick Clips <em>Easily.</em></>}</h1>
        <p className="subtitle">{ar ? "الصق رابط الكليب وافتحه على Kick لتنزيل ملف MP4 الأصلي مجانًا." : "Paste a clip link, open it on Kick, and download the original MP4 for free."}</p>

        <div className="download-card">
          <label htmlFor="clip-url">{ar ? "رابط الكليب" : "KICK CLIP URL"}</label>
          <div className="input-row">
            <input id="clip-url" value={url} onChange={e => { setUrl(e.target.value); setResult(null); }} onKeyDown={e => e.key === "Enter" && checkClip()} placeholder="https://kick.com/..." autoComplete="url" />
            <button className="paste" onClick={paste} type="button">▣ <span>{ar ? "لصق" : "Paste"}</span></button>
          </div>
          <button className="download" onClick={checkClip} disabled={busy}>
            {busy ? (ar ? "جارٍ التحقق..." : "Checking...") : (ar ? "تحقق من الرابط" : "Find Clip")}
            <span>↗</span>
          </button>

          {result && <div className={`notice ${result.ok ? "success" : "error"}`} role="status">
            <strong>{result.ok ? (ar ? "الرابط جاهز!" : "Clip link is ready!") : (ar ? "الرابط غير صالح" : "Invalid link")}</strong>
            <p>{result.error || result.message}</p>
            {result.ok && result.clipUrl && <>
              <a className="open-kick" href={result.clipUrl} target="_blank" rel="noopener noreferrer">
                {ar ? "افتح الكليب على Kick ↗" : "Open clip on Kick ↗"}
              </a>
              <p className="steps">{ar ? "بعد فتح الصفحة، اضغط زر Download الموجود على Kick. سيتم تنزيل الفيديو بصيغة MP4. التنزيل يتم مباشرة من Kick وليس من خوادم موقعنا." : "On the clip page, click Kick’s Download button. The video will download as an MP4 directly from Kick, not from our servers."}</p>
            </>}
          </div>}

          <div className="safe-note"><span>✓</span> {ar ? "مجاني • بدون تسجيل • بدون روابط تحميل وهمية" : "Free • No sign-up • No fake download links"}</div>
        </div>
        <p className="help-link">{ar ? "الطريقة الرسمية لتنزيل الكليبات:" : "Official instructions:"} <a href="https://help.kick.com/en/articles/7120566-how-to-create-clips-on-kick" target="_blank" rel="noopener noreferrer">{ar ? "مركز مساعدة Kick" : "Kick Help Center"}</a></p>
      </section>

      <footer><span>KICK CLIP DOWNLOADER</span><span>{ar ? "أداة مستقلة — غير تابعة لـ Kick" : "Independent tool — not affiliated with Kick"}</span></footer>
    </main>
  );
}
