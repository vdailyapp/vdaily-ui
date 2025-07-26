import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';

export interface useInfinitiveScrollProps {
  fetchPage: () => Promise<unknown>;
  canFetchMore: boolean;
}

export const InfiniteScrollScreenOffset = () => {
  return <div className="absolute bottom-0 left-0 h-[1px] opacity-0 pointer-events-none"></div>;
};

export function useInfinitiveScroll({
  fetchPage,
  canFetchMore,
}: useInfinitiveScrollProps): (node?: Element | null) => void {
  const { ref: infiniteScrollRef, inView } = useInView({
    rootMargin: '20px',
    threshold: 1,
  });
  useEffect(() => {
    if (inView && canFetchMore) {
      fetchPage();
    }
  }, [inView, canFetchMore]);

  return infiniteScrollRef;
}
