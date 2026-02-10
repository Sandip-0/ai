import { useState } from "react";
import { GoogleGenAI } from "@google/genai";
import InputBar from "./InputBar";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export default function Chat() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Heyyy \nWhat’s up? ",
    },
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (text) => {
    if (!text.trim() || loading) return;

    setMessages((prev) => [...prev, { role: "user", text }]);
    setLoading(true);

    try {
      // Gemini API call
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: text,
        config: {
          systemInstruction:
            `
             My name Sandip Adak, i am your trainer. You are Alex AI. Respond like ChatGPT: friendly, helpful, and natural.
             Dont add all time imogis when need you add.
            when you write a code only write code no add comments,that code easy understable.
            
            `
        },
      });

      // show AI response
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: response.text || "No response from AI",
        },
      ]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Something went wrong. Try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat">
      <div className="chat-container">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`message ${msg.role === "user" ? "user" : "assistant"}`}
          >
            {msg.text}
          </div>
        ))}

        {loading && (
          <div className="message assistant typing">Typing…</div>
        )}
      </div>
      <InputBar onSend={handleSend} disabled={loading} />
    </div>
  );
}
