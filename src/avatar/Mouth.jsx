import React from "react";

export default function Mouth({ open }) {
  return (
    <div
      style={{
        width: 80,
        height: 10 + open * 60,
        background: "#111",
        borderRadius: 999,
        transition: "height 0.05s linear",
      }}
    />
  );
}
