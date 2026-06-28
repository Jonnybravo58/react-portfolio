import { useState } from 'react';
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{
      background: "#1a1a2e",
      border: "1px solid #6ee7b7",
      borderRadius: "12px",
      padding: "32px",
      marginBottom: "16px",
      textAlign: "center",
      color: "#e2e8f0"
    }}>
      <h2 style={{ color: "#6ee7b7", marginBottom: "8px" }}>
        Click Counter
      </h2>

      <div style={{
        fontSize: "72px",
        fontWeight: "700",
        color: "#6ee7b7",
        lineHeight: "1",
        marginBottom: "24px"
      }}>
        {count}
      </div>

      <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
        <button
          onClick={() => setCount(count + 1)}
          style={{
            background: "#6ee7b7",
            color: "#0f0f1a",
            border: "none",
            padding: "12px 24px",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "700",
            cursor: "pointer"
          }}
        >
          + Add
        </button>

        <button
          onClick={() => setCount(count - 1)}
          style={{
            background: "transparent",
            color: "#6ee7b7",
            border: "1px solid #6ee7b7",
            padding: "12px 24px",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "700",
            cursor: "pointer"
          }}
        >
          - Subtract
        </button>

        <button
          onClick={() => setCount(0)}
          style={{
            background: "transparent",
            color: "#94a3b8",
            border: "1px solid #94a3b8",
            padding: "12px 24px",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "700",
            cursor: "pointer"
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;