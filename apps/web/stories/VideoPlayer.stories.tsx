import type { Meta, StoryObj } from '@storybook/nextjs';
import { VideoPlayer, VideoPlayerRef } from '@vdailyapp/ui';
import { useRef } from 'react';

type ComponentMeta = Meta<typeof VideoPlayer>;
type ComponentStory = StoryObj<typeof VideoPlayer>;

const meta: ComponentMeta = {
  title: 'UI/VideoPlayer',
  component: VideoPlayer,
  tags: ['autodocs'],
  argTypes: {
    src: {
      control: 'text',
      description: 'Video source URL',
    },
    showControls: {
      control: 'boolean',
      description: 'Whether to show video controls',
    },
    autoPlay: {
      control: 'boolean',
      description: 'Whether to autoplay the video',
    },
    loop: {
      control: 'boolean',
      description: 'Whether to loop the video',
    },
    muted: {
      control: 'boolean',
      description: 'Whether to mute the video',
    },
    enableKeyboardShortcuts: {
      control: 'boolean',
      description: 'Whether to enable keyboard shortcuts',
    },
  },
};

export default meta;

// Sample video URL (using a public domain video)
const sampleVideoUrl = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

// Basic video player with default settings
export const Default: ComponentStory = {
  args: {
    src: sampleVideoUrl,
    width: '100%',
    height: 480,
  },
};

// Video player with controls disabled
export const WithoutControls: ComponentStory = {
  args: {
    src: sampleVideoUrl,
    width: '100%',
    height: 480,
    showControls: false,
  },
};

// Video player with autoplay and muted (browsers require muted for autoplay)
export const AutoPlay: ComponentStory = {
  args: {
    src: sampleVideoUrl,
    width: '100%',
    height: 480,
    autoPlay: true,
    muted: true,
  },
};

// Video player with loop enabled
export const Looping: ComponentStory = {
  args: {
    src: sampleVideoUrl,
    width: '100%',
    height: 480,
    loop: true,
  },
};

// Video player with custom dimensions
export const CustomSize: ComponentStory = {
  args: {
    src: sampleVideoUrl,
    width: 640,
    height: 360,
  },
};

// Video player with poster image
export const WithPoster: ComponentStory = {
  args: {
    src: sampleVideoUrl,
    width: '100%',
    height: 480,
    poster: 'https://peach.blender.org/wp-content/uploads/title_announcement.jpg?x11217',
  },
};

// Multiple video sources for browser compatibility
export const MultipleSources: ComponentStory = {
  args: {
    src: [
      { src: sampleVideoUrl, type: 'video/mp4' },
      { src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.webm', type: 'video/webm' },
    ],
    width: '100%',
    height: 480,
  },
};

// Video player without keyboard shortcuts
export const WithoutKeyboardShortcuts: ComponentStory = {
  args: {
    src: sampleVideoUrl,
    width: '100%',
    height: 480,
    enableKeyboardShortcuts: false,
  },
};

// Video player with custom className
export const CustomStyling: ComponentStory = {
  args: {
    src: sampleVideoUrl,
    width: '100%',
    height: 480,
    className: 'rounded-lg shadow-2xl border-4 border-blue-500',
  },
};

// Video player with callbacks
export const WithCallbacks: ComponentStory = {
  args: {
    src: sampleVideoUrl,
    width: '100%',
    height: 480,
    onPlay: () => console.log('Video started playing'),
    onPause: () => console.log('Video paused'),
    onEnded: () => console.log('Video ended'),
    onTimeUpdate: (time) => console.log('Current time:', time),
    onVolumeChange: (volume) => console.log('Volume changed:', volume),
  },
  render: (args) => (
    <div className="space-y-4">
      <VideoPlayer {...args} />
      <p className="text-sm text-gray-600">
        Check the console for video events
      </p>
    </div>
  ),
};

// Programmatic control example
export const ProgrammaticControl: ComponentStory = {
  render: () => {
    const playerRef = useRef<VideoPlayerRef>(null);

    return (
      <div className="space-y-4">
        <VideoPlayer
          ref={playerRef}
          src={sampleVideoUrl}
          width="100%"
          height={480}
        />
        <div className="flex gap-2">
          <button
            onClick={() => playerRef.current?.play()}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Play
          </button>
          <button
            onClick={() => playerRef.current?.pause()}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            Pause
          </button>
          <button
            onClick={() => playerRef.current?.seek(10)}
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            Skip to 10s
          </button>
          <button
            onClick={() => playerRef.current?.setVolume(0.5)}
            className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
          >
            Set Volume 50%
          </button>
          <button
            onClick={() => playerRef.current?.toggleMute()}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Toggle Mute
          </button>
          <button
            onClick={() => playerRef.current?.toggleFullscreen()}
            className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
          >
            Toggle Fullscreen
          </button>
        </div>
        <div className="text-sm text-gray-600">
          <p><strong>Keyboard shortcuts:</strong></p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Space or K: Play/Pause</li>
            <li>Left/Right Arrow: Seek backward/forward 5 seconds</li>
            <li>Up/Down Arrow: Increase/decrease volume</li>
            <li>M: Mute/Unmute</li>
            <li>F: Toggle fullscreen</li>
          </ul>
        </div>
      </div>
    );
  },
};

// Responsive video player
export const Responsive: ComponentStory = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <h3 className="text-lg font-semibold mb-2">Small</h3>
        <VideoPlayer
          src={sampleVideoUrl}
          width="100%"
          height={240}
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-2">Medium</h3>
        <VideoPlayer
          src={sampleVideoUrl}
          width="100%"
          height={360}
        />
      </div>
    </div>
  ),
};

// Video player in a card
export const InCard: ComponentStory = {
  render: () => (
    <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
      <VideoPlayer
        src={sampleVideoUrl}
        width="100%"
        height={480}
      />
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-2">Big Buck Bunny</h2>
        <p className="text-gray-600 mb-4">
          Big Buck Bunny is a short computer-animated comedy film by the Blender Institute,
          part of the Blender Foundation. Like the foundation's previous film Elephants Dream,
          the film was made using Blender, a free software application for animation.
        </p>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-gray-200 rounded-full text-sm">Animation</span>
          <span className="px-3 py-1 bg-gray-200 rounded-full text-sm">Comedy</span>
          <span className="px-3 py-1 bg-gray-200 rounded-full text-sm">Short Film</span>
        </div>
      </div>
    </div>
  ),
};

// Multiple videos in a grid
export const VideoGrid: ComponentStory = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="bg-white rounded-lg shadow overflow-hidden">
          <VideoPlayer
            src={sampleVideoUrl}
            width="100%"
            height={200}
          />
          <div className="p-3">
            <h3 className="font-semibold">Video {i}</h3>
            <p className="text-sm text-gray-600">Sample video description</p>
          </div>
        </div>
      ))}
    </div>
  ),
};
