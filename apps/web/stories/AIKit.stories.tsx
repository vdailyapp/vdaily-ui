import type { Meta, StoryObj } from '@storybook/nextjs';
import { useState, useRef } from 'react';
import { Chat, ChatMessage, Icon } from '@vdailyapp/ui';
import { Terminal, Image as ImageIcon, FileText, Wand2 } from 'lucide-react';

const meta: Meta = {
  title: 'AI/AI Kit',
  tags: ['autodocs'],
};

export default meta;

export const AIConversationalKit: StoryObj = {
  render: () => {
    const [messages, setMessages] = useState<ChatMessage[]>([
      {
        id: '1',
        content:
          '# Welcome to VDaily AI Kit\n\nI am your AI assistant. You can ask me to write code, generate images, or summarize documents.\n\nTry typing `/` to see available commands!',
        sender: {
          id: 'ai',
          name: 'VDaily AI',
          avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=ai',
        },
        timestamp: new Date(),
        isCurrentUser: false,
      },
    ]);
    const [isTyping, setIsTyping] = useState(false);
    const streamingMessageRef = useRef<string>('');

    const aiCommands = [
      { command: '/code', description: 'Generate a code snippet', icon: <Terminal size={16} /> },
      {
        command: '/image',
        description: 'Generate an image from prompt',
        icon: <ImageIcon size={16} />,
      },
      {
        command: '/summarize',
        description: 'Summarize the attached document',
        icon: <FileText size={16} />,
      },
      { command: '/fix', description: 'Fix the provided code block', icon: <Wand2 size={16} /> },
    ];

    const simulateStreaming = (content: string) => {
      setIsTyping(false);
      const messageId = `${Date.now()}-ai`;

      // Create an empty streaming message
      const initialMessage: ChatMessage = {
        id: messageId,
        content: '',
        sender: {
          id: 'ai',
          name: 'VDaily AI',
          avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=ai',
        },
        timestamp: new Date(),
        isCurrentUser: false,
        isStreaming: true,
      };

      setMessages((prev) => [...prev, initialMessage]);

      let index = 0;
      streamingMessageRef.current = '';

      const interval = setInterval(() => {
        if (index < content.length) {
          // Add 1-3 characters at a time for more natural feel
          const chunk = content.slice(index, index + Math.floor(Math.random() * 3) + 1);
          streamingMessageRef.current += chunk;
          index += chunk.length;

          setMessages((prev) =>
            prev.map((m) =>
              m.id === messageId ? { ...m, content: streamingMessageRef.current } : m,
            ),
          );
        } else {
          clearInterval(interval);
          setMessages((prev) =>
            prev.map((m) => (m.id === messageId ? { ...m, isStreaming: false } : m)),
          );
        }
      }, 30);
    };

    const handleSend = (content: string) => {
      const userMsg: ChatMessage = {
        id: `${Date.now()}`,
        content,
        sender: {
          id: 'user',
          name: 'You',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=you',
        },
        timestamp: new Date(),
        isCurrentUser: true,
      };

      setMessages((prev) => [...prev, userMsg]);

      // AI "Thinking" state
      setIsTyping(true);

      setTimeout(() => {
        if (content.startsWith('/code')) {
          simulateStreaming(
            "Certainly! Here is a React component for a simple counter:\n\n```tsx\nimport React, { useState } from 'react';\n\nexport const Counter = () => {\n  const [count, setCount] = useState(0);\n  return (\n    <button onClick={() => setCount(count + 1)}>\n      Count is {count}\n    </button>\n  );\n};\n```\n\nYou can click the 'Apply' button to use this code.",
          );
        } else if (content.startsWith('/image')) {
          simulateStreaming(
            "I've generated an image based on your prompt. \n\n![Generated Image](https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60)",
          );
        } else {
          simulateStreaming(
            'I received your message: "' + content + '". How else can I help you today?',
          );
        }
      }, 1500);
    };

    const handleApplyCode = (code: string, lang?: string) => {
      alert(`Applying ${lang} code:\n\n${code}`);
    };

    return (
      <div className="mx-auto max-w-3xl rounded-xl bg-gray-50 p-4">
        <Chat.Container
          messages={messages}
          height={700}
          showTyping={isTyping}
          typingIndicator={<Chat.Typing isAI />}
          onApplyCode={handleApplyCode}
        >
          <Chat.Input
            placeholder="Type / for commands or ask anything..."
            commands={aiCommands}
            onSend={handleSend}
            multiline
            rows={2}
          />
        </Chat.Container>
      </div>
    );
  },
};
