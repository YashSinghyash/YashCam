import React, { useRef } from "react";
import html2canvas from "html2canvas";

export default function ScoreCard({ data }) {
  const cardRef = useRef(null);

  async function downloadCard() {
    const original = cardRef.current;
    const clone = original.cloneNode(true);

    clone.style.position = "fixed";
    clone.style.top = "-9999px";
    clone.style.left = "-9999px";
    clone.style.width = "360px";
    clone.style.background = "#FFF";
    clone.style.borderRadius = "0px";
    clone.style.boxShadow = "none";
    clone.style.transform = "none";
    clone.style.overflow = "visible";

    document.body.appendChild(clone);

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
          width: "360px",
          margin: "auto",
          padding: "0",
          background: "#FFFFFF",
          borderRadius: "18px",
          border: "2px solid #18A84B50",
          boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
          fontFamily: "sans-serif",
          overflow: "hidden"
        }}
      >

        {/* HEADER */}
        <div
          style={{
            background: "#18A84B",
            padding: "14px",
            color: "white",
            fontSize: "20px",
            fontWeight: "700",
            textAlign: "center"
          }}
        >
          Smile Score Card
        </div>

        {/* PHOTO SECTION */}
        <div style={{ padding: "16px", textAlign: "center" }}>
          <img
            src={data.dataUrl}
            alt="selfie"
            style={{
              width: "88%",
              borderRadius: "14px",
              border: "3px solid #18A84B80",
              boxShadow: "0 6px 18px rgba(0,0,0,0.18)"
            }}
          />

          {/* NAME */}
          {data.userName && (
            <h2
              style={{
                marginTop: "14px",
                marginBottom: "4px",
                color: "#222",
                fontWeight: "700"
              }}
            >
              {data.userName}
            </h2>
          )}
        </div>

        {/* DIVIDER */}
        <div
          style={{
            height: "2px",
            width: "90%",
            margin: "10px auto",
            background: "#18A84B40",
            borderRadius: "2px"
          }}
        />

        {/* DETAILS */}
        <div style={{ padding: "10px 22px", fontSize: "16px", color: "#333" }}>

          {/* Smile Score Badge */}
          <div
            style={{
              background: "#18A84B20",
              padding: "8px 14px",
              borderRadius: "10px",
              marginBottom: "12px",
              display: "inline-block",
              fontWeight: "600",
              color: "#18A84B"
            }}
          >
            😊 Smile Score: <strong>{data.smileScore}/100</strong>
          </div>

          {/* Age Group */}
          <div
            style={{
              background: "#E7FFE8",
              padding: "8px 14px",
              borderRadius: "10px",
              marginBottom: "12px",
              display: "inline-block",
              fontWeight: "600",
              color: "#1A7A2F"
            }}
          >
            🎯 Age Group: <strong>{data.ageGroup}</strong>
          </div>

          {/* Gender */}
          <div
            style={{
              background: "#18A84B20",
              padding: "8px 14px",
              borderRadius: "10px",
              marginBottom: "12px",
              display: "inline-block",
              fontWeight: "600",
              color: "#18A84B"
            }}
          >
            {data.gender === "male" ? "♂ Male" : "♀ Female"} ({data.genderProb}%)
          </div>

          {/* Timestamp */}
          <p
            style={{
              marginTop: "16px",
              fontSize: "12px",
              textAlign: "center",
              color: "#777"
            }}
          >
            Captured on: {new Date(data.ts).toLocaleString()}
          </p>
        </div>
      </div>

      {/* DOWNLOAD BUTTON */}
      <button
        onClick={downloadCard}
        style={{
          marginTop: "18px",
          width: "100%",
          background: "#18A84B",
          padding: "12px",
          borderRadius: "10px",
          color: "#FFF",
          border: "none",
          cursor: "pointer",
          fontSize: "16px"
        }}
      >
        Download Score Card (JPG)
      </button>
    </div>
  );
}
