"use client";
import { useState, useEffect } from "react";
import { X, Search, Check } from "lucide-react";

const LETTERS = ["0-9", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""), "ALL"];

export default function FilterModal({
  isOpen, title, options, selected, onConfirm, onClose,
  searchable = false, showAlphabet = false, tabs = null
}) {
  const [temp, setTemp] = useState([]);
  const [q, setQ] = useState("");
  const [activeTab, setActiveTab] = useState("ALL");
  const [showAll, setShowAll] = useState(false);

  const tabList = showAlphabet ? LETTERS : tabs;

  useEffect(() => {
    if (isOpen) {
      setTemp(selected || []);
      setQ("");
      setShowAll(false);
      if (showAlphabet) {
        setActiveTab(options.length > 150 ? "A" : "ALL");
      } else {
        setActiveTab("ALL");
      }
    }
  }, [isOpen, selected, showAlphabet, options.length]);

  if (!isOpen) return null;

  const items = options.map((opt) =>
    typeof opt === "string" ? { value: opt, count: null, tab: null } : { count: null, tab: null, ...opt }
  );

  const matchesTab = (item) => {
    if (!tabList || activeTab === "ALL") return true;
    if (showAlphabet) {
      const clean = item.value.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const first = clean.charAt(0).toUpperCase();
      return activeTab === "0-9" ? !/^[A-Z]/.test(first) : first === activeTab;
    }
    return item.tab === activeTab;
  };

  const filtered = items.filter((item) => {
    if (q.trim()) return item.value.toLowerCase().includes(q.toLowerCase());
    return matchesTab(item);
  });

  const LIMIT = 90;
  const visibleItems = showAlphabet && !q.trim() && !showAll ? filtered.slice(0, LIMIT) : filtered;
  const isWide = Boolean(tabList);

  const toggle = (val) => {
    setTemp((prev) => (prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val]));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2 sm:p-5 backdrop-blur-sm" onClick={onClose}>
      <div
        className={`flex flex-col rounded-2xl bg-white shadow-2xl ${
          isWide ? "h-[90vh] w-full max-w-5xl" : "max-h-[85vh] w-full max-w-2xl"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-3.5">
          <div className="flex items-center gap-3">
            <h3 className="text-base font-black uppercase tracking-wider text-zinc-900 sm:text-lg">
              Select {title}
            </h3>
            {temp.length > 0 && (
              <span className="rounded-full bg-red-600 px-2.5 py-0.5 text-xs font-bold text-white">
                {temp.length} selected
              </span>
            )}
          </div>
          <button onClick={onClose} className="rounded-full bg-zinc-100 p-2 text-zinc-600 hover:bg-zinc-200">
            <X className="h-4 w-4" />
          </button>
        </div>

        {(searchable || tabList) && (
          <div className="border-b border-zinc-200 bg-zinc-50 px-5 py-3">
            {searchable && (
              <div className="relative">
                <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-zinc-400" />
                <input
                  type="text"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={`Search ${title.toLowerCase()}...`}
                  className="w-full rounded-lg border border-zinc-300 bg-white py-2 pl-10 pr-8 text-sm text-zinc-900 focus:border-red-600 focus:outline-none"
                />
                {q && (
                  <button type="button" onClick={() => setQ("")} className="absolute right-2.5 top-2 text-zinc-400 hover:text-zinc-700">
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            )}

            {tabList && !q.trim() && (
              <div className={`${searchable ? "mt-2.5" : ""} flex flex-wrap gap-1.5`}>
                {tabList.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => { setActiveTab(t); setShowAll(false); }}
                    className={`rounded px-2.5 py-1 text-xs font-bold transition ${
                      activeTab === t ? "bg-zinc-950 text-yellow-400 shadow-sm" : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-100"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}

            {temp.length > 0 && (
              <div className="mt-2.5 flex max-h-16 flex-wrap gap-1.5 overflow-y-auto pt-1">
                {temp.map((sel) => (
                  <span
                    key={sel}
                    onClick={() => toggle(sel)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-red-600 px-2.5 py-0.5 text-xs font-semibold text-white hover:bg-red-700"
                  >
                    {sel} <X className="h-3 w-3" />
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-5 py-3">
          {tabList && (
            <p className="mb-3 text-xs font-semibold text-zinc-500">
              Showing {visibleItems.length.toLocaleString("en-US")} of {filtered.length.toLocaleString("en-US")}
              {activeTab !== "ALL" && !q.trim() ? ` under "${activeTab}"` : ""}
            </p>
          )}

          {visibleItems.length === 0 ? (
            <p className="py-12 text-center text-sm text-zinc-400">No matches found</p>
          ) : (
            <div className={`grid gap-x-6 gap-y-1 ${isWide ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"}`}>
              {visibleItems.map((item, i) => {
                const active = temp.includes(item.value);
                return (
                  <button
                    key={`${item.value}-${i}`}
                    type="button"
                    onClick={() => toggle(item.value)}
                    className={`flex items-center gap-2.5 rounded-md px-2 py-1.5 text-left text-sm transition ${
                      active ? "bg-red-50 font-bold text-red-700" : "text-zinc-800 hover:bg-zinc-100"
                    }`}
                  >
                    <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${active ? "border-red-600 bg-red-600 text-white" : "border-zinc-300 bg-white"}`}>
                      {active && <Check className="h-3 w-3" />}
                    </span>
                    <span className="truncate">
                      {item.value}
                      {item.count !== null && <span className="ml-1 text-xs font-normal text-zinc-400">({item.count})</span>}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {showAlphabet && !q.trim() && !showAll && filtered.length > LIMIT && (
            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="rounded-lg border border-zinc-300 bg-zinc-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-zinc-800 hover:bg-zinc-100"
              >
                Show all {filtered.length.toLocaleString("en-US")} under "{activeTab}"
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50 px-5 py-3.5 rounded-b-2xl">
          <button type="button" onClick={() => setTemp([])} className="text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-red-600">
            Clear ({temp.length})
          </button>
          <button
            type="button"
            onClick={() => { onConfirm(temp); onClose(); }}
            className="rounded-lg bg-zinc-950 px-6 py-2 text-sm font-bold uppercase tracking-wider text-yellow-400 transition hover:bg-zinc-800"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
