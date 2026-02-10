
import { useState } from "react";

export default function InputBar({ onSend }) {
  const [value, setValue] = useState("");

  function submit() {
    if (!value.trim()) return;
    onSend(value);
    setValue("");
  }

  return (
    <div className="input-wrapper">
      <div className="input-bar">
        <span className="plus">+</span>

        <input
          type="text"
          placeholder="Ask anything"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
        />

        {/* <span className="mic">🎤</span> */}
        <button className="send" onClick={submit}>➤</button>
      </div>
    </div>
  );
}
