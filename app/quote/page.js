"use client";
import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { Search, Copy, Check, Lock, XCircle } from "lucide-react";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
);

export default function QuoteToolPage() {
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [rawInput, setRawInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [items, setItems] = useState([]);
  const [copied, setCopied] = useState(false);

  // Liest automatisch jede Zeile der Kunden-Nachricht (inkl. gleicher Artikel in 2 verschiedenen Größen!)
  const parseCustomerLines = (text) => {
    const lines = String(text || "")
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    const parsed = [];
    for (const line of lines) {
      const codeMatch = line.toUpperCase().match(/\(([A-Z]{1,4}\d{1,8})\)|\b([A-Z]{1,4}\d{1,8})\b/);
      if (!codeMatch) continue;
      const code = codeMatch[1] || codeMatch[2];
      const qtyMatch = line.match(/(\d+)\s*x\b/i);
      const sizeMatch = line.match(/Size:\s*([A-Za-z0-9]+)/i);

      parsed.push({
        code,
        qty: qtyMatch ? qtyMatch[1] : "1",
        size: sizeMatch ? sizeMatch[1].toUpperCase() : ""
      });
    }
    return parsed;
  };

  const loadFromText = async (textToParse, pwd = password) => {
    setErrorMsg("");
    setCopied(false);

    const entries = parseCustomerLines(textToParse);
    if (entries.length === 0) {
      setItems([]);
      return;
    }

    if (!pwd.trim()) {
      setErrorMsg("Please enter your internal password first, then paste the message.");
      return;
    }

    const uniqueCodes = [...new Set(entries.map((e) => e.code))];
    setLoading(true);

    const { data, error } = await supabase.rpc("get_internal_quotes", {
      p_password: pwd,
      p_codes: uniqueCodes
    });

    if (error) {
      setErrorMsg(error.message.includes("Unauthorized") ? "Wrong password." : error.message);
      setLoading(false);
      return;
    }

    setUnlocked(true);
    const foundMap = new Map((data || []).map((d) => [d.product_code.toUpperCase(), d]));

    const built = entries.map((entry) => {
      const prod = foundMap.get(entry.code);
      return {
        code: entry.code,
        found: Boolean(prod),
        product: prod || {
          artist: "Not Found",
          title: entry.code,
          subcategory: "",
          image_1: "",
          supplier: "-",
          cost_price: "-"
        },
        qty: entry.qty,
        size: entry.size,
        sellPrice: "",
        outOfStock: false
      };
    });

    setItems(built);
    setLoading(false);
  };

  // Startet automatisch beim Einfügen/Ändern der Nachricht, sobald das Passwort eingegeben ist
  useEffect(() => {
    if (!rawInput.trim() || !password.trim()) return;
    const timer = setTimeout(() => {
      loadFromText(rawInput, password);
    }, 350);
    return () => clearTimeout(timer);
  }, [rawInput, password]);

  const handleFetch = (e) => {
    e.preventDefault();
    loadFromText(rawInput, password);
  };

  const updateRow = (idx, changes) => {
    setItems((prev) => prev.map((it, i) => (i === idx ? { ...it, ...changes } : it)));
    setCopied(false);
  };

  const generatedMessage = (() => {
    if (items.length === 0) return "";
    const bullets = items
      .map((it) => {
        const p = it.product;
        const sub = p.subcategory || p.category ? ` [${p.subcategory || p.category}]` : "";
        const sz = it.size ? ` - Size: ${it.size}` : "";
        const status = it.outOfStock
          ? " — Out of stock unfortunately"
          : it.sellPrice.trim()
          ? ` — ${it.sellPrice.trim()}`
          : "";
        return `• ${it.qty}x ${p.artist} - ${p.title}${sub}${sz} (${it.code})${status}`;
      })
      .join("\n");

    return `Hi! Here is the availability & pricing for your items:\n${bullets}`;
  })();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  };
