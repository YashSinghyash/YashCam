import React, { useState } from "react";
import SmileCam from "./SmileCam";
import Gallery from "./Gallery";
import ScoreCard from "./ScoreCard";

export default function App() {
  const [userName, setUserName] = useState("");
  const [lastCapture, setLastCapture] = useState(null);
  const [gallery, setGallery] = useState([]);

  function handleCapture({ dataUrl, smileScore, ageGroup, gender, genderProb, ts }) {
    const entry = {
      dataUrl,
      smileScore,
      ageGroup,
      gender,
      genderProb,
      ts,
      userName,  // <-- ADD NAME HERE
    };

    setLastCapture(entry);
    setGallery((g) => [entry, ...g]);
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: "0px" }}>YashKaCam</h1>
      <p style={{ marginTop: "4px", color: "#666" }}>
        Enter name → Capture selfie → Download Score Card
      </p>

      {/* NAME INPUT */}
      <input
        type="text"
        placeholder="Enter your name..."
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "10px",
          border: "2px solid #18A84B40",
          marginBottom: "16px",
          fontSize: "16px"
        }}
      />

      <SmileCam onCapture={handleCapture} />

      {lastCapture && <ScoreCard data={lastCapture} />}

      {gallery.length > 1 && (
        <>
          <h3 style={{ marginTop: "28px" }}>Session Gallery</h3>
          <Gallery items={gallery} />
        </>
      )}
    </div>
  );
}
