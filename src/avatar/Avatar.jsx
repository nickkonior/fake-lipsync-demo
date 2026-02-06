import React from "react";
import Mouth from "./Mouth";

export default function Avatar({ mouthOpen }) {
  return (
    <div
      style={{
        position: "relative",
        width: 260,
      }}
    >
      <img
        src="/avatar/avatar.png"
        alt="Avatar"
        style={{ width: "100%", borderRadius: 12 }}
      />

      {/* Mouth overlay */}
      <div
        style={{
          position: "absolute",
          bottom: 60, // 🔴 ρύθμισέ το
          left: "50%",
          transform: "translateX(-50%)",
        }}
      >
        <Mouth open={mouthOpen} />
      </div>
    </div>
  );
}
