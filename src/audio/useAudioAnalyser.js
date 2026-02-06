import { useEffect, useRef } from "react";

export function useAudioAnalyser(audioRef) {
  const analyserRef = useRef(null);
  const dataArrayRef = useRef(null);

  useEffect(() => {
    if (!audioRef.current) return;

    const audioEl = audioRef.current;

    const audioContext =
      new (window.AudioContext || window.webkitAudioContext)();

    const source = audioContext.createMediaElementSource(audioEl);
    const analyser = audioContext.createAnalyser();

    analyser.fftSize = 2048;

    source.connect(analyser);
    analyser.connect(audioContext.destination);

    analyserRef.current = analyser;
    dataArrayRef.current = new Uint8Array(analyser.fftSize);

    return () => {
      audioContext.close();
    };
  }, [audioRef]);

  const getTimeData = () => {
    if (!analyserRef.current || !dataArrayRef.current) return null;
    analyserRef.current.getByteTimeDomainData(dataArrayRef.current);
    return dataArrayRef.current;
  };

  return {
    analyser: analyserRef.current,
    getTimeData,
  };
}
