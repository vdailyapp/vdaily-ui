import type { Meta, StoryObj } from '@storybook/nextjs';
import { useBrowserBroadcast } from '@vdailyapp/ui';
import React, { useState } from 'react';

const BroadcastDemo = () => {
  const [messages, setMessages] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');

  const { sendMessage } = useBrowserBroadcast('demo-channel', (message: any) => {
    setMessages((prev) => [...prev, `Received: ${message.message} from ${message.form}`]);
  });

  const handleSend = () => {
    if (inputValue.trim()) {
      sendMessage(inputValue);
      setMessages((prev) => [...prev, `Sent: ${inputValue}`]);
      setInputValue('');
    }
  };

  return (
    <div className="max-w-md p-4">
      <h3 className="mb-4 text-lg font-semibold">Broadcast Channel Demo</h3>
      <div className="mb-4">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter message"
          className="mr-2 w-full rounded border border-gray-300 px-3 py-2"
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        />
        <button
          onClick={handleSend}
          className="mt-2 rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
        >
          Send Message
        </button>
      </div>
      <div className="max-h-64 overflow-y-auto rounded border border-gray-200 p-3">
        <h4 className="mb-2 font-medium">Messages:</h4>
        {messages.length === 0 ? (
          <p className="text-gray-500">No messages yet</p>
        ) : (
          <ul className="space-y-1">
            {messages.map((msg, index) => (
              <li key={index} className="text-sm">
                {msg}
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className="mt-2 text-xs text-gray-500">
        Note: Open this story in multiple tabs to see inter-tab communication.
      </p>
    </div>
  );
};

const meta: Meta<typeof BroadcastDemo> = {
  title: 'Hooks/useBrowserBroadcast',
  component: BroadcastDemo,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
