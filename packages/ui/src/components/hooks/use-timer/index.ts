import { useCallback, useEffect, useRef } from 'react';

export const useTimer = (callback: () => void, time: number) => {
  const workerRef = useRef<Worker>();

  const handleFunc = useCallback(() => {
    callback();
  }, [callback]);

  useEffect(() => {
    const worker = new Worker(new URL('./worker.js', import.meta.url));
    workerRef.current = worker;
    worker.onmessage = (e) => {
      handleFunc();
    };
    worker.postMessage({
      type: 'start',
      time,
    });

    return () => {
      worker.postMessage({
        type: 'stop',
      });
      worker.terminate();
    };
  }, [handleFunc]);

  const start = useCallback(() => {
    workerRef.current?.postMessage({
      type: 'start',
      time,
    });
  }, []);

  const stop = useCallback(() => {
    workerRef.current?.postMessage({
      type: 'stop',
    });
  }, []);

  return { start, stop };
};
