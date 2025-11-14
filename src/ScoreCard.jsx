import React, { useRef } from "react";
import html2canvas from "html2canvas";

export default function ScoreCard({ data }) {
  const cardRef = useRef(null);

  async function downloadCard() {

    // 🔹 Create a CLEAN clone (no flex, no shadows, no radius)
    const original = cardRef.current;
    const clone = original.cloneNode(true);

    clone.style.position = "fixed";
    clone.style.top = "-9999px";
    clone.style.left = "-9999px";
    clone.style.width = "320px";
    clone.style.background = "#FFF";
    clone.style.borderRadius = "0px";
    clone.style.boxShadow = "none";
    clone.style.transform = "none";
    clone.style.overflow = "visible";

    document.body.appendChild(clone);

    // 🔹 Render clone instead of actual card
    const canvas = await html2canvas(clone, {
      scale: 2,
      backgroundColor: "#FFFFFF",
      useCORS: true,
      allowTaint: true,
    });

    document.body.removeChild(clone);

    const link = document.createElement("a");
    link.download = "smilecard.jpg";
    link.href = canvas.toDataURL("image/jpeg", 0.95);
    link.click();
  }

  return (
    <div style={{ marginTop: "20px" }}>
      <div
        ref={cardRef}
        style={{
          width: "320px",
          margin: "auto",
          padding: "18px",
          background: "#FFFFFF",
          borderRadius: "16px",
          border: "2px solid #18A84B30",
          boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
          textAlign: "center",
          fontFamily: "sans-serif"
        }}
      >
        <h2 style={{ color: "#18A84B", marginTop: 0 }}>Smile Score Card</h2>

        {data.userName && (
          <h3 style={{ marginTop: "0", marginBottom: "12px", color: "#333" }}>
            {data.userName}
          </h3>
        )}

        <img
          src={data.dataUrl}
          alt="selfie"
          style={{
            width: "90%",
            borderRadius: "14px",
            marginBottom: "12px",
            boxShadow: "0 6px 18px rgba(0,0,0,0.15)"
          }}
        />

        <p><strong>Smile Score:</strong> {data.smileScore}/100</p>
        <p><strong>Age Group:</strong> {data.ageGroup}</p>
        <p><strong>Gender:</strong> {data.gender} ({data.genderProb}%)</p>

        <p style={{ fontSize: "12px", color: "#555", marginTop: "10px" }}>
          {new Date(data.ts).toLocaleString()}
        </p>
      </div>

      <button
        onClick={downloadCard}
        style={{
          marginTop: "16px",
          width: "100%",
          background: "#18A84B",
          padding: "12px",
          borderRadius: "10px",
          color: "#FFF",
          border: "none",
          cursor: "pointer"
        }}
      >
        Download Card (JPG)
      </button>
    </div>
  );
}
