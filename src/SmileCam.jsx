import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";

export default function SmileCam({ onCapture }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [score, setScore] = useState(null);

  useEffect(() => {
    async function load() {
      const MODEL_URL = "/models";
      await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
      await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
      await faceapi.nets.ageGenderNet.loadFromUri(MODEL_URL);
      setModelsLoaded(true);
    }
    load();
  }, []);

  useEffect(() => {
    if (!modelsLoaded) return;
    navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
      videoRef.current.srcObject = stream;
      videoRef.current.play();
    });
  }, [modelsLoaded]);

  async function capture() {
    const detection = await faceapi
      .detectSingleFace(
        videoRef.current,
        new faceapi.TinyFaceDetectorOptions()
      )
      .withFaceExpressions()
      .withAgeAndGender();

    if (!detection) return alert("No face detected");

    const smileScore = Math.round((detection.expressions.happy || 0) * 100);

    // ========= AGE GROUP CATEGORY =========
    const rawAge = Math.round(detection.age - 2); // adjust model overestimation

    let ageGroup = "Unknown";

    if (rawAge >= 18 && rawAge <= 32) ageGroup = "Youth";
    else if (rawAge >= 13 && rawAge < 18) ageGroup = "Teen";
    else if (rawAge > 32 && rawAge <= 49) ageGroup = "Adult";
    else if (rawAge >= 50) ageGroup = "Senior";
    else ageGroup = "Child";

    // Gender
    const gender = detection.gender;
    const genderProb = Math.round(detection.genderProbability * 100);

    setScore(smileScore);

    const canvas = canvasRef.current;
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(videoRef.current, 0, 0);

    const dataUrl = canvas.toDataURL("image/png");

    onCapture({
      dataUrl,
      smileScore,
      ageGroup,
      gender,
      genderProb,
      ts: Date.now(),
    });
  }

  return (
    <div style={{ marginTop: "20px" }}>
      <video
        ref={videoRef}
        width="360"
        autoPlay
        muted
        style={{
          borderRadius: "16px",
          boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
        }}
      />

      <canvas ref={canvasRef} style={{ display: "none" }} />

      <button
        onClick={capture}
        disabled={!modelsLoaded}
        style={{ width: "100%", marginTop: "18px" }}
      >
        {modelsLoaded ? "Capture Selfie" : "Loading Models..."}
      </button>

      {score !== null && (
        <h3 style={{ marginTop: "16px", color: "#18A84B" }}>
          Smile Score: {score}/100
        </h3>
      )}
    </div>
  );
}
