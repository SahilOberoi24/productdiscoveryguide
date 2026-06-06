"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Module } from "@/lib/types";
import { downloadModuleNote } from "@/lib/downloadNotes";

interface Props {
  module: Module;
  initialNote: string;
  onSave: (note: string) => void;
}

export default function NotesPanel({ module, initialNote, onSave }: Props) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(initialNote);
  const [saved, setSaved] = useState(true);

  const handleChange = useCallback((val: string) => {
    setText(val);
    setSaved(false);
  }, []);

  const handleSave = useCallback(() => {
    onSave(text);
    setSaved(true);
  }, [text, onSave]);

  const hasContent = text.trim().length > 0;
  const wordCount  = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div className="mt-8">
      {/* Toggle button */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-xl w-full transition-all"
        style={{
          background: open ? "var(--accent-bg)" : "var(--bg-card)",
          border: "1px solid",
          borderColor: open ? "var(--accent)" : "var(--border)",
          color: open ? "var(--accent-text)" : "var(--text-2)",
        }}>
        <span>📝</span>
        <span>Module Notes</span>
        {hasContent && !open && (
          <span className="ml-2 text-xs px-2 py-0.5 rounded-full"
            style={{ background: "var(--accent-bg)", color: "var(--accent)" }}>
            {wordCount} words
          </span>
        )}
        <span className="ml-auto text-xs" style={{ color: "var(--text-muted)" }}>{open ? "▲" : "▼"}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden">

            <div className="mt-2 rounded-xl overflow-hidden"
              style={{ border: "1px solid var(--border)", background: "var(--bg-card)" }}>

              {/* Header */}
              <div className="px-4 py-2.5 border-b flex items-center justify-between"
                style={{ borderColor: "var(--border)", background: "var(--bg)" }}>
                <div>
                  <p className="text-xs font-semibold" style={{ color: "var(--text-2)" }}>
                    {module.title}
                  </p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>Saved locally · auto-saved on blur</p>
                </div>
                <div className="flex items-center gap-2">
                  {!saved && <span className="text-xs" style={{ color: "var(--warning)" }}>● Unsaved</span>}
                  {saved && hasContent && <span className="text-xs" style={{ color: "var(--success)" }}>✓ Saved</span>}
                  <button onClick={handleSave}
                    className="px-3 py-1 rounded-lg text-xs font-semibold"
                    style={{ background: "var(--accent)", color: "#fff" }}>
                    Save
                  </button>
                </div>
              </div>

              {/* Textarea */}
              <textarea
                value={text}
                onChange={(e) => handleChange(e.target.value)}
                onBlur={handleSave}
                placeholder={`Your notes for this module...\n\nTry:\n• Key takeaways\n• Questions that came up\n• How this applies to your current product\n• Things you disagree with`}
                rows={7}
                className="w-full p-4 text-sm resize-none outline-none"
                style={{ background: "var(--bg-card)", color: "var(--text-1)", lineHeight: 1.65 }}
              />

              {/* Footer: stats + actions */}
              <div className="px-4 py-2.5 border-t flex items-center justify-between gap-3"
                style={{ borderColor: "var(--border)", background: "var(--bg)" }}>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {text.length} chars · {wordCount} words
                </p>

                <div className="flex items-center gap-2">
                  {/* Download buttons — only when there's content */}
                  {hasContent && (
                    <>
                      <button
                        onClick={() => { handleSave(); downloadModuleNote(module, text, "md"); }}
                        className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg transition-all font-medium"
                        style={{ background: "var(--accent-bg)", color: "var(--accent-text)", border: "1px solid var(--accent)44" }}
                        title="Download as Markdown">
                        ⬇ .md
                      </button>
                      <button
                        onClick={() => { handleSave(); downloadModuleNote(module, text, "txt"); }}
                        className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg transition-all font-medium"
                        style={{ background: "var(--bg-card)", color: "var(--text-2)", border: "1px solid var(--border)" }}
                        title="Download as plain text">
                        ⬇ .txt
                      </button>
                      <span className="text-xs" style={{ color: "var(--border)" }}>|</span>
                      <button
                        onClick={() => { handleChange(""); onSave(""); }}
                        className="text-xs"
                        style={{ color: "var(--text-muted)" }}>
                        Clear
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Quick prompts */}
            <div className="mt-2 flex flex-wrap gap-2">
              {[
                "💡 Key insight",
                "❓ Open question",
                "🔗 Relates to my product",
                "⚠️ Disagree with this",
                "✅ Action item",
              ].map((p) => (
                <button key={p}
                  onClick={() => handleChange(text + (text ? "\n" : "") + p + ": ")}
                  className="text-xs px-2.5 py-1 rounded-full transition-all"
                  style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-3)" }}>
                  {p}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
