"use client";

import { useState } from "react";

type Result = { ok: boolean; error?: string; message?: string };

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
      if (value) setUrl(value);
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
        <div className="eyebrow"><span className="pulse" /> {ar ? "أداة بسيطة لكليبات Kick" : "THE SIMPLE KICK CLIP TOOL"}</div>
        <h1>{ar ? <>حمّل كليبات <em>Kick</em> بسهولة</> : <>Download Kick Clips <em>Easily.</em></>}</h1>
        <p className="subtitle">{ar ? "الصق رابط الكليب للتحقق من إمكانية الوصول إليه." : "Paste your Kick clip URL and check whether it can be accessed."}</p>

        <div className="download-card">
          <label htmlFor="clip-url">{ar ? "رابط الكليب" : "KICK CLIP URL"}</label>
          <div className="input-row">
            <input id="clip-url" value={url} onChange={e => setUrl(e.target.value)} onKeyDown={e => e.key === "Enter" && checkClip()} placeholder="https://kick.com/..." autoComplete="url" />
            <button className="paste" onClick={paste} type="button">▣ <span>{ar ? "لصق" : "Paste"}</span></button>
          </div>
          <button className="download" onClick={checkClip} disabled={busy}>
            {busy ? (ar ? "جارٍ التحقق..." : "Checking...") : (ar ? "تحقق من الكليب" : "Find Clip")}
            <span>↗</span>
          </button>
          {result && <div className={`notice ${result.ok ? "success" : "error"}`} role="status">
            <strong>{result.ok ? (ar ? "تم التحقق" : "Checked") : (ar ? "تعذر إكمال الطلب" : "Unable to continue")}</strong>
            <p>{ar && result.error?.includes("official") ? "لا توفر واجهة Kick الرسمية حاليًا رابط فيديو مصرحًا به للتنزيل من هذا التطبيق." : (result.error || result.message)}</p>
          </div>}
          <div className="safe-note"><span>✓</span> {ar ? "لا تسجيل دخول • لا اشتراكات • لا روابط وهمية" : "No login • No subscriptions • No fake download links"}</div>
        </div>
      </section>

      <footer><span>KICK CLIP DOWNLOADER</span><span>{ar ? "أداة مستقلة — غير تابعة لـ Kick" : "Independent tool — not affiliated with Kick"}</span></footer>
    </main>
  );
}