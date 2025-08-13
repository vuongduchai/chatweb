import React, { useEffect, useState } from "react";
import io from "socket.io-client";

export default function ChatApp() {
  const username = localStorage.getItem("username");
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState({}); // { user: [ { from, message } ] }

  const styles = {
    container: { display: "flex", height: "100vh", background: "#f5f5f5" },
    sidebar: { width: "250px", background: "#fff", borderRight: "1px solid #ddd", padding: "15px" },
    chatBox: { flex: 1, display: "flex", flexDirection: "column" },
    messages: { flex: 1, padding: "15px", overflowY: "auto" },
    message: { marginBottom: "10px" },
    messageMe: { textAlign: "right" },
    bubbleMe: { background: "#dcf8c6", padding: "6px 10px", borderRadius: "10px", display: "inline-block" },
    bubbleOther: { background: "#fff", padding: "6px 10px", borderRadius: "10px", display: "inline-block" },
    inputArea: { display: "flex", borderTop: "1px solid #ddd" },
    input: { flex: 1, border: "none", padding: "10px" },
    button: { background: "#4caf50", color: "white", border: "none", padding: "10px 20px" },
    onlineUser: { padding: "8px", borderRadius: "5px", cursor: "pointer" },
    currentUser: { background: "#d1ffd6" }
  };

  useEffect(() => {
    const newSocket = io("http://localhost:5001");
    setSocket(newSocket);

    newSocket.emit("join", username);

    newSocket.on("online-users", (users) => {
      setOnlineUsers(users.filter((u) => u !== username));
    });

    newSocket.on("receive-private-message", ({ from, message }) => {
      setChatHistory((prev) => {
        const updated = { ...prev };
        if (!updated[from]) updated[from] = [];
        updated[from].push({ from, message });
        return updated;
      });
    });

    return () => newSocket.disconnect();
  }, [username]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!selectedUser || !message.trim()) return;

    socket.emit("private-message", { to: selectedUser, message, from: username });

    setChatHistory((prev) => {
      const updated = { ...prev };
      if (!updated[selectedUser]) updated[selectedUser] = [];
      updated[selectedUser].push({ from: username, message });
      return updated;
    });

    setMessage("");
  };

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h5>Người đang online</h5>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {onlineUsers.map((user, idx) => (
            <li
              key={idx}
              style={{
                ...styles.onlineUser,
                ...(selectedUser === user ? styles.currentUser : {})
              }}
              onClick={() => setSelectedUser(user)}
            >
              {user}
            </li>
          ))}
        </ul>
      </div>

      <div style={styles.chatBox}>
        <div style={styles.messages}>
          {selectedUser ? (
            chatHistory[selectedUser]?.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  ...styles.message,
                  ...(msg.from === username ? styles.messageMe : {})
                }}
              >
                <span
                  style={msg.from === username ? styles.bubbleMe : styles.bubbleOther}
                >
                  <strong>{msg.from}:</strong> {msg.message}
                </span>
              </div>
            ))
          ) : (
            <p style={{ textAlign: "center", marginTop: "20px" }}>
              Chọn một người để bắt đầu chat
            </p>
          )}
        </div>

        {selectedUser && (
          <form onSubmit={sendMessage} style={styles.inputArea}>
            <input
              type="text"
              placeholder={`Nhắn tin cho ${selectedUser}...`}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={styles.input}
            />
            <button type="submit" style={styles.button}>Gửi</button>
          </form>
        )}
      </div>
    </div>
  );
}
