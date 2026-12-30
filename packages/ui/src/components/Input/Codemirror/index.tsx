import { lazy, Suspense } from 'react';

import type { CodeMirrorProps } from './CodemirrorEditor';

export type { CodeMirrorProps };

const CodemirrorEditor = lazy(() => import('./CodemirrorEditor'));

export const Codemirror: React.FC<CodeMirrorProps> = (props) => (
  <Suspense fallback={<div className="w-full min-h-[300px]" aria-busy />}>
    <CodemirrorEditor {...props} />
  </Suspense>
);
