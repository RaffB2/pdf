import { useState } from "react";

export default function App() {
  const [input, setInput] = useState("");
  const [pdfSrc, setPdfSrc] = useState("");

  const convert = () => {
    if (!input.trim()) return;

    setPdfSrc(
      input.startsWith("data:")
        ? input
        : `data:application/pdf;base64,${input.trim()}`
    );
  };

  const clear = () => {
    setInput("");
    setPdfSrc("");
  };

  return (
    <div style={{ padding: 16 }}>
      <textarea
        placeholder="Paste PDF Base64 here..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          width: "100%",
          height: 120,
          fontFamily: "monospace",
          marginBottom: 12,
        }}
      />

      <div style={{ marginBottom: 16 }}>
        <button onClick={convert}>Convert</button>
        <button onClick={clear} style={{ marginLeft: 8 }}>
          Delete
        </button>
      </div>

      {pdfSrc && (
        <iframe
          title="PDF Preview"
          src={pdfSrc}
          style={{
            width: "100%",
            height: "80vh",
            border: "1px solid #ccc",
          }}
        />
      )}
    </div>
  );
}