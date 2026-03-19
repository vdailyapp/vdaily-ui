import type { Meta, StoryObj } from '@storybook/nextjs';
import { CenteredContentLayout, SidebarLayout, AdminLayout, HolyGrailLayout } from '@vdailyapp/ui';
import React from 'react';

const meta: Meta = {
  title: 'UI/Layouts',
  tags: ['autodocs'],
};

export default meta;

const HeaderPlaceholder = ({ title }: { title: string }) => (
  <div className="flex items-center justify-between bg-blue-600 p-4 text-white">
    <h1 className="text-xl font-bold">{title}</h1>
    <nav className="space-x-4">
      <a href="#" className="hover:underline">
        Home
      </a>
      <a href="#" className="hover:underline">
        About
      </a>
      <a href="#" className="hover:underline">
        Contact
      </a>
    </nav>
  </div>
);

const FooterPlaceholder = () => (
  <div className="bg-gray-800 p-8 text-center text-gray-300">
    <p>© 2024 VDaily App Layout Templates. All rights reserved.</p>
  </div>
);

const SidebarPlaceholder = ({ title }: { title: string }) => (
  <div className="space-y-4 p-4">
    <h2 className="border-b pb-2 text-lg font-bold">{title}</h2>
    <ul className="space-y-2">
      {['Dashboard', 'Projects', 'Tasks', 'Settings', 'Reports'].map((item) => (
        <li
          key={item}
          className="cursor-pointer rounded p-2 hover:bg-gray-200 dark:hover:bg-gray-800"
        >
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const ContentPlaceholder = ({ title, paragraphs = 3 }: { title: string; paragraphs?: number }) => (
  <div className="rounded-lg border bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
    <h2 className="mb-4 text-2xl font-bold">{title}</h2>
    <div className="space-y-4 text-gray-600 dark:text-gray-400">
      {Array.from({ length: paragraphs }).map((_, i) => (
        <p key={i}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
          ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
        </p>
      ))}
    </div>
  </div>
);

export const CenteredContent: StoryObj<typeof CenteredContentLayout> = {
  render: () => (
    <CenteredContentLayout
      header={<HeaderPlaceholder title="Brand Name" />}
      footer={<FooterPlaceholder />}
    >
      <div className="space-y-8 py-12">
        <ContentPlaceholder title="Landing Page Section" />
        <ContentPlaceholder title="Featured Content" paragraphs={2} />
      </div>
    </CenteredContentLayout>
  ),
};

export const Sidebar: StoryObj<typeof SidebarLayout> = {
  render: () => (
    <SidebarLayout
      sidebar={<SidebarPlaceholder title="Documentation" />}
      header={<HeaderPlaceholder title="Docs Portal" />}
      footer={<FooterPlaceholder />}
    >
      <div className="mx-auto max-w-4xl p-8">
        <ContentPlaceholder title="Getting Started" paragraphs={5} />
      </div>
    </SidebarLayout>
  ),
};

export const AdminDashboard: StoryObj<typeof AdminLayout> = {
  render: () => (
    <AdminLayout
      sidebar={<SidebarPlaceholder title="Admin Console" />}
      topbar={
        <div className="flex w-full items-center justify-between">
          <div className="text-xl font-bold">Dashboard</div>
          <div className="flex items-center space-x-4">
            <input type="search" placeholder="Search..." className="rounded border px-2 py-1" />
            <div className="h-8 w-8 rounded-full bg-blue-500" />
          </div>
        </div>
      }
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ContentPlaceholder title="Stats 1" paragraphs={1} />
        <ContentPlaceholder title="Stats 2" paragraphs={1} />
        <ContentPlaceholder title="Stats 3" paragraphs={1} />
        <div className="lg:col-span-2">
          <ContentPlaceholder title="Main Chart Area" paragraphs={3} />
        </div>
        <div>
          <ContentPlaceholder title="Recent Activity" paragraphs={2} />
        </div>
      </div>
    </AdminLayout>
  ),
};

export const HolyGrail: StoryObj<typeof HolyGrailLayout> = {
  render: () => (
    <HolyGrailLayout
      header={<HeaderPlaceholder title="News Portal" />}
      footer={<FooterPlaceholder />}
      leftSidebar={<SidebarPlaceholder title="Categories" />}
      rightSidebar={
        <div className="space-y-4 p-4">
          <h2 className="border-b pb-2 font-bold">Trending</h2>
          <ul className="space-y-4">
            {[1, 2, 3].map((i) => (
              <li key={i} className="text-sm">
                <a href="#" className="font-medium text-blue-600 hover:underline">
                  Hot Topic #{i}
                </a>
                <p className="mt-1 text-gray-500">1.2k people talking about this</p>
              </li>
            ))}
          </ul>
        </div>
      }
    >
      <div className="p-6">
        <ContentPlaceholder title="Main News Feed" paragraphs={10} />
      </div>
    </HolyGrailLayout>
  ),
};
