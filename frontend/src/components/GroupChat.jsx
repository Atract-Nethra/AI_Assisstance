import { useEffect, useState } from "react";
import { sendMessage, getMessages } from "../services/chatService";

export default function GroupChat({ chatId, canPost }) {
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    getMessages(chatId, setMessages);
  }, [chatId]);

  const send = async () => {
    if (!text) return;
    await sendMessage(chatId, text);
    setText("");
  };

  return (
    <div className="ai-card">
      <h3 className="font-semibold mb-2">Group Chat</h3>

      <div className="h-40 overflow-y-auto mb-3">
        {messages.map((m, i) => (
          <div key={i} className="text-sm mb-1">
            <strong>{m.sender}</strong>: {m.text}
          </div>
        ))}
      </div>

      {canPost && (
        <>
          <input
            className="input mb-2"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button className="btn-primary w-full" onClick={send}>
            Send
          </button>
        </>
      )}
    </div>
  );
}
