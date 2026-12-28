"use client";
import { useState, useEffect } from "react";
import { X, Search, Check } from "lucide-react";

const ALPHABET = ["ALL", "#", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")];
const TIERS = [
  { key: "ALL", label: "All" },
  { key: "STAR", label: "★ Star" },
  { key: "HOT", label: "🔥 Popular" },
  { key: "UNDERGROUND", label: "Underground" }
];

export default function FilterModal({
  isOpen, title, options = [], selected = [],
  searchable = false, showAlphabet = false, showTiers = false,
  tabs = null, onConfirm, onClose
}) {
  const [temp, setTemp] = useState(selected);
  const [query, setQuery] = useState("");
  const [letter, setLetter] = useState("ALL");
  const [tier, setTier] = useState("ALL");
  const [activeTab, setActiveTab] = useState("ALL");

  useEffect(() => {
    if (isOpen) {
      setTemp(selected);
      setQuery("");
      setLetter("ALL");
      setTier("ALL");
      setActiveTab("ALL");
    }
  }, [isOpen, selected]);

  if (!isOpen) return null;

  const toggleItem = (val) => {
    setTemp((prev) => prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val]);
  };

  const normalized = options.map((opt) =>
    typeof opt === "string"
      ? { value: opt, label: opt, count: null, tab: null, tier: null }
      : { value: opt.value, label: opt.label || opt.value, count: opt.count ?? null, tab: opt.tab || null, tier: opt.tier || null }
  );

  const filtered = normalized.filter((item) => {
    if (tabs && activeTab !== "ALL" && item.tab !== activeTab) return false;
    if (showTiers && tier !== "ALL" && item.tier !== tier) return false;
    if (query.trim() && !item.label.toLowerCase().includes(query.toLowerCase())) return false;
    if (showAlphabet && letter !== "ALL") {
      const first = item.label.charAt(0).toUpperCase();
      if (letter === "#") return !/[A-Z]/.test(first);
      return first === letter;
    }
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm" onClick={onClose}>
      <div className="flex max-h-[90vh] w-full max-w-5xl flex-col rounded-2xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <h3 className="text-base font-black uppercase tracking-wide text-zinc-900">{title}</h3>
            <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-bold text-zinc-600">{filtered.length}</span>
            {temp.length > 0 && <span className="rounded-full bg-red-600 px-2.5 py-0.5 text-xs font-bold text-white">{temp.length} selected</span>}
          </div>
          <button onClick={onClose} className="rounded-full p-1 text-zinc-500 hover:bg-zinc-100"><X className="h-5 w-5" /></button>
        </div>

        {(searchable || showAlphabet || showTiers || tabs) && (
          <div className="space-y-2.5 border-b border-zinc-200 bg-zinc-50 px-5 py-3">
            {searchable && (
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${title.toLowerCase()}...`} className="w-full rounded-lg border border-zinc-300 bg-white py-1.5 pl-9 pr-3 text-sm text-zinc-900 focus:border-red-600 focus:outline-none" />
              </div>
            )}

            {tabs && (
              <div className="flex flex-wrap gap-1.5">
                {tabs.map((t) => (
                  <button key={t} onClick={() => setActiveTab(t)} className={`rounded-full px-2.5 py-1 text-xs font-bold transition ${activeTab === t ? "bg-red-600 text-white" : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100"}`}>{t}</button>
                ))}
              </div>
            )}

            {(showAlphabet || showTiers) && (
              <div className="flex flex-wrap items-center gap-1">
                {showAlphabet && ALPHABET.map((ch) => (
                  <button key={ch} onClick={() => setLetter(ch)} className={`rounded px-2 py-0.5 text-xs font-bold transition ${letter === ch ? "bg-red-600 text-white" : "border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-200"}`}>{ch}</button>
                ))}
                {showTiers && (
                  <div className="ml-auto flex flex-wrap items-center gap-1 border-l border-zinc-300 pl-2">
                    {TIERS.map((tf) => (
                      <button key={tf.key} onClick={() => setTier(tf.key)} className={`rounded-full px-2.5 py-0.5 text-xs font-bold transition ${tier === tf.key ? "bg-zinc-950 text-yellow-400" : "border border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-100"}`}>{tf.label}</button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-4">
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-sm text-zinc-400">No matching options found.</p>
          ) : (
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:grid-cols-4">
              {filtered.map((item) => {
                const checked = temp.includes(item.value);
                return (
                  <button key={item.value} onClick={() => toggleItem(item.value)} className={`flex items-center justify-between rounded-md border px-2.5 py-1.5 text-left text-xs transition ${checked ? "border-red-600 bg-red-50 font-bold text-red-900" : "border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400 hover:bg-zinc-50"}`}>
                    <span className="flex items-center gap-1 truncate pr-1">
                      <span className="truncate">{item.label}</span>
                      {item.tier === "STAR" && <span className="shrink-0 text-zinc-950">★</span>}
                      {item.tier === "HOT" && <span className="shrink-0">🔥</span>}
                    </span>
                    <span className="flex shrink-0 items-center gap-1">
                      {item.count !== null && <span className="text-[11px] text-zinc-400">({item.count})</span>}
                      <span className={`flex h-3.5 w-3.5 items-center justify-center rounded border ${checked ? "border-red-600 bg-red-600 text-white" : "border-zinc-300"}`}>
                        {checked && <Check className="h-2.5 w-2.5" />}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50 px-5 py-3">
          <button onClick={() => setTemp([])} className="text-xs font-bold text-zinc-500 hover:text-zinc-900">Clear selection</button>
          <div className="flex items-center gap-2">
            <button onClick={onClose} className="rounded-lg border border-zinc-300 bg-white px-3.5 py-1.5 text-xs font-bold text-zinc-700 hover:bg-zinc-100">Cancel</button>
            <button onClick={() => { onConfirm(temp); onClose(); }} className="rounded-lg bg-red-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-red-700">Apply Filter {temp.length > 0 ? `(${temp.length})` : ""}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
