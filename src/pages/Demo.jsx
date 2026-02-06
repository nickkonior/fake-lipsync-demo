import React, { useRef } from "react";
import { useAudioAnalyser } from "../audio/useAudioAnalyser";
import { useFakeLipsync } from "../lipsync/useFakeLipsync";
import Avatar from "../avatar/Avatar";

export default function Demo() {
  const audioRef = useRef(null);

  // Audio layer
  const { getTimeData } = useAudioAnalyser(audioRef);

  // Fake lipsync layer (0..1)
  const mouthOpen = useFakeLipsync(getTimeData, {
    silenceThreshold: 0.04,
    gain: 6,
    smoothing: 0.75,
  });

  const play = async () => {
    await audioRef.current.play();
  };

  return (
    <div
      style={{
        padding: 32,
        fontFamily: "sans-serif",
        display: "grid",
        gridTemplateColumns: "300px 1fr",
        gap: 40,
        minHeight: "100vh",
        boxSizing: "border-box",
      }}
    >
      {/* LEFT PANEL */}
      <div>
        <h1>Fake Lipsync Demo</h1>

        <audio
          ref={audioRef}
          src="/audio/speech.wav"
          preload="auto"
        />

        <button
          onClick={play}
          style={{
            padding: "8px 16px",
            fontSize: 14,
            cursor: "pointer",
          }}
        >
          ▶️ Play Audio
        </button>

        <div style={{ marginTop: 20 }}>
          <strong>mouthOpen:</strong>{" "}
          {mouthOpen.toFixed(2)}
        </div>
      </div>

      {/* AVATAR STAGE */}
      <div
        style={{
          width: "100%",
          height: 420,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f5f5f5",
          borderRadius: 16,
        }}
      >
        <Avatar mouthOpen={mouthOpen} />
      </div>
    </div>
  );
}
