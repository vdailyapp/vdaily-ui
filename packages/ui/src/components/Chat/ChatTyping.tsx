import React, { forwardRef } from 'react';

import { cn } from '../utils';

import { ChatTypingProps } from './Chat.types';

/**
 * Typing indicator component for chat
 * 
 * @example
 * ```tsx
 * <Chat.Typing users={['John', 'Jane']} />
 * ```
 */
export const ChatTyping = forwardRef<HTMLDivElement, ChatTypingProps>(function ChatTyping(
  {
    users = [],
    className,
    renderTyping,
    ...props
  },
  ref,
) {
  if (users.length === 0 && !renderTyping) {
    return null;
  }

  if (renderTyping) {
    return (
      <div ref={ref} className={className} {...props}>
        {renderTyping(users)}
      </div>
    );
  }

  const typingText = users.length === 1
    ? `${users[0]} is typing...`
    : users.length === 2
    ? `${users[0]} and ${users[1]} are typing...`
    : `${users[0]} and ${users.length - 1} others are typing...`;

  return (
    <div
      ref={ref}
      className={cn('flex items-center gap-2', className)}
      {...props}
    >
      {/* Typing Dots Animation */}
      <div className="flex gap-1">
        <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: '0ms' }} />
        <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: '150ms' }} />
        <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: '300ms' }} />
      </div>
      
      {/* Typing Text */}
      <span className="text-sm text-gray-500">
        {typingText}
      </span>
    </div>
  );
});
