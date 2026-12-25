"use client";
import { useState } from "react";
import * as XLSX from "xlsx";
import { Upload, CheckCircle, AlertCircle, Lock } from "lucide-react";

export default function AdminUploadPage() {
  const [passwort, setPasswort] = useState("");
  const [eingeloggt, setEingeloggt] = useState(false);
  const [status, setStatus] = useState("");
  const [fortschritt, setFortschritt] = useState(0);
  const [hochladend, setHochladend] = useState(false);

  async function handleFileUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    setHochladend(true);
    setStatus("Lese Excel-Datei ein...");
    setFortschritt(0);

    const data = await file.arrayBuffer();
    const workbook = XLSX.read(data);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(sheet);

    const mapped = rows.map((r, i) => {
      const preisRaw = String(r["Preis"] || r["Price"] || r["price"] || "0").replace(/[£€$,]/g, (m) => (m === "," ? "." : ""));
      const preis = parseFloat(preisRaw) || null;
      return {
        sku: String(r["SKU"] || r["Item no."] || r["Item number"] || r["Catalog #"] || `ITEM-${i}`).trim(),
        supplier: String(r["Supplier"] || r["Lieferant"] || "Intern").trim(),
        artist: String(r["Artist"] || r["Band"] || "").trim(),
        title: String(r["Titel"] || r["Title"] || "").trim(),
        category: String(r["Product Type"] || r["Category"] || r["Format"] || "").trim(),
        sub_category: String(r["Product Type Detail"] || "").trim(),
        price: preis,
        stock_info: String(r["Stock pro Größe"] || r["Stock"] || "").trim(),
        sizes: String(r["Größen"] || r["Sizes"] || "").trim(),
        color: String(r["Colour"] || r["Color"] || "").trim(),
        gender: String(r["Sex"] || r["Gender"] || "").trim(),
        genre: String(r["Genre"] || "").trim(),
        description: String(r["Beschreibung"] || r["Description"] || "").trim(),
        image_1: String(r["Bild 1"] || r["Image 1"] || "").trim(),
        image_2: String(r["Bild 2"] || r["Image 2"] || "").trim(),
        image_3: String(r["Bild 3"] || r["Image 3"] || "").trim(),
        image_4: String(r["Bild 4"] || r["Image 4"] || "").trim(),
        source_url: String(r["Produkt-Link"] || r["URL"] || "").trim(),
      };
    }).filter((item) => item.title || item.sku);

    setStatus(`${mapped.length.toLocaleString("de-DE")} Artikel erkannt. Starte Upload...`);

    const BATCH = 500;
    for (let i = 0; i < mapped.length; i += BATCH) {
      const chunk = mapped.slice(i, i + BATCH);
      const res = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: passwort, items: chunk }),
      });

      if (!res.ok) {
        const err = await res.json();
        setStatus(`Fehler: ${err.error || "Upload fehlgeschlagen"}`);
        setHochladend(false);
        return;
      }

      const pct = Math.min(100, Math.round(((i + chunk.length) / mapped.length) * 100));
      setFortschritt(pct);
      setStatus(`Hochgeladen: ${Math.min(i + chunk.length, mapped.length).toLocaleString("de-DE")} / ${mapped.length.toLocaleString("de-DE")} (${pct}%)`);
    }

    setStatus(`FERTIG! Alle ${mapped.length.toLocaleString("de-DE")} Artikel sind jetzt live im Katalog.`);
    setHochladend(false);
  }

  if (!eingeloggt) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-4">
        <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-xl">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900 text-white">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-center text-xl font-black text-zinc-900">Admin Katalog-Upload</h1>
          <input
            type="password"
            value={passwort}
            onChange={(e) => setPasswort(e.target.value)}
            placeholder="Admin-Passwort eingeben"
            className="mt-5 w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm"
          />
          <button
            onClick={() => passwort && setEingeloggt(true)}
            className="mt-4 w-full rounded-lg bg-zinc-950 py-2.5 text-sm font-bold text-white hover:bg-zinc-800"
          >
            Anmelden
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 p-8">
      <div className="mx-auto max-w-xl rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-black text-zinc-950">Excel-Katalog hochladen</h1>
        <p className="mt-1 text-sm text-zinc-500">Wähle deine Master-Excel (.xlsx oder .csv) aus.</p>
        <label className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-300 bg-zinc-50 p-10 transition hover:border-zinc-900">
          <Upload className="h-10 w-10 text-zinc-400" />
          <span className="mt-3 text-sm font-bold text-zinc-800">Excel- oder CSV-Datei auswählen</span>
          <input type="file" accept=".xlsx,.xls,.csv" disabled={hochladend} onChange={handleFileUpload} className="hidden" />
        </label>
        {status && (
          <div className="mt-6 rounded-xl bg-zinc-100 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-zinc-800">
              {fortschritt === 100 ? <CheckCircle className="h-5 w-5 text-green-600" /> : <AlertCircle className="h-5 w-5 text-zinc-600" />}
              <span>{status}</span>
            </div>
            {fortschritt > 0 && (
              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-zinc-200">
                <div className="h-full bg-red-600 transition-all" style={{ width: `${fortschritt}%` }} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
