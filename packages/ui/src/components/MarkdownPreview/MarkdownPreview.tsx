import React, { forwardRef, HTMLAttributes, Ref } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSanitize from 'rehype-sanitize';

import { cn } from '../utils';

export type MarkdownPreviewProps = {
  /**
   * Markdown content to be rendered
   */
  value: string;
  /**
   * Additional CSS classes to apply to the container
   */
  className?: string;
  /**
   * Whether to enable GitHub Flavored Markdown (tables, strikethrough, task lists, etc.)
   * @default true
   */
  enableGFM?: boolean;
  /**
   * Whether to sanitize HTML content
   * @default true
   */
  sanitize?: boolean;
} & HTMLAttributes<HTMLDivElement>;

/**
 * MarkdownPreview component renders markdown content with GitHub Flavored Markdown support
 * 
 * @example
 * ```tsx
 * <MarkdownPreview value="# Hello World\n\nThis is **bold** text" />
 * ```
 */
export const MarkdownPreview = forwardRef(function MarkdownPreview(
  { 
    value, 
    className, 
    enableGFM = true, 
    sanitize = true,
    ...props 
  }: MarkdownPreviewProps,
  ref: Ref<HTMLDivElement>,
) {
  const remarkPlugins = enableGFM ? [remarkGfm] : [];
  const rehypePlugins = sanitize ? [rehypeSanitize] : [];

  return (
    <div
      ref={ref}
      className={cn(
        'prose prose-slate dark:prose-invert max-w-none',
        'prose-headings:font-semibold prose-headings:tracking-tight',
        'prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl',
        'prose-p:leading-7 prose-p:text-base',
        'prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline',
        'prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:text-sm',
        'prose-pre:bg-gray-900 prose-pre:text-gray-100',
        'prose-blockquote:border-l-4 prose-blockquote:border-gray-300 prose-blockquote:pl-4 prose-blockquote:italic',
        'prose-ul:list-disc prose-ol:list-decimal',
        'prose-li:my-1',
        'prose-table:border-collapse prose-th:border prose-th:border-gray-300 prose-th:p-2 prose-th:bg-gray-50',
        'prose-td:border prose-td:border-gray-300 prose-td:p-2',
        'prose-img:rounded-lg prose-img:shadow-md',
        className,
      )}
      {...props}
    >
      <ReactMarkdown
        remarkPlugins={remarkPlugins}
        rehypePlugins={rehypePlugins}
      >
        {value}
      </ReactMarkdown>
    </div>
  );
});
