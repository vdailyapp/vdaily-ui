import type { Meta, StoryObj } from '@storybook/nextjs';
import React, { useMemo, useState } from 'react';

import { Button, ProTable, type ProTableColumn } from '@vdailyapp/ui';

type UserRow = {
  id: string;
  name: string;
  email: string;
  age: number;
  status: 'active' | 'paused' | 'invited';
  department: 'Engineering' | 'Design' | 'Marketing' | 'Sales';
  region: 'APAC' | 'EMEA' | 'AMER';
  score: number;
  revenue: number;
  createdAt: string;
  kpi1: number;
  kpi2: number;
  kpi3: number;
  kpi4: number;
  kpi5: number;
  kpi6: number;
  kpi7: number;
  kpi8: number;
};

type ComponentMeta = Meta<typeof ProTable>;

type ComponentStory = StoryObj<typeof ProTable>;

const meta: ComponentMeta = {
  title: 'UI/ProTable',
  component: ProTable,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
};

export default meta;

const statuses: UserRow['status'][] = ['active', 'paused', 'invited'];
const departments: UserRow['department'][] = ['Engineering', 'Design', 'Marketing', 'Sales'];
const regions: UserRow['region'][] = ['APAC', 'EMEA', 'AMER'];

const buildRows = (count: number): UserRow[] => {
  return Array.from({ length: count }, (_, index) => {
    const base = index + 1;
    return {
      id: `USR-${base}`,
      name: `User ${base}`,
      email: `user${base}@example.com`,
      age: 20 + (base % 35),
      status: statuses[base % statuses.length],
      department: departments[base % departments.length],
      region: regions[base % regions.length],
      score: Math.round((Math.sin(base / 3) + 1) * 50),
      revenue: Math.round(((base * 73.25) % 12000) * 100) / 100,
      createdAt: new Date(2024, base % 12, (base % 28) + 1).toISOString().slice(0, 10),
      kpi1: (base * 2) % 100,
      kpi2: (base * 3) % 100,
      kpi3: (base * 4) % 100,
      kpi4: (base * 5) % 100,
      kpi5: (base * 6) % 100,
      kpi6: (base * 7) % 100,
      kpi7: (base * 8) % 100,
      kpi8: (base * 9) % 100,
    };
  });
};

const statusOptions = statuses.map((value) => ({ label: value.toUpperCase(), value }));
const departmentOptions = departments.map((value) => ({ label: value, value }));
const regionOptions = regions.map((value) => ({ label: value, value }));

export const ConfigAndEdit: ComponentStory = {
  render: () => {
    const [rows, setRows] = useState<UserRow[]>(() => buildRows(3000));

    const columns = useMemo<ProTableColumn<UserRow>[]>(() => {
      const baseColumns: ProTableColumn<UserRow>[] = [
        {
          accessorKey: 'name',
          header: 'Name',
          size: 180,
          meta: { editable: true, filterType: 'text' },
        },
        {
          accessorKey: 'email',
          header: 'Email',
          size: 220,
          meta: { filterType: 'text' },
        },
        {
          accessorKey: 'age',
          header: 'Age',
          size: 80,
          meta: { editable: true, filterType: 'number', inputType: 'number' },
        },
        {
          accessorKey: 'status',
          header: 'Status',
          size: 130,
          meta: {
            editable: true,
            filterType: 'select',
            filterOptions: statusOptions,
            editor: ({ value, onChange }) => (
              <select
                className="h-8 w-full rounded-md border border-gray-200 bg-white px-2 text-xs text-gray-700"
                value={value as string}
                onChange={(event) => onChange(event.target.value)}
              >
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ),
          },
        },
        {
          accessorKey: 'department',
          header: 'Department',
          size: 160,
          meta: {
            editable: true,
            filterType: 'select',
            filterOptions: departmentOptions,
            editor: ({ value, onChange }) => (
              <select
                className="h-8 w-full rounded-md border border-gray-200 bg-white px-2 text-xs text-gray-700"
                value={value as string}
                onChange={(event) => onChange(event.target.value)}
              >
                {departmentOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ),
          },
        },
        {
          accessorKey: 'region',
          header: 'Region',
          size: 120,
          meta: {
            filterType: 'select',
            filterOptions: regionOptions,
          },
        },
        {
          accessorKey: 'score',
          header: 'Score',
          size: 110,
          meta: { filterType: 'number', inputType: 'number' },
        },
        {
          accessorKey: 'revenue',
          header: 'Revenue',
          size: 140,
          cell: ({ getValue }) => `$${Number(getValue() ?? 0).toLocaleString()}`,
          meta: { filterType: 'number' },
        },
        {
          accessorKey: 'createdAt',
          header: 'Created At',
          size: 130,
          meta: { filterType: 'text' },
        },
      ];

      const kpiColumns = Array.from({ length: 8 }, (_, index) => {
        const key = `kpi${index + 1}` as const;
        return {
          accessorKey: key,
          header: `KPI ${index + 1}`,
          size: 110,
          meta: { filterType: 'number', inputType: 'number' },
        } as ProTableColumn<UserRow>;
      });

      return [...baseColumns, ...kpiColumns];
    }, []);

    return (
      <ProTable
        data={rows}
        columns={columns}
        getRowId={(row) => row.id}
        enableSorting
        enableColumnFilters
        enableGlobalFilter
        enablePagination
        enableRowEditing
        layout={{
          height: 560,
          tableLayout: 'fixed',
          density: 'compact',
          striped: true,
          stickyHeader: true,
        }}
        toolbarActions={
          <div className="flex items-center gap-2">
            <Button size="sm" variant="secondary" onClick={() => setRows(buildRows(3000))}>
              Reset Data
            </Button>
          </div>
        }
        onRowUpdate={(updatedRow, originalRow) => {
          setRows((prev) => prev.map((row) => (row.id === originalRow.id ? updatedRow : row)));
        }}
      />
    );
  },
};
