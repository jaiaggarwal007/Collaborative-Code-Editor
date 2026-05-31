import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [roomId, setRoomId] = useState("");
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const join = () => {
    if (!roomId.trim() || !username.trim()) return;
    localStorage.setItem("username", username);
    navigate(`/room/${roomId}`);
  };

  const create = () => {
    const id = Math.random().toString(36).substring(2, 8);
    if (!username.trim()) return;
    localStorage.setItem("username", username);
    navigate(`/room/${id}`);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Collaborative Editor</h1>
      <input
        style={styles.input}
        placeholder="Your name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        style={styles.input}
        placeholder="Room ID (to join existing)"
        value={roomId}
        onChange={(e) => setRoomId(e.target.value)}
      />
      <div style={styles.row}>
        <button style={styles.btn} onClick={join}>Join Room</button>
        <button style={{...styles.btn, background: "#2ea043"}} onClick={create}>Create New Room</button>
      </div>
    </div>
  );
}

const styles = {
  container: { display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100vh", background:"#1e1e1e", gap:16 },
  title: { color:"#fff", fontSize:28, marginBottom:16 },
  input: { padding:"10px 16px", width:300, borderRadius:6, border:"1px solid #444", background:"#2d2d2d", color:"#fff", fontSize:15 },
  row: { display:"flex", gap:12 },
  btn: { padding:"10px 24px", borderRadius:6, border:"none", background:"#0d6efd", color:"#fff", fontSize:15, cursor:"pointer" },
};