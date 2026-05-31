export default function UserList({ users }) {
  return (
    <div>
      <div style={styles.heading}>Users ({users.length})</div>
      {users.map((u, i) => (
        <div key={i} style={styles.user}>🟢 {u}</div>
      ))}
    </div>
  );
}

const styles = {
  heading: { color:"#888", fontSize:12, marginBottom:6 },
  user: { color:"#ccc", fontSize:13, padding:"2px 0" },
};