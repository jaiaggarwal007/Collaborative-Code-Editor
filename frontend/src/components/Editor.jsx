import MonacoEditor from "@monaco-editor/react";
import { useState } from "react";

const LANGUAGES = [
  { label: "JavaScript", value: "javascript" },
  { label: "Python",     value: "python"     },
  { label: "Java",       value: "java"       },
  { label: "C++",        value: "cpp"        },
];

export default function Editor({ code, onChange }) {
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [output, setOutput] = useState("");
  const [running, setRunning] = useState(false);

  const runCode = async () => {
    setRunning(true);
    setOutput("Running...");

    try {
      const res = await fetch("http://localhost:3001/api/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language: language.value }),
      });
      const data = await res.json();
      setOutput(data.output || data.error || "No output");
    } catch (err) {
      setOutput("Error: " + err.message);
    }

    setRunning(false);
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <div style={styles.toolbar}>
        <select
          style={styles.select}
          value={language.value}
          onChange={(e) =>
            setLanguage(LANGUAGES.find((l) => l.value === e.target.value))
          }
        >
          {LANGUAGES.map((l) => (
            <option key={l.value} value={l.value}>{l.label}</option>
          ))}
        </select>
        <button style={styles.runBtn} onClick={runCode} disabled={running}>
          {running ? "Running..." : "▶ Run"}
        </button>
      </div>

      <MonacoEditor
        height="65%"
        theme="vs-dark"
        language={language.value}
        value={code}
        onChange={(val) => onChange(val || "")}
        options={{ fontSize: 14, minimap: { enabled: false } }}
      />

      <div style={styles.outputPanel}>
        <div style={styles.outputLabel}>Output</div>
        <pre style={styles.outputText}>{output || "Run your code to see output here."}</pre>
      </div>
    </div>
  );
}

const styles = {
  toolbar: { background:"#252526", padding:"6px 12px", borderBottom:"1px solid #333", display:"flex", gap:10, alignItems:"center" },
  select: { background:"#3c3c3c", color:"#fff", border:"none", padding:"4px 8px", borderRadius:4 },
  runBtn: { background:"#2ea043", color:"#fff", border:"none", padding:"5px 18px", borderRadius:4, cursor:"pointer", fontWeight:"bold", fontSize:13 },
  outputPanel: { height:"35%", background:"#1a1a1a", borderTop:"1px solid #333", padding:12, overflowY:"auto" },
  outputLabel: { color:"#888", fontSize:11, marginBottom:6, textTransform:"uppercase" },
  outputText: { color:"#d4d4d4", fontSize:13, margin:0, whiteSpace:"pre-wrap", wordBreak:"break-word" },
};