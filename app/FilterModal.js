"use client";
import { useState, useEffect, useMemo } from "react";
import { X, Search, Check } from "lucide-react";

const ALPHABET = ["ALL", "#", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")];
const TIERS = [
  { key: "ALL", label: "All Bands" },
  { key: "STAR", label: "★ Star" },
  { key: "HOT", label: "🔥 Popular" },
  { key: "UNDERGROUND", label: "Underground" }
];

export default function FilterModal({
  isOpen,
  title,
  options = [],
  selected = [],
  searchable = false,
  showAlphabet = false,
  showTiers = false,
  tabs = null,
  onConfirm,
  onClose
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

  const normalized = useMemo(
    () =>
      options.map((opt) =>
        typeof opt === "string"
          ? { value: opt, label: opt, count: null, tab: null, tier: null }
          : {
              value: opt.value,
              label: opt.label || opt.value,
              count: opt.count ?? null,
              tab: opt.tab || null,
              tier: opt.tier || null
            }
      ),
    [options]
  );

  const filtered = useMemo(() => {
    return normalized.filter((item) => {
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
  }, [normalized, tabs, activeTab, showTiers, tier, query, showAlphabet, letter]);

  if (!isOpen) return null;

  const toggleItem = (val) => {
    setTemp((prev) => (prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val]));
  };

  const visibleItems = filtered.slice(0, 300);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm" onClick={onClose}>
      <div className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between bg-zinc-950 px-6 py-4 text-white">
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-black uppercase tracking-wide text-yellow-400">{title}</h3>
            <span className="rounded-full bg-zinc-800 px-2.5 py-0.5 text-xs font-bold text-zinc-300">
              {filtered.length.toLocaleString()}
            </span>
            {temp.length > 0 && (
              <span className="rounded-full bg-yellow-400 px-2.5 py-0.5 text-xs font-black text-zinc-950">
                {temp.length} selected
              </span>
            )}
          </div>
          <button onClick={onClose} className="rounded-full bg-zinc-800 p-1.5 text-zinc-300 hover:text-yellow-400">
            <X className="h-5 w-5" />
          </button>
        </div>

        {(searchable || showAlphabet || showTiers || tabs || temp.length > 0) && (
          <div className="space-y-3 border-b border-zinc-200 bg-zinc-100 px-6 py-3.5">
            {temp.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-black uppercase tracking-wider text-zinc-500">Selected:</span>
                {temp.map((val) => (
                  <button
                    key={val}
                    onClick={() => toggleItem(val)}
                    className="inline-flex items-center gap-1 rounded-full bg-zinc-950 px-2.5 py-0.5 text-xs font-bold text-yellow-400 hover:bg-zinc-800"
                  >
                    <span>{val}</span>
                    <X className="h-3 w-3" />
                  </button>
                ))}
              </div>
            )}

            {searchable && (
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`Type to search ${title.toLowerCase()}...`}
                  className="w-full rounded-xl border border-zinc-300 bg-white py-2.5 pl-10 pr-9 text-sm font-medium text-zinc-900 focus:border-zinc-950 focus:outline-none"
                />
                {query && (
                  <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-950">
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            )}

            {showTiers && (
              <div className="flex flex-wrap items-center gap-1.5">
                {TIERS.map((tf) => (
                  <button
                    key={tf.key}
                    onClick={() => setTier(tf.key)}
                    className={`rounded-full px-3.5 py-1 text-xs font-extrabold transition ${
                      tier === tf.key
                        ? "bg-zinc-950 text-yellow-400 shadow-sm"
                        : "border border-zinc-300 bg-white text-zinc-800 hover:border-zinc-950"
                    }`}
                  >
                    {tf.label}
                  </button>
                ))}
              </div>
            )}

            {tabs && (
              <div className="flex flex-wrap gap-1.5">
                {tabs.map((t) => (
                  <button
                    key={t}
                    onClick={() => setActiveTab(t)}
                    className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                      activeTab === t
                        ? "bg-zinc-950 text-yellow-400"
                        : "border border-zinc-300 bg-white text-zinc-800 hover:border-zinc-950"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}

            {showAlphabet && (
              <div className="flex flex-wrap gap-1">
                {ALPHABET.map((ch) => (
                  <button
                    key={ch}
                    onClick={() => setLetter(ch)}
                    className={`rounded-md px-2.5 py-1 text-xs font-bold transition ${
                      letter === ch
                        ? "bg-zinc-950 text-yellow-400"
                        : "border border-zinc-200 bg-white text-zinc-800 hover:border-zinc-950"
                    }`}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-5">
          {visibleItems.length === 0 ? (
            <p className="py-12 text-center text-sm font-medium text-zinc-400">No matching options found.</p>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
                {visibleItems.map((item) => {
                  const checked = temp.includes(item.value);
                  return (
                    <button
                      key={item.value}
                      onClick={() => toggleItem(item.value)}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                        checked
                          ? "border-zinc-950 bg-yellow-400/25 font-extrabold text-zinc-950"
                          : "border-zinc-200 bg-white font-medium text-zinc-800 hover:border-zinc-950 hover:bg-zinc-50"
                      }`}
                    >
                      <span className="flex items-center gap-1.5 truncate pr-2">
                        <span className="truncate">{item.label}</span>
                        {item.tier === "STAR" && <span className="shrink-0 text-zinc-950" title="Star">★</span>}
                        {item.tier === "HOT" && <span className="shrink-0" title="Popular">🔥</span>}
                      </span>
                      <span className="flex shrink-0 items-center gap-2">
                        {item.count !== null && <span className="text-xs text-zinc-400">({item.count})</span>}
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded border ${
                            checked ? "border-zinc-950 bg-zinc-950 text-yellow-400" : "border-zinc-300"
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" />}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
              {filtered.length > 300 && (
                <p className="mt-4 text-center text-xs font-semibold text-zinc-500">
                  Showing first 300 of {filtered.length.toLocaleString()} results — use the search bar or A–Z letters above to narrow down.
                </p>
              )}
            </>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-100 px-6 py-3.5">
          <button onClick={() => setTemp([])} className="text-xs font-bold text-zinc-600 hover:text-zinc-950">
            Clear selection
          </button>
          <div className="flex items-center gap-2.5">
            <button
              onClick={onClose}
              className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-bold text-zinc-800 hover:bg-zinc-100"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                onConfirm(temp);
                onClose();
              }}
              className="rounded-lg bg-zinc-950 px-5 py-2 text-xs font-black text-yellow-400 hover:bg-zinc-800"
            >
              Apply Filter {temp.length > 0 ? `(${temp.length})` : ""}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
