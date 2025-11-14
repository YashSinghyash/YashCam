import React, { useState } from "react";
import SmileCam from "./SmileCam";
import Gallery from "./Gallery";

export default function App() {
  const [lastCapture, setLastCapture] = useState(null);
  const [gallery, setGallery] = useState([]); // session-only gallery

  function handleCapture({ dataUrl, smileScore, age, gender, genderProb }) {
    const entry = {
      dataUrl,
      smileScore,
      age,
      gender,
      genderProb,
      ts: Date.now(),
    };
    setLastCapture(entry);
    setGallery((g) => [entry, ...g]);
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: "0px" }}>SmileCam</h1>
      <p style={{ marginTop: "4px", color: "#666" }}>
        Take a selfie → Get smile score + age + gender
      </p>

      <SmileCam onCapture={handleCapture} />

      {lastCapture && (
        <div className="preview">
          <h3 style={{ marginBottom: "8px" }}>
            Smile Score: {lastCapture.smileScore}/100
          </h3>

          <p style={{ margin: "4px 0" }}>Age: {lastCapture.age}</p>
          <p style={{ margin: "4px 0" }}>
            Gender: {lastCapture.gender} ({lastCapture.genderProb}%)
          </p>

          <img src={lastCapture.dataUrl} alt="capture" />
        </div>
      )}

      {gallery.length > 1 && (
        <>
          <h3 style={{ marginTop: "28px" }}>Session Gallery</h3>
          <Gallery items={gallery} />
        </>
      )}
    </div>
  );
}
