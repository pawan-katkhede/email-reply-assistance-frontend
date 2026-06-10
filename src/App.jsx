import { useState, useRef, useEffect } from "react";
import axios from "axios";

export default function App() {
  const [emailContent, setEmailContent] = useState("");
  const [tone, setTone] = useState("");
  const [generatedReply, setGeneratedReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [dark, setDark] = useState(false);
  const textareaRef = useRef(null);
  const outputRef = useRef(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
  }, [emailContent]);

  useEffect(() => {
    const el = outputRef.current;
    if (!el || !generatedReply) return;
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
  }, [generatedReply]);

  const handleGenerate = async () => {
    if (!emailContent.trim()) {
      setError("Please paste an email first.");
      return;
    }
    setError("");
    setLoading(true);
    setGeneratedReply("");
    try {
      const res = await axios.post( `${import.meta.env.VITE_API_BASE_URL}/api/email/generate`, {
        emailContent,
        tone,
      });
      setGeneratedReply(res.data);
    } catch (err) {
      setError(
        err.response?.data || "Something went wrong. Is your backend running?"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!generatedReply) return;
    navigator.clipboard.writeText(generatedReply);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setEmailContent("");
    setGeneratedReply("");
    setTone("");
    setError("");
  };

  const tones = [
    "Professional",
    "Friendly",
    "Formal",
    "Casual",
    "Apologetic",
    "Assertive",
  ];

  const d = dark;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }

        body {
          font-family: 'Inter', system-ui, sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .spin { animation: spin 0.75s linear infinite; }
        .fade-in { animation: fadeSlideUp 0.35s ease both; }

        .textarea-input:focus {
          outline: none;
          border-color: ${d ? "#818cf8" : "#6366f1"} !important;
          box-shadow: 0 0 0 3px ${d ? "rgba(129,140,248,0.2)" : "rgba(99,102,241,0.15)"} !important;
          background: ${d ? "#1e2030" : "#fff"} !important;
        }

        .textarea-output:focus {
          outline: none;
          border-color: ${d ? "#818cf8" : "#6366f1"} !important;
        }

        .gen-btn:hover:not(:disabled) {
          filter: brightness(1.08);
          transform: translateY(-1px);
          box-shadow: 0 8px 24px ${d ? "rgba(129,140,248,0.45)" : "rgba(99,102,241,0.45)"} !important;
        }

        .gen-btn:active:not(:disabled) {
          transform: translateY(0px);
        }

        .tone-chip:hover {
          border-color: ${d ? "#818cf8" : "#6366f1"} !important;
          color: ${d ? "#818cf8" : "#6366f1"} !important;
        }

        .copy-btn:hover {
          background: ${d ? "#2d3150" : "#f1f5f9"} !important;
        }

        .dark-toggle:hover {
          background: ${d ? "#2d3150" : "#f1f5f9"} !important;
        }

        .clear-btn:hover {
          background: ${d ? "#2d3150" : "#f1f5f9"} !important;
          color: ${d ? "#f87171" : "#ef4444"} !important;
        }

        textarea::-webkit-scrollbar { display: none; }
        textarea { scrollbar-width: none; }
      `}</style>

      <div
        style={{
          minHeight: "100vh",
          background: d
            ? "linear-gradient(145deg, #0f1117 0%, #13151f 50%, #0d1020 100%)"
            : "linear-gradient(145deg, #f5f7ff 0%, #eef0fb 50%, #f7f5ff 100%)",
          position: "relative",
          overflow: "hidden",
          transition: "background 0.3s ease",
        }}
      >
        {/* Ambient blobs */}
        <div
          style={{
            position: "fixed",
            top: "-80px",
            right: "-80px",
            width: "420px",
            height: "420px",
            borderRadius: "50%",
            background: d
              ? "radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 65%)"
              : "radial-gradient(circle, rgba(99,102,241,0.13) 0%, transparent 65%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "fixed",
            bottom: "-60px",
            left: "-60px",
            width: "340px",
            height: "340px",
            borderRadius: "50%",
            background: d
              ? "radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 65%)"
              : "radial-gradient(circle, rgba(168,85,247,0.10) 0%, transparent 65%)",
            pointerEvents: "none",
          }}
        />

        {/* Dark mode toggle — top right */}
        <div
          style={{
            position: "fixed",
            top: "20px",
            right: "24px",
            zIndex: 100,
          }}
        >
          <button
            className="dark-toggle"
            onClick={() => setDark(!d)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "7px",
              padding: "8px 14px",
              borderRadius: "50px",
              border: `1.5px solid ${d ? "#2d3150" : "#e2e8f0"}`,
              background: d ? "#1a1d2e" : "#fff",
              color: d ? "#c7d2fe" : "#475569",
              fontSize: "13px",
              fontWeight: "600",
              cursor: "pointer",
              fontFamily: "inherit",
              transition: "all 0.2s ease",
              boxShadow: d
                ? "0 2px 8px rgba(0,0,0,0.4)"
                : "0 2px 8px rgba(0,0,0,0.06)",
            }}
          >
            <span style={{ fontSize: "15px" }}>{d ? "☀️" : "🌙"}</span>
            {d ? "Light" : "Dark"}
          </button>
        </div>

        {/* Main container */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            maxWidth: "660px",
            margin: "0 auto",
            padding: "52px 20px 64px",
          }}
        >
          {/* Header */}
          <header style={{ textAlign: "center", marginBottom: "40px" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "11px",
                marginBottom: "12px",
              }}
            >
              <div
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "13px",
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "20px",
                  boxShadow: "0 4px 14px rgba(99,102,241,0.4)",
                }}
              >
                ✉️
              </div>
              <span
                style={{
                  fontSize: "27px",
                  fontWeight: "800",
                  color: d ? "#e2e8f0" : "#0f172a",
                  letterSpacing: "-0.6px",
                }}
              >
                ReplyAI
              </span>
            </div>
            <p
              style={{
                fontSize: "15px",
                color: d ? "#94a3b8" : "#64748b",
                fontWeight: "400",
              }}
            >
              Write better replies — without the blank-page dread.
            </p>
          </header>

          {/* Card */}
          <div
            style={{
              background: d ? "#161929" : "#ffffff",
              borderRadius: "22px",
              padding: "34px",
              border: `1px solid ${d ? "#252840" : "#e8ecf4"}`,
              boxShadow: d
                ? "0 0 0 1px #1e2235, 0 24px 60px rgba(0,0,0,0.5)"
                : "0 4px 6px rgba(0,0,0,0.04), 0 20px 50px rgba(99,102,241,0.10)",
              display: "flex",
              flexDirection: "column",
              gap: "26px",
              transition: "background 0.3s ease, border-color 0.3s ease",
            }}
          >
            {/* Step 1 */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "9px",
                    fontSize: "13.5px",
                    fontWeight: "600",
                    color: d ? "#c7d2fe" : "#1e293b",
                  }}
                >
                  <span
                    style={{
                      background: d ? "#1e2340" : "#eef2ff",
                      color: d ? "#818cf8" : "#6366f1",
                      fontSize: "10.5px",
                      fontWeight: "700",
                      padding: "2px 8px",
                      borderRadius: "6px",
                      letterSpacing: "0.06em",
                    }}
                  >
                    01
                  </span>
                  Paste the email you received
                </label>
                {emailContent && (
                  <button
                    className="clear-btn"
                    onClick={handleClear}
                    style={{
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      color: d ? "#64748b" : "#94a3b8",
                      fontSize: "12px",
                      fontWeight: "600",
                      padding: "4px 10px",
                      borderRadius: "6px",
                      fontFamily: "inherit",
                      transition: "all 0.15s",
                    }}
                  >
                    Clear all
                  </button>
                )}
              </div>

              <div style={{ position: "relative" }}>
                <textarea
                  ref={textareaRef}
                  className="textarea-input"
                  value={emailContent}
                  onChange={(e) => setEmailContent(e.target.value)}
                  placeholder="Hey, I just wanted to check in on the project status…"
                  rows={4}
                  style={{
                    width: "100%",
                    minHeight: "112px",
                    resize: "none",
                    overflow: "hidden",
                    border: `1.5px solid ${d ? "#252840" : "#dde3f0"}`,
                    borderRadius: "12px",
                    padding: "13px 16px",
                    fontSize: "14px",
                    lineHeight: "1.75",
                    color: d ? "#e2e8f0" : "#0f172a",
                    fontFamily: "inherit",
                    background: d ? "#1a1d2e" : "#f8faff",
                    boxSizing: "border-box",
                    transition: "border-color 0.2s, background 0.3s",
                  }}
                />
              </div>

              {emailContent && (
                <p
                  style={{
                    margin: 0,
                    fontSize: "11.5px",
                    color: d ? "#475569" : "#94a3b8",
                    textAlign: "right",
                  }}
                >
                  {emailContent.length} characters
                </p>
              )}
            </div>

            {/* Step 2 */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "9px",
                  fontSize: "13.5px",
                  fontWeight: "600",
                  color: d ? "#c7d2fe" : "#1e293b",
                }}
              >
                <span
                  style={{
                    background: d ? "#1e2340" : "#eef2ff",
                    color: d ? "#818cf8" : "#6366f1",
                    fontSize: "10.5px",
                    fontWeight: "700",
                    padding: "2px 8px",
                    borderRadius: "6px",
                    letterSpacing: "0.06em",
                  }}
                >
                  02
                </span>
                Pick a tone
                <span
                  style={{
                    fontWeight: "400",
                    color: d ? "#475569" : "#94a3b8",
                    fontSize: "12.5px",
                  }}
                >
                  (optional)
                </span>
              </label>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {tones.map((t) => (
                  <button
                    key={t}
                    className="tone-chip"
                    onClick={() => setTone(tone === t ? "" : t)}
                    style={{
                      padding: "7px 15px",
                      borderRadius: "50px",
                      border: `1.5px solid ${
                        tone === t
                          ? d ? "#818cf8" : "#6366f1"
                          : d ? "#252840" : "#dde3f0"
                      }`,
                      background:
                        tone === t
                          ? d ? "#1e2340" : "#eef2ff"
                          : d ? "#1a1d2e" : "#fff",
                      fontSize: "13px",
                      fontWeight: tone === t ? "600" : "500",
                      color:
                        tone === t
                          ? d ? "#818cf8" : "#6366f1"
                          : d ? "#94a3b8" : "#64748b",
                      cursor: "pointer",
                      fontFamily: "inherit",
                      transition: "all 0.15s ease",
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Error */}
            {error && (
              <div
                style={{
                  background: d ? "#2a1515" : "#fef2f2",
                  border: `1px solid ${d ? "#7f1d1d" : "#fecaca"}`,
                  borderRadius: "10px",
                  padding: "11px 15px",
                  fontSize: "13px",
                  color: d ? "#f87171" : "#ef4444",
                }}
              >
                {error}
              </div>
            )}

            {/* Generate button */}
            <button
              className="gen-btn"
              onClick={handleGenerate}
              disabled={loading}
              style={{
                width: "100%",
                padding: "15px",
                background:
                  loading
                    ? d ? "#2d3150" : "#a5b4fc"
                    : "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                color: "#ffffff",
                border: "none",
                borderRadius: "12px",
                fontSize: "15px",
                fontWeight: "700",
                cursor: loading ? "not-allowed" : "pointer",
                fontFamily: "inherit",
                letterSpacing: "0.01em",
                transition: "all 0.2s ease",
                boxShadow: loading
                  ? "none"
                  : "0 4px 16px rgba(99,102,241,0.38)",
              }}
            >
              {loading ? (
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                  }}
                >
                  <span
                    className="spin"
                    style={{
                      display: "inline-block",
                      width: "16px",
                      height: "16px",
                      border: "2.5px solid rgba(255,255,255,0.25)",
                      borderTop: "2.5px solid #ffffff",
                      borderRadius: "50%",
                    }}
                  />
                  Generating reply…
                </span>
              ) : (
                "Generate Reply →"
              )}
            </button>

            {/* Step 3 — Output */}
            {generatedReply && (
              <div
                className="fade-in"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  borderTop: `1px solid ${d ? "#252840" : "#e8ecf4"}`,
                  paddingTop: "24px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "9px",
                      fontSize: "13.5px",
                      fontWeight: "600",
                      color: d ? "#c7d2fe" : "#1e293b",
                    }}
                  >
                    <span
                      style={{
                        background: d ? "#1e2340" : "#eef2ff",
                        color: d ? "#818cf8" : "#6366f1",
                        fontSize: "10.5px",
                        fontWeight: "700",
                        padding: "2px 8px",
                        borderRadius: "6px",
                        letterSpacing: "0.06em",
                      }}
                    >
                      03
                    </span>
                    Your reply
                  </label>

                  <button
                    className="copy-btn"
                    onClick={handleCopy}
                    style={{
                      padding: "6px 14px",
                      borderRadius: "8px",
                      border: `1.5px solid ${d ? "#252840" : "#dde3f0"}`,
                      background: copied
                        ? d ? "#14532d" : "#f0fdf4"
                        : d ? "#1a1d2e" : "#fff",
                      fontSize: "12.5px",
                      fontWeight: "600",
                      color: copied
                        ? d ? "#4ade80" : "#16a34a"
                        : d ? "#c7d2fe" : "#334155",
                      cursor: "pointer",
                      fontFamily: "inherit",
                      transition: "all 0.15s ease",
                      border: copied
                        ? `1.5px solid ${d ? "#166534" : "#bbf7d0"}`
                        : `1.5px solid ${d ? "#252840" : "#dde3f0"}`,
                    }}
                  >
                    {copied ? "✓ Copied!" : "Copy text"}
                  </button>
                </div>

                <textarea
                  ref={outputRef}
                  className="textarea-output"
                  value={generatedReply}
                  onChange={(e) => setGeneratedReply(e.target.value)}
                  rows={5}
                  style={{
                    width: "100%",
                    minHeight: "130px",
                    resize: "none",
                    overflow: "hidden",
                    border: `1.5px solid ${d ? "#2d3560" : "#c7d2fe"}`,
                    borderRadius: "12px",
                    padding: "13px 16px",
                    fontSize: "14px",
                    lineHeight: "1.75",
                    color: d ? "#e2e8f0" : "#0f172a",
                    fontFamily: "inherit",
                    background: d ? "#13172a" : "#eef2ff",
                    boxSizing: "border-box",
                    transition: "border-color 0.2s, background 0.3s",
                  }}
                />

                <p
                  style={{
                    margin: 0,
                    fontSize: "11.5px",
                    color: d ? "#475569" : "#94a3b8",
                  }}
                >
                  Feel free to edit before sending ✏️
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          <p
            style={{
              textAlign: "center",
              marginTop: "28px",
              fontSize: "12px",
              color: d ? "#334155" : "#94a3b8",
            }}
          >
            Powered by  Gemini · Your data stays between you and Google 🚀
          </p>
        </div>
      </div>
    </>
  );
}