import type { Meta, StoryObj } from '@storybook/nextjs';
import { useState } from 'react';

import { Chat, ChatMessage } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Chat.Container>;
type ComponentStory = StoryObj<typeof Chat.Container>;

const meta: ComponentMeta = {
  title: 'UI/Chat',
  component: Chat.Container,
  tags: ['autodocs'],
};

export default meta;

const sampleMessages: ChatMessage[] = [
  {
    id: '1',
    content: 'Hey! How are you doing?',
    sender: {
      id: 'user1',
      name: 'John Doe',
      avatar: 'https://i.pravatar.cc/150?img=1',
    },
    timestamp: new Date(Date.now() - 3600000),
    isCurrentUser: false,
  },
  {
    id: '2',
    content: "I'm doing great! Just working on some new features.",
    sender: {
      id: 'user2',
      name: 'You',
      avatar: 'https://i.pravatar.cc/150?img=2',
    },
    timestamp: new Date(Date.now() - 3000000),
    isCurrentUser: true,
  },
  {
    id: '3',
    content: 'That sounds awesome! What are you building?',
    sender: {
      id: 'user1',
      name: 'John Doe',
      avatar: 'https://i.pravatar.cc/150?img=1',
    },
    timestamp: new Date(Date.now() - 2400000),
    isCurrentUser: false,
  },
  {
    id: '4',
    content: "A new chat component for our UI library. It's coming along nicely!",
    sender: {
      id: 'user2',
      name: 'You',
      avatar: 'https://i.pravatar.cc/150?img=2',
    },
    timestamp: new Date(Date.now() - 1800000),
    isCurrentUser: true,
  },
  {
    id: '5',
    content: 'Awesome! Can you show me how it works?',
    sender: {
      id: 'user1',
      name: 'John Doe',
      avatar: 'https://i.pravatar.cc/150?img=1',
    },
    timestamp: new Date(Date.now() - 1200000),
    isCurrentUser: false,
  },
  {
    id: '6',
    content: 'Sure! It supports messages, avatars, timestamps, and typing indicators.',
    sender: {
      id: 'user2',
      name: 'You',
      avatar: 'https://i.pravatar.cc/150?img=2',
    },
    timestamp: new Date(Date.now() - 600000),
    isCurrentUser: true,
  },
];

export const Default: ComponentStory = {
  args: {
    messages: sampleMessages,
    height: '600px',
  },
};

export const WithInput: ComponentStory = {
  render: () => {
    const [messages, setMessages] = useState<ChatMessage[]>(sampleMessages);

    const handleSend = (message: string) => {
      const newMessage: ChatMessage = {
        id: `${Date.now()}`,
        content: message,
        sender: {
          id: 'user2',
          name: 'You',
          avatar: 'https://i.pravatar.cc/150?img=2',
        },
        timestamp: new Date(),
        isCurrentUser: true,
      };
      setMessages([...messages, newMessage]);
    };

    return (
      <Chat.Container messages={messages} height="600px">
        <Chat.Input
          placeholder="Type your message..."
          onSend={handleSend}
        />
      </Chat.Container>
    );
  },
};

export const WithTypingIndicator: ComponentStory = {
  render: () => {
    const [messages, setMessages] = useState<ChatMessage[]>(sampleMessages);
    const [isTyping, setIsTyping] = useState(false);

    const handleSend = (message: string) => {
      const newMessage: ChatMessage = {
        id: `${Date.now()}`,
        content: message,
        sender: {
          id: 'user2',
          name: 'You',
          avatar: 'https://i.pravatar.cc/150?img=2',
        },
        timestamp: new Date(),
        isCurrentUser: true,
      };

      setMessages([...messages, newMessage]);

      // Simulate typing indicator and response
      setTimeout(() => {
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          const response: ChatMessage = {
            id: `${Date.now() + 1}`,
            content: 'Thanks for your message! This is an automated response.',
            sender: {
              id: 'user1',
              name: 'John Doe',
              avatar: 'https://i.pravatar.cc/150?img=1',
            },
            timestamp: new Date(),
            isCurrentUser: false,
          };
          setMessages((prev) => [...prev, response]);
        }, 2000);
      }, 500);
    };

    return (
      <Chat.Container
        messages={messages}
        height="600px"
        showTyping={isTyping}
        typingIndicator={<Chat.Typing users={['John Doe']} />}
      >
        <Chat.Input
          placeholder="Type your message..."
          onSend={handleSend}
        />
      </Chat.Container>
    );
  },
};

export const MultilineInput: ComponentStory = {
  render: () => {
    const [messages, setMessages] = useState<ChatMessage[]>(sampleMessages);

    const handleSend = (message: string) => {
      const newMessage: ChatMessage = {
        id: `${Date.now()}`,
        content: message,
        sender: {
          id: 'user2',
          name: 'You',
          avatar: 'https://i.pravatar.cc/150?img=2',
        },
        timestamp: new Date(),
        isCurrentUser: true,
      };
      setMessages([...messages, newMessage]);
    };

    return (
      <Chat.Container messages={messages} height="600px">
        <Chat.Input
          placeholder="Type your message... (Shift+Enter for new line)"
          onSend={handleSend}
          multiline
          rows={3}
          maxLength={500}
        />
      </Chat.Container>
    );
  },
};

export const CustomHeight: ComponentStory = {
  args: {
    messages: sampleMessages,
    height: '400px',
  },
};

export const NoMessages: ComponentStory = {
  render: () => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);

    const handleSend = (message: string) => {
      const newMessage: ChatMessage = {
        id: `${Date.now()}`,
        content: message,
        sender: {
          id: 'user2',
          name: 'You',
          avatar: 'https://i.pravatar.cc/150?img=2',
        },
        timestamp: new Date(),
        isCurrentUser: true,
      };
      setMessages([...messages, newMessage]);
    };

    return (
      <Chat.Container messages={messages} height="600px">
        <Chat.Input
          placeholder="Start a conversation..."
          onSend={handleSend}
        />
      </Chat.Container>
    );
  },
};

export const StandaloneMessage: ComponentStory = {
  render: () => (
    <div className="space-y-4 p-4">
      <Chat.Message
        message={{
          id: '1',
          content: 'This is a standalone message component',
          sender: {
            id: 'user1',
            name: 'John Doe',
            avatar: 'https://i.pravatar.cc/150?img=1',
          },
          timestamp: new Date(),
          isCurrentUser: false,
        }}
        showAvatar
        showTimestamp
      />

      <Chat.Message
        message={{
          id: '2',
          content: 'This is from the current user',
          sender: {
            id: 'user2',
            name: 'You',
            avatar: 'https://i.pravatar.cc/150?img=2',
          },
          timestamp: new Date(),
          isCurrentUser: true,
        }}
        showAvatar
        showTimestamp
      />
    </div>
  ),
};

export const StandaloneTypingIndicator: ComponentStory = {
  render: () => (
    <div className="space-y-4 p-4">
      <Chat.Typing users={['John Doe']} />
      <Chat.Typing users={['John Doe', 'Jane Smith']} />
      <Chat.Typing users={['John', 'Jane', 'Bob', 'Alice']} />
    </div>
  ),
};

export const WithFileAttachments: ComponentStory = {
  render: () => {
    const [messages, setMessages] = useState<ChatMessage[]>([
      {
        id: '1',
        content: 'Check out this image!',
        sender: {
          id: 'user1',
          name: 'John Doe',
          avatar: 'https://i.pravatar.cc/150?img=1',
        },
        timestamp: new Date(Date.now() - 1800000),
        isCurrentUser: false,
        attachments: [
          {
            id: 'att1',
            name: 'screenshot.png',
            size: 245678,
            type: 'image/png',
            url: 'https://via.placeholder.com/400x300',
          },
        ],
      },
      {
        id: '2',
        content: 'Here is the document you requested',
        sender: {
          id: 'user2',
          name: 'You',
          avatar: 'https://i.pravatar.cc/150?img=2',
        },
        timestamp: new Date(Date.now() - 600000),
        isCurrentUser: true,
        attachments: [
          {
            id: 'att2',
            name: 'report.pdf',
            size: 1456789,
            type: 'application/pdf',
          },
        ],
      },
    ]);

    const handleSend = (message: string, attachments?: any[]) => {
      const newMessage: ChatMessage = {
        id: `${Date.now()}`,
        content: message,
        sender: {
          id: 'user2',
          name: 'You',
          avatar: 'https://i.pravatar.cc/150?img=2',
        },
        timestamp: new Date(),
        isCurrentUser: true,
        attachments,
      };
      setMessages([...messages, newMessage]);
    };

    return (
      <Chat.Container messages={messages} height="600px">
        <Chat.Input
          placeholder="Type a message or paste an image..."
          onSend={handleSend}
          allowAttachments
          acceptedFileTypes={['image/*', 'application/pdf', '.doc', '.docx']}
        />
      </Chat.Container>
    );
  },
};

export const WithReactions: ComponentStory = {
  render: () => {
    const [messages, setMessages] = useState<ChatMessage[]>([
      {
        id: '1',
        content: 'Great news everyone! We just shipped the new feature! 🎉',
        sender: {
          id: 'user1',
          name: 'John Doe',
          avatar: 'https://i.pravatar.cc/150?img=1',
        },
        timestamp: new Date(Date.now() - 1800000),
        isCurrentUser: false,
        reactions: [
          { emoji: '👍', count: 5, users: ['user2', 'user3', 'user4', 'user5', 'user6'] },
          { emoji: '🎉', count: 3, users: ['user2', 'user3', 'user4'] },
          { emoji: '❤️', count: 2, users: ['user2', 'user3'], reacted: true },
        ],
      },
      {
        id: '2',
        content: 'Congratulations! This is amazing work! 🚀',
        sender: {
          id: 'user2',
          name: 'You',
          avatar: 'https://i.pravatar.cc/150?img=2',
        },
        timestamp: new Date(Date.now() - 600000),
        isCurrentUser: true,
        reactions: [
          { emoji: '👍', count: 2, users: ['user1', 'user3'] },
        ],
      },
    ]);

    const handleReaction = (messageId: string, emoji: string) => {
      setMessages((prevMessages) =>
        prevMessages.map((msg) => {
          if (msg.id === messageId) {
            const reactions = msg.reactions || [];
            const existingReaction = reactions.find((r) => r.emoji === emoji);

            if (existingReaction) {
              if (existingReaction.reacted) {
                // Remove reaction
                return {
                  ...msg,
                  reactions: reactions
                    .map((r) =>
                      r.emoji === emoji
                        ? {
                            ...r,
                            count: r.count - 1,
                            reacted: false,
                            users: r.users.filter((u) => u !== 'user2'),
                          }
                        : r
                    )
                    .filter((r) => r.count > 0),
                };
              } else {
                // Add reaction to existing
                return {
                  ...msg,
                  reactions: reactions.map((r) =>
                    r.emoji === emoji
                      ? {
                          ...r,
                          count: r.count + 1,
                          reacted: true,
                          users: [...r.users, 'user2'],
                        }
                      : r
                  ),
                };
              }
            } else {
              // Add new reaction
              return {
                ...msg,
                reactions: [
                  ...reactions,
                  { emoji, count: 1, users: ['user2'], reacted: true },
                ],
              };
            }
          }
          return msg;
        })
      );
    };

    const handleSend = (message: string) => {
      const newMessage: ChatMessage = {
        id: `${Date.now()}`,
        content: message,
        sender: {
          id: 'user2',
          name: 'You',
          avatar: 'https://i.pravatar.cc/150?img=2',
        },
        timestamp: new Date(),
        isCurrentUser: true,
      };
      setMessages([...messages, newMessage]);
    };

    return (
      <Chat.Container 
        messages={messages} 
        height="600px"
        onReactionClick={handleReaction}
      >
        <Chat.Input placeholder="Type a message..." onSend={handleSend} />
      </Chat.Container>
    );
  },
};

export const WithReplies: ComponentStory = {
  render: () => {
    const [messages, setMessages] = useState<ChatMessage[]>([
      {
        id: '1',
        content: 'What time is the meeting tomorrow?',
        sender: {
          id: 'user1',
          name: 'John Doe',
          avatar: 'https://i.pravatar.cc/150?img=1',
        },
        timestamp: new Date(Date.now() - 1800000),
        isCurrentUser: false,
      },
      {
        id: '2',
        content: "It's at 10:00 AM",
        sender: {
          id: 'user2',
          name: 'You',
          avatar: 'https://i.pravatar.cc/150?img=2',
        },
        timestamp: new Date(Date.now() - 600000),
        isCurrentUser: true,
        replyTo: {
          id: '1',
          content: 'What time is the meeting tomorrow?',
          senderName: 'John Doe',
        },
      },
    ]);
    const [replyingTo, setReplyingTo] = useState<ChatMessage | undefined>();

    const handleReply = (message: ChatMessage) => {
      setReplyingTo(message);
    };

    const handleSend = (message: string) => {
      const newMessage: ChatMessage = {
        id: `${Date.now()}`,
        content: message,
        sender: {
          id: 'user2',
          name: 'You',
          avatar: 'https://i.pravatar.cc/150?img=2',
        },
        timestamp: new Date(),
        isCurrentUser: true,
        replyTo: replyingTo
          ? {
              id: replyingTo.id,
              content: replyingTo.content,
              senderName: replyingTo.sender.name,
            }
          : undefined,
      };
      setMessages([...messages, newMessage]);
      setReplyingTo(undefined);
    };

    return (
      <Chat.Container 
        messages={messages} 
        height="600px"
        onReplyClick={handleReply}
      >
        <Chat.Input
          placeholder="Type a message..."
          onSend={handleSend}
          replyingTo={replyingTo}
          onCancelReply={() => setReplyingTo(undefined)}
        />
      </Chat.Container>
    );
  },
};

export const FullFeatured: ComponentStory = {
  render: () => {
    const [messages, setMessages] = useState<ChatMessage[]>([
      {
        id: '1',
        content: 'Hey! Check out this cool feature I built!',
        sender: {
          id: 'user1',
          name: 'John Doe',
          avatar: 'https://i.pravatar.cc/150?img=1',
        },
        timestamp: new Date(Date.now() - 3600000),
        isCurrentUser: false,
        attachments: [
          {
            id: 'att1',
            name: 'demo.png',
            size: 345678,
            type: 'image/png',
            url: 'https://via.placeholder.com/400x300?text=Demo+Screenshot',
          },
        ],
        reactions: [
          { emoji: '👍', count: 2, users: ['user2', 'user3'] },
          { emoji: '🔥', count: 1, users: ['user2'], reacted: true },
        ],
      },
      {
        id: '2',
        content: 'This looks amazing! Great work!',
        sender: {
          id: 'user2',
          name: 'You',
          avatar: 'https://i.pravatar.cc/150?img=2',
        },
        timestamp: new Date(Date.now() - 1800000),
        isCurrentUser: true,
        replyTo: {
          id: '1',
          content: 'Hey! Check out this cool feature I built!',
          senderName: 'John Doe',
        },
      },
    ]);
    const [replyingTo, setReplyingTo] = useState<ChatMessage | undefined>();

    const handleReaction = (messageId: string, emoji: string) => {
      setMessages((prevMessages) =>
        prevMessages.map((msg) => {
          if (msg.id === messageId) {
            const reactions = msg.reactions || [];
            const existingReaction = reactions.find((r) => r.emoji === emoji);

            if (existingReaction) {
              if (existingReaction.reacted) {
                return {
                  ...msg,
                  reactions: reactions
                    .map((r) =>
                      r.emoji === emoji
                        ? {
                            ...r,
                            count: r.count - 1,
                            reacted: false,
                            users: r.users.filter((u) => u !== 'user2'),
                          }
                        : r
                    )
                    .filter((r) => r.count > 0),
                };
              } else {
                return {
                  ...msg,
                  reactions: reactions.map((r) =>
                    r.emoji === emoji
                      ? {
                          ...r,
                          count: r.count + 1,
                          reacted: true,
                          users: [...r.users, 'user2'],
                        }
                      : r
                  ),
                };
              }
            } else {
              return {
                ...msg,
                reactions: [
                  ...reactions,
                  { emoji, count: 1, users: ['user2'], reacted: true },
                ],
              };
            }
          }
          return msg;
        })
      );
    };

    const handleReply = (message: ChatMessage) => {
      setReplyingTo(message);
    };

    const handleSend = (message: string, attachments?: any[]) => {
      const newMessage: ChatMessage = {
        id: `${Date.now()}`,
        content: message,
        sender: {
          id: 'user2',
          name: 'You',
          avatar: 'https://i.pravatar.cc/150?img=2',
        },
        timestamp: new Date(),
        isCurrentUser: true,
        replyTo: replyingTo
          ? {
              id: replyingTo.id,
              content: replyingTo.content,
              senderName: replyingTo.sender.name,
            }
          : undefined,
        attachments,
      };
      setMessages([...messages, newMessage]);
      setReplyingTo(undefined);
    };

    return (
      <Chat.Container 
        messages={messages} 
        height="600px"
        onReactionClick={handleReaction}
        onReplyClick={handleReply}
      >
        <Chat.Input
          placeholder="Type a message, paste an image, or attach a file..."
          onSend={handleSend}
          replyingTo={replyingTo}
          onCancelReply={() => setReplyingTo(undefined)}
          allowAttachments
          multiline
          rows={2}
        />
      </Chat.Container>
    );
  },
};
