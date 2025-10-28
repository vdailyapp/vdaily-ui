import type { Meta, StoryObj } from '@storybook/nextjs';
import { FilterBuilder, FilterField, exportFilterQuery } from '@vdailyapp/ui';
import { useState } from 'react';

type ComponentMeta = Meta<typeof FilterBuilder>;
type ComponentStory = StoryObj<typeof FilterBuilder>;

const meta: ComponentMeta = {
  title: 'UI/FilterBuilder',
  component: FilterBuilder,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
};

export default meta;

// Sample fields for demonstration
const sampleFields: FilterField[] = [
  { name: 'name', label: 'Name', type: 'string' },
  { name: 'email', label: 'Email', type: 'string' },
  { name: 'age', label: 'Age', type: 'number' },
  { name: 'salary', label: 'Salary', type: 'number' },
  { name: 'joinDate', label: 'Join Date', type: 'date' },
  { name: 'isActive', label: 'Is Active', type: 'boolean' },
  {
    name: 'department',
    label: 'Department',
    type: 'select',
    options: [
      { label: 'Engineering', value: 'engineering' },
      { label: 'Marketing', value: 'marketing' },
      { label: 'Sales', value: 'sales' },
      { label: 'HR', value: 'hr' },
    ],
  },
  {
    name: 'status',
    label: 'Status',
    type: 'select',
    options: [
      { label: 'Active', value: 'active' },
      { label: 'Inactive', value: 'inactive' },
      { label: 'Pending', value: 'pending' },
      { label: 'Suspended', value: 'suspended' },
    ],
  },
];

export const Default: ComponentStory = {
  render: () => {
    const [query, setQuery] = useState<any>();

    return (
      <div className="space-y-4">
        <div className="rounded-lg border border-gray-200 p-4">
          <h3 className="mb-4 text-lg font-semibold">Employee Filter Builder</h3>
          <FilterBuilder fields={sampleFields} onChange={setQuery} />
        </div>
        {query && (
          <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
            <h4 className="mb-2 font-semibold">Generated Query:</h4>
            <pre className="overflow-auto rounded bg-gray-800 p-3 text-xs text-white">
              {JSON.stringify(exportFilterQuery(query), null, 2)}
            </pre>
          </div>
        )}
      </div>
    );
  },
};

export const SimpleFields: ComponentStory = {
  render: () => {
    const simpleFields: FilterField[] = [
      { name: 'title', label: 'Title', type: 'string' },
      { name: 'price', label: 'Price', type: 'number' },
      {
        name: 'category',
        label: 'Category',
        type: 'select',
        options: [
          { label: 'Electronics', value: 'electronics' },
          { label: 'Books', value: 'books' },
          { label: 'Clothing', value: 'clothing' },
        ],
      },
    ];

    return (
      <div className="rounded-lg border border-gray-200 p-4">
        <h3 className="mb-4 text-lg font-semibold">Product Filter</h3>
        <FilterBuilder fields={simpleFields} />
      </div>
    );
  },
};

export const WithoutGroups: ComponentStory = {
  render: () => {
    return (
      <div className="rounded-lg border border-gray-200 p-4">
        <h3 className="mb-4 text-lg font-semibold">Simple Filter (No Groups)</h3>
        <FilterBuilder fields={sampleFields} showAddGroup={false} />
      </div>
    );
  },
};

export const LimitedDepth: ComponentStory = {
  render: () => {
    return (
      <div className="rounded-lg border border-gray-200 p-4">
        <h3 className="mb-4 text-lg font-semibold">Limited Nesting (Max Depth: 1)</h3>
        <FilterBuilder fields={sampleFields} maxDepth={1} />
      </div>
    );
  },
};

export const ControlledComponent: ComponentStory = {
  render: () => {
    const [query, setQuery] = useState<any>({
      operator: 'AND',
      rules: [
        {
          id: '1',
          field: 'name',
          operator: 'contains',
          value: 'John',
        },
        {
          id: '2',
          field: 'age',
          operator: 'greater_than',
          value: 25,
        },
      ],
      groups: [],
    });

    return (
      <div className="space-y-4">
        <div className="rounded-lg border border-gray-200 p-4">
          <h3 className="mb-4 text-lg font-semibold">Controlled Filter (Pre-filled)</h3>
          <FilterBuilder fields={sampleFields} value={query} onChange={setQuery} />
        </div>
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
          <h4 className="mb-2 font-semibold">Current Query:</h4>
          <pre className="overflow-auto rounded bg-gray-800 p-3 text-xs text-white">
            {JSON.stringify(exportFilterQuery(query), null, 2)}
          </pre>
        </div>
      </div>
    );
  },
};

export const ComplexExample: ComponentStory = {
  render: () => {
    const [query, setQuery] = useState<any>();

    return (
      <div className="space-y-4">
        <div className="rounded-lg border border-gray-200 p-4">
          <h3 className="mb-4 text-lg font-semibold">Complex Filter Example</h3>
          <p className="mb-4 text-sm text-gray-600">
            Build complex queries with nested groups, multiple operators, and various field types.
          </p>
          <FilterBuilder fields={sampleFields} onChange={setQuery} maxDepth={3} />
        </div>
        {query && (
          <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="font-semibold">Generated JSON Query:</h4>
              <button
                className="rounded bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-700"
                onClick={() => {
                  navigator.clipboard.writeText(JSON.stringify(exportFilterQuery(query), null, 2));
                  alert('Query copied to clipboard!');
                }}
              >
                Copy JSON
              </button>
            </div>
            <pre className="overflow-auto rounded bg-gray-800 p-3 text-xs text-white">
              {JSON.stringify(exportFilterQuery(query), null, 2)}
            </pre>
          </div>
        )}
      </div>
    );
  },
};
