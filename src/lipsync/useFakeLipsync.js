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
    if (!getTimeData) return;

    const loop = () => {
      const data = getTimeData();
      if (data) {
        // RMS calculation
        let sum = 0;
        for (let i = 0; i < data.length; i++) {
          const v = (data[i] - 128) / 128;
          sum += v * v;
        }
        const rms = Math.sqrt(sum / data.length);

        // Threshold + amplification
        let target = (rms - silenceThreshold) * gain;
        target = Math.max(0, Math.min(1, target));

        // Smoothing
        const smooth =
          prevRef.current * smoothing + target * (1 - smoothing);

        prevRef.current = smooth;
        setOpenAmount(smooth);
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    loop();

    return () => cancelAnimationFrame(rafRef.current);
  }, [getTimeData, silenceThreshold, gain, smoothing]);

  return openAmount;
}
