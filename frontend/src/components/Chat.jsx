import { useState } from "react";

export default function Chat({ messages, onSend }) {
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  };

  return (
    <div style={styles.container}>
      <div style={styles.heading}>Chat</div>
      <div style={styles.messages}>
        {messages.map((m, i) => (
          <div key={i} style={styles.msg}>
            <b style={{ color:"#79b8ff" }}>{m.username}: </b>
            <span style={{ color:"#ccc" }}>{m.message}</span>
          </div>
        ))}
      </div>
      <div style={styles.inputRow}>
        <input
          style={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Message..."
        />
        <button style={styles.btn} onClick={send}>Send</button>
      </div>
    </div>
  );
}

const styles = {
  container: { flex:1, display:"flex", flexDirection:"column", minHeight:0 },
  heading: { color:"#888", fontSize:12, marginBottom:6 },
  messages: { flex:1, overflowY:"auto", display:"flex", flexDirection:"column", gap:4 },
  msg: { fontSize:12, wordBreak:"break-word" },
  inputRow: { display:"flex", gap:6, marginTop:8 },
  input: { flex:1, background:"#2d2d2d", border:"1px solid #444", borderRadius:4, padding:"4px 8px", color:"#fff", fontSize:12 },
  btn: { background:"#0d6efd", border:"none", borderRadius:4, color:"#fff", padding:"4px 10px", cursor:"pointer", fontSize:12 },
};