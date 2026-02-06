import { useRef, useState, useEffect } from "react";

export function useFakeLipsync(getTimeData, options = {}) {
  const {
    silenceThreshold = 0.05,
    gain = 6,
    smoothing = 0.7,
  } = options;

  const [openAmount, setOpenAmount] = useState(0);
  const prevRef = useRef(0);
  const rafRef = useRef(null);

  useEffect(() => {
    let running = true;

    const loop = () => {
      if (!running) return;

      const data = getTimeData?.();
      if (data) {
        let sum = 0;
        for (let i = 0; i < data.length; i++) {
          const v = (data[i] - 128) / 128;
          sum += v * v;
        }
        const rms = Math.sqrt(sum / data.length);

        let target = (rms - silenceThreshold) * gain;
        target = Math.max(0, Math.min(1, target));

        const smooth =
          prevRef.current * smoothing + target * (1 - smoothing);

        prevRef.current = smooth;
        setOpenAmount(smooth);
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      running = false;
      cancelAnimationFrame(rafRef.current);
    };
  }, []); // 🔴 ΚΕΝΟ dependency array

  return openAmount;
}
