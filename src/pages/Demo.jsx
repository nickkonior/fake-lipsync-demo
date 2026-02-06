import React, { useRef } from "react";
import { useAudioAnalyser } from "../audio/useAudioAnalyser";
import { useFakeLipsync } from "../lipsync/useFakeLipsync";
import Avatar from "../avatar/Avatar";

export default function Demo() {
  const audioRef = useRef(null);

  // Audio layer
  const { getTimeData } = useAudioAnalyser(audioRef);

  // Fake lipsync layer
  const mouthOpen = useFakeLipsync(getTimeData, {
    silenceThreshold: 0.04,
    gain: 6,
    smoothing: 0.75,
  });

  const play = async () => {
    await audioRef.current.play();
  };

  return (
    <div style={{ padding: 32, fontFamily: "sans-serif" }}>
      <h1>Fake Lipsync Demo</h1>

      <audio
        ref={audioRef}
        src="/audio/speech.wav"
        preload="auto"
      />

      <button onClick={play}>▶️ Play Audio</button>

      <div style={{ marginTop: 20 }}>
        <strong>mouthOpen:</strong> {mouthOpen.toFixed(2)}
      </div>

      {/* Visual test */}
      <div
        style={{
          marginTop: 30,
          width: 220,
          height: 220,
          background: "#eee",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          borderRadius: 16,
        }}
      >
        <div
          style={{
            width: 90,
            height: 10 + mouthOpen * 90,
            background: "#111",
            borderRadius: 999,
            transition: "height 0.05s linear",
          }}
        />
      </div>
    </div>
  );
}
