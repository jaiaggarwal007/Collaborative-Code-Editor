import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { io } from "socket.io-client";
import Editor from "../components/Editor";
import Chat from "../components/Chat";
import UserList from "../components/UserList";

const SOCKET_URL = "http://localhost:3001";

export default function Room() {
  const { roomId } = useParams();
  const socketRef = useRef(null);
  const [code, setCode] = useState("// Start coding...");
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const username = localStorage.getItem("username") || "Anonymous";

  useEffect(() => {
    socketRef.current = io(SOCKET_URL);
    const socket = socketRef.current;

    socket.emit("join-room", { roomId, username });

    socket.on("init-code", (initialCode) => setCode(initialCode));
    socket.on("code-update", (newCode) => setCode(newCode));
    socket.on("room-users", (userList) => setUsers(userList));
    socket.on("receive-message", (msg) => setMessages((prev) => [...prev, msg]));

    return () => socket.disconnect();
  }, [roomId, username]);

  const handleCodeChange = (newCode) => {
    setCode(newCode);
    socketRef.current.emit("code-change", { roomId, code: newCode });
  };

  const sendMessage = (message) => {
    socketRef.current.emit("send-message", { roomId, username, message });
  };

  return (
    <div style={styles.container}>
      <div style={styles.sidebar}>
        <div style={styles.roomId}>Room: <b>{roomId}</b></div>
        <UserList users={users} />
        <Chat messages={messages} onSend={sendMessage} />
      </div>
      <div style={styles.main}>
        <Editor code={code} onChange={handleCodeChange} />
      </div>
    </div>
  );
}

const styles = {
  container: { display:"flex", height:"100vh", background:"#1e1e1e" },
  sidebar: { width:260, display:"flex", flexDirection:"column", borderRight:"1px solid #333", padding:12, gap:12 },
  roomId: { color:"#aaa", fontSize:13 },
  main: { flex:1, display:"flex", flexDirection:"column" },
};