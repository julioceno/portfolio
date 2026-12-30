import { useCallback, useState, type SyntheticEvent } from 'react';

type PortraitStatus = 'pending' | 'ready' | 'failed';

export function usePortraitReadiness() {
  const [status, setStatus] = useState<PortraitStatus>('pending');

  const imageRef = useCallback((image: HTMLImageElement | null) => {
    if (!image) return;

    const handleError = () => setStatus('failed');
    // Next Image reassigns src when given onError to replay errors during hydration.
    image.addEventListener('error', handleError, { once: true });

    if (image.complete && image.naturalWidth === 0) {
      handleError();
    }

    return () => image.removeEventListener('error', handleError);
  }, []);

  function handleLoad(event: SyntheticEvent<HTMLImageElement>) {
    // Next Image waits for decode() and also calls onLoad for an already cached image.
    setStatus(event.currentTarget.naturalWidth > 0 ? 'ready' : 'failed');
  }

  return { status, imageRef, handleLoad };
}
