"use client";
import { useState, useEffect } from "react";
import { X, Search, Check } from "lucide-react";

const LETTERS = ["ALL", "0-9", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")];

export default function FilterModal({ isOpen, title, options, selected, onConfirm, onClose, searchable = false, showAlphabet = false }) {
  const [temp, setTemp] = useState([]);
  const [q, setQ] = useState("");
  const [letter, setLetter] = useState("ALL");

  useEffect(() => {
    if (isOpen) {
      setTemp(selected || []);
      setQ("");
      setLetter("ALL");
    }
  }, [isOpen, selected]);

  if (!isOpen) return null;

  const normalize = (opt) => (typeof opt === "string" ? { value: opt, count: null } : opt);
  const items = options.map(normalize);

  const matchesLetter = (name) => {
    if (!showAlphabet || letter === "ALL") return true;
    const first = name.trim().charAt(0).toUpperCase();
    if (letter === "0-9") return !/^[A-Z]/.test(first);
    return first === letter;
  };

  const filtered = items.filter((item) => {
    if (q.trim()) return item.value.toLowerCase().includes(q.toLowerCase());
    return matchesLetter(item.value);
  });

  const toggle = (val) => {
    setTemp((prev) => (prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val]));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="flex max-h-[88vh] w-full max-w-2xl flex-col rounded-2xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
          <h3 className="text-base font-black uppercase tracking-wider text-zinc-900">
            Select {title} {temp.length > 0 && <span className="ml-1.5 rounded-full bg-red-600 px-2 py-0.5 text-xs text-white">{temp.length}</span>}
          </h3>
          <button onClick={onClose} className="rounded-full bg-zinc-100 p-1.5 text-zinc-600 hover:bg-zinc-200">
            <X className="h-4 w-4" />
          </button>
        </div>

        {searchable && (
          <div className="border-b border-zinc-200 px-5 py-3">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={`Search ${title.toLowerCase()}...`}
                className="w-full rounded-lg border border-zinc-300 bg-zinc-50 py-2 pl-9 pr-3 text-sm text-zinc-900 focus:border-red-600 focus:bg-white focus:outline-none"
              />
            </div>

            {showAlphabet && !q.trim() && (
              <div className="mt-3 flex flex-wrap gap-1">
                {LETTERS.map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLetter(l)}
                    className={`rounded px-2 py-1 text-xs font-bold transition ${
                      letter === l ? "bg-zinc-950 text-yellow-400" : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-5 py-3">
          {showAlphabet && (
            <p className="mb-2.5 text-xs font-semibold text-zinc-500">
              Showing {filtered.length.toLocaleString("en-US")} {filtered.length === 1 ? "band" : "bands"}
              {letter !== "ALL" && !q.trim() ? ` under "${letter}"` : ""}
            </p>
          )}

          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-zinc-400">No matches found</p>
          ) : (
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {filtered.map((item) => {
                const active = temp.includes(item.value);
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => toggle(item.value)}
                    className={`flex items-center justify-between rounded-lg border px-3 py-2 text-left text-sm font-medium transition ${
                      active ? "border-red-600 bg-red-50 text-red-700" : "border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50"
                    }`}
                  >
                    <span className="truncate pr-2">
                      {item.value}
                      {item.count !== null && <span className="ml-1.5 text-xs font-normal text-zinc-500">({item.count})</span>}
                    </span>
                    <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${active ? "border-red-600 bg-red-600 text-white" : "border-zinc-300"}`}>
                      {active && <Check className="h-3 w-3" />}
                    </span>
                  </button>
                );
              })}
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
            className="rounded-lg bg-zinc-950 px-5 py-2 text-sm font-bold uppercase tracking-wider text-yellow-400 transition hover:bg-zinc-800"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
