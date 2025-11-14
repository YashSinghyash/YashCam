import React from "react";

export default function Gallery({ items }) {
  if (!items.length) return null;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
        gap: "12px",
        marginTop: "16px",
      }}
    >
      {items.map((item, idx) => (
        <div
          key={idx}
          style={{
            background: "#fff",
            padding: "10px",
            borderRadius: "14px",
            boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
            textAlign: "center",
          }}
        >
          <img
            src={item.dataUrl}
            alt="capture"
            style={{
              width: "100%",
              borderRadius: "10px",
              marginBottom: "8px",
            }}
          />
          <div style={{ fontSize: "12px", color: "#666" }}>
            <div>😊 {item.smileScore}/100</div>
            <div>👤 {item.age} yrs</div>
            <div>
              {item.gender === "male" ? "♂ Male" : "♀ Female"} ({item.genderProb}
              %)
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
