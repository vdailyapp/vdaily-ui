import { lazy, Suspense } from 'react';

import type { MarkdownEditorProps } from './MarkdownEditor';

export type { MarkdownEditorProps };

const LazyMarkdownEditor = lazy(() => import('./MarkdownEditor'));

/** Markdown editor with optional live preview. The editor is downloaded the first time it is rendered. */
export const MarkdownEditor: React.FC<MarkdownEditorProps> = (props) => (
  <Suspense fallback={<div style={{ height: props.height ?? '400px', width: props.width }} aria-busy />}>
    <LazyMarkdownEditor {...props} />
  </Suspense>
);
