import type { Meta, StoryObj } from '@storybook/nextjs';
import { ImageGallery, type ImageItem } from '@vdailyapp/ui';
import { useState } from 'react';

type ComponentMeta = Meta<typeof ImageGallery>;
type ComponentStory = StoryObj<typeof ImageGallery>;

const meta: ComponentMeta = {
  title: 'UI/ImageGallery',
  component: ImageGallery,
  tags: ['autodocs'],
  argTypes: {
    columns: {
      control: 'number',
      description: 'Number of columns in the grid',
    },
    gap: {
      control: 'number',
      description: 'Gap between images',
    },
    enablePreview: {
      control: 'boolean',
      description: 'Enable image preview on click',
    },
    infiniteScroll: {
      control: 'boolean',
      description: 'Enable infinite scroll',
    },
  },
};

export default meta;

// Sample images for stories
const sampleImages: ImageItem[] = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    alt: 'Mountain landscape',
    title: 'Mountain Peak',
    description: 'Beautiful mountain landscape at sunrise',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=800',
    alt: 'Ocean waves',
    title: 'Ocean View',
    description: 'Peaceful ocean waves',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800',
    alt: 'Forest path',
    title: 'Forest Trail',
    description: 'Winding path through the forest',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800',
    alt: 'Desert sunset',
    title: 'Desert Sunset',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800',
    alt: 'Lake view',
    title: 'Crystal Lake',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
    alt: 'Northern lights',
    title: 'Aurora Borealis',
  },
];

// Default gallery
export const Default: ComponentStory = {
  args: {
    images: sampleImages,
    columns: 3,
    gap: 4,
    enablePreview: true,
  },
};

// Two columns
export const TwoColumns: ComponentStory = {
  args: {
    images: sampleImages,
    columns: 2,
    gap: 4,
    enablePreview: true,
  },
};

// Four columns
export const FourColumns: ComponentStory = {
  args: {
    images: sampleImages,
    columns: 4,
    gap: 4,
    enablePreview: true,
  },
};

// Responsive columns
export const ResponsiveColumns: ComponentStory = {
  args: {
    images: sampleImages,
    columns: { sm: 1, md: 2, lg: 3, xl: 4 },
    gap: 4,
    enablePreview: true,
  },
};

// Custom gap
export const CustomGap: ComponentStory = {
  args: {
    images: sampleImages,
    columns: 3,
    gap: 8,
    enablePreview: true,
  },
};

// No gap
export const NoGap: ComponentStory = {
  args: {
    images: sampleImages,
    columns: 3,
    gap: 0,
    enablePreview: true,
  },
};

// Without preview
export const WithoutPreview: ComponentStory = {
  args: {
    images: sampleImages,
    columns: 3,
    gap: 4,
    enablePreview: false,
  },
};

// With loading state
export const Loading: ComponentStory = {
  args: {
    images: sampleImages,
    columns: 3,
    gap: 4,
    loading: true,
  },
};

// With custom loading component
export const CustomLoading: ComponentStory = {
  args: {
    images: sampleImages,
    columns: 3,
    gap: 4,
    loading: true,
    loadingComponent: (
      <div className="flex items-center gap-2 text-blue-500">
        <div className="h-4 w-4 animate-spin rounded-full border-2 border-blue-500 border-t-transparent"></div>
        <span>Loading images...</span>
      </div>
    ),
  },
};

// With click handler
export const WithClickHandler: ComponentStory = {
  render: () => {
    const handleImageClick = (image: ImageItem, index: number) => {
      console.log('Clicked image:', image.title, 'at index:', index);
      alert(`Clicked: ${image.title || image.alt}`);
    };

    return (
      <div className="space-y-4">
        <ImageGallery
          images={sampleImages}
          columns={3}
          gap={4}
          enablePreview={true}
          onImageClick={handleImageClick}
        />
        <p className="text-sm text-gray-600">Click on any image to see the alert</p>
      </div>
    );
  },
};

// Infinite scroll example
export const InfiniteScroll: ComponentStory = {
  render: () => {
    const [images, setImages] = useState<ImageItem[]>(sampleImages);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    const loadMoreImages = async () => {
      setLoading(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Add more images (duplicates with different IDs for demo)
      const newImages = sampleImages.map((img, idx) => ({
        ...img,
        id: images.length + idx + 1,
      }));

      setImages([...images, ...newImages]);
      setLoading(false);

      // Stop after 3 loads for demo
      if (images.length > 30) {
        setHasMore(false);
      }
    };

    return (
      <div className="h-screen">
        <h3 className="mb-4 text-lg font-semibold">Scroll down to load more images</h3>
        <ImageGallery
          images={images}
          columns={3}
          gap={4}
          infiniteScroll={true}
          hasMore={hasMore}
          loading={loading}
          onLoadMore={loadMoreImages}
        />
      </div>
    );
  },
};

// Using compound components
export const CompoundComponents: ComponentStory = {
  render: () => (
    <ImageGallery columns={3} gap={4}>
      {sampleImages.map((image, index) => (
        <ImageGallery.Item key={image.id} image={image} index={index} enablePreview={true} />
      ))}
    </ImageGallery>
  ),
};

// Empty gallery
export const Empty: ComponentStory = {
  args: {
    images: [],
    columns: 3,
    gap: 4,
  },
};

// Single image
export const SingleImage: ComponentStory = {
  args: {
    images: [sampleImages[0]],
    columns: 3,
    gap: 4,
    enablePreview: true,
  },
};

// Dense grid (6 columns)
export const DenseGrid: ComponentStory = {
  args: {
    images: [...sampleImages, ...sampleImages, ...sampleImages],
    columns: 6,
    gap: 2,
    enablePreview: true,
  },
};

// Large images with custom class
export const LargeImages: ComponentStory = {
  args: {
    images: sampleImages.slice(0, 3),
    columns: 1,
    gap: 6,
    enablePreview: true,
    imageClassName: 'h-96',
  },
};

// Gallery with custom styling
export const CustomStyling: ComponentStory = {
  render: () => (
    <div className="rounded-lg border-2 border-gray-200 bg-gray-50 p-6">
      <h2 className="mb-4 text-2xl font-bold">Photo Gallery</h2>
      <ImageGallery
        images={sampleImages}
        columns={3}
        gap={4}
        enablePreview={true}
        className="rounded-lg bg-white p-4"
        imageClassName="rounded-xl shadow-lg"
      />
    </div>
  ),
};
