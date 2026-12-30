import { describe, expect, it } from 'bun:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  theme,
  Button,
  Badge,
  Avatar,
  Card,
  Input,
  SidebarItem,
  Spinner,
  Alert,
  IconButton,
  Textarea,
  Select,
  Checkbox,
  Switch,
  ProgressBar,
  Kbd,
  Divider,
  Skeleton,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  SegmentedControl,
  Modal,
  ConfirmDialog,
  StateView,
  Tooltip,
} from '../src';

describe('@vdailyapp/core components & theme', () => {
  it('exports theme tokens properly', () => {
    expect(theme.colors.accent.teal).toBe('#0D766E');
    expect(theme.colors.state.draft.bg).toBe('#FEF9C3');
    expect(theme.radii.md).toBe('6px');
    expect(theme.colors.tone.danger.text).toBe('#991B1B');
    expect(theme.colors.overlay.backdrop).toContain('rgba(');
    expect(theme.shadows.modal).toContain('rgba(');
    expect(theme.zIndex.modal).toBe(50);
  });

  it('renders Button with defaults and loading accessibility', () => {
    const html = renderToStaticMarkup(<Button variant="primary">Click me</Button>);
    expect(html).toContain('type="button"');
    expect(html).toContain('Click me');

    const loadingHtml = renderToStaticMarkup(
      <Button variant="primary" loading>
        Saving
      </Button>
    );
    expect(loadingHtml).toContain('aria-busy="true"');
    expect(loadingHtml).toContain('disabled=""');
    expect(loadingHtml).toContain('role="status"');
  });

  it('handles Avatar persona vs agent distinction', () => {
    const humanAvatar = React.createElement(Avatar, { kind: 'person', name: 'Nguyen' });
    const agentAvatar = React.createElement(Avatar, { kind: 'agent', name: 'Archivist' });
    expect(humanAvatar.props.kind).toBe('person');
    expect(agentAvatar.props.kind).toBe('agent');
  });

  it('creates Badge with state tokens', () => {
    const badge = React.createElement(Badge, { variant: 'approved' }, 'Approved');
    expect(badge.props.variant).toBe('approved');
  });

  it('renders Card and Input with error WAI-ARIA wiring', () => {
    const card = React.createElement(Card, { padding: 'md' }, 'Content');
    expect(card.props.padding).toBe('md');

    const inputHtml = renderToStaticMarkup(
      <Input label="API Key" placeholder="Enter..." error="Required field" />
    );
    expect(inputHtml).toContain('aria-invalid="true"');
    expect(inputHtml).toContain('aria-describedby=');
    expect(inputHtml).toContain('role="alert"');
    expect(inputHtml).toContain('Required field');
  });

  it('renders SidebarItem with aria-current and disabled state', () => {
    const activeHtml = renderToStaticMarkup(<SidebarItem label="Tổng quan" active count={5} />);
    expect(activeHtml).toContain('aria-current="page"');
    expect(activeHtml).toContain('5');

    const disabledHtml = renderToStaticMarkup(<SidebarItem label="Hidden" disabled />);
    expect(disabledHtml).toContain('aria-disabled="true"');
    expect(disabledHtml).toContain('tabindex="-1"');
  });

  it('renders atom components (Spinner, Alert, IconButton, Kbd, Divider, Skeleton, ProgressBar)', () => {
    const spinner = renderToStaticMarkup(<Spinner size="sm" label="Đang tải" />);
    expect(spinner).toContain('role="status"');
    expect(spinner).toContain('aria-label="Đang tải"');

    const infoAlert = renderToStaticMarkup(<Alert tone="info">Saved</Alert>);
    expect(infoAlert).toContain('role="status"');
    expect(infoAlert).toContain('aria-live="polite"');

    const dangerBanner = renderToStaticMarkup(
      <Alert tone="danger" banner>
        Offline
      </Alert>
    );
    expect(dangerBanner).toContain('role="alert"');
    expect(dangerBanner).toContain('aria-live="assertive"');

    const iconBtn = renderToStaticMarkup(<IconButton label="Close panel">×</IconButton>);
    expect(iconBtn).toContain('aria-label="Close panel"');
    expect(iconBtn).toContain('type="button"');

    const kbd = renderToStaticMarkup(<Kbd>⌘K</Kbd>);
    expect(kbd).toContain('<kbd');
    expect(kbd).toContain('⌘K');

    const hDiv = renderToStaticMarkup(<Divider label="OR" />);
    expect(hDiv).toContain('role="separator"');
    expect(hDiv).toContain('aria-orientation="horizontal"');
    expect(hDiv).toContain('OR');

    const vDiv = renderToStaticMarkup(<Divider orientation="vertical" />);
    expect(vDiv).toContain('aria-orientation="vertical"');

    const skel = renderToStaticMarkup(<Skeleton variant="circle" width={24} />);
    expect(skel).toContain('aria-hidden="true"');

    const progress = renderToStaticMarkup(<ProgressBar value={150} max={100} showValue label="Upload" />);
    expect(progress).toContain('role="progressbar"');
    expect(progress).toContain('aria-valuenow="100"');
    expect(progress).toContain('100%');
  });

  it('renders form controls (Textarea, Select, Checkbox, Switch)', () => {
    const textarea = renderToStaticMarkup(<Textarea label="Notes" error="Too short" />);
    expect(textarea).toContain('aria-invalid="true"');
    expect(textarea).toContain('role="alert"');

    const select = renderToStaticMarkup(
      <Select
        label="Role"
        placeholder="Choose..."
        options={[
          { value: 'admin', label: 'Admin' },
          { value: 'member', label: 'Member' },
        ]}
        error="Invalid role"
      />
    );
    expect(select).toContain('aria-invalid="true"');
    expect(select).toContain('<option value="admin">Admin</option>');

    const checkbox = renderToStaticMarkup(<Checkbox label="Accept" description="Required" />);
    expect(checkbox).toContain('type="checkbox"');
    expect(checkbox).toContain('aria-describedby=');

    const sw = renderToStaticMarkup(
      <Switch checked onCheckedChange={() => undefined} label="Notifications" />
    );
    expect(sw).toContain('role="switch"');
    expect(sw).toContain('aria-checked="true"');
    expect(sw).toContain('data-state="checked"');
  });

  it('renders Tabs and SegmentedControl with WAI-ARIA roles', () => {
    const tabs = renderToStaticMarkup(
      <Tabs defaultValue="a">
        <TabsList>
          <TabsTrigger value="a">Tab A</TabsTrigger>
          <TabsTrigger value="b">Tab B</TabsTrigger>
        </TabsList>
        <TabsContent value="a">Panel A</TabsContent>
        <TabsContent value="b">Panel B</TabsContent>
      </Tabs>
    );
    expect(tabs).toContain('role="tablist"');
    expect(tabs).toContain('role="tab"');
    expect(tabs).toContain('aria-selected="true"');
    expect(tabs).toContain('role="tabpanel"');
    expect(tabs).toContain('Panel A');
    expect(tabs).not.toContain('Panel B');

    const seg = renderToStaticMarkup(
      <SegmentedControl
        aria-label="View mode"
        value="board"
        onChange={() => undefined}
        options={[
          { value: 'board', label: 'Board' },
          { value: 'list', label: 'List' },
        ]}
      />
    );
    expect(seg).toContain('role="radiogroup"');
    expect(seg).toContain('role="radio"');
    expect(seg).toContain('aria-checked="true"');
  });

  it('renders Modal, ConfirmDialog, StateView, and Tooltip', () => {
    expect(
      renderToStaticMarkup(
        <Modal open={false} onClose={() => undefined} title="Hidden">
          Body
        </Modal>
      )
    ).toBe('');

    const modal = renderToStaticMarkup(
      <Modal open onClose={() => undefined} title="Settings" description="Room options">
        Body
      </Modal>
    );
    expect(modal).toContain('role="dialog"');
    expect(modal).toContain('aria-modal="true"');
    expect(modal).toContain('Settings');

    const confirm = renderToStaticMarkup(
      <ConfirmDialog
        open
        onClose={() => undefined}
        onConfirm={() => undefined}
        title="Delete item"
        description="Cannot be undone"
        danger
      />
    );
    expect(confirm).toContain('role="alertdialog"');
    expect(confirm).toContain('Delete item');

    expect(renderToStaticMarkup(<StateView variant="loading" />)).toContain('role="status"');
    expect(renderToStaticMarkup(<StateView variant="empty" title="Nothing here" />)).toContain('role="region"');
    expect(renderToStaticMarkup(<StateView variant="error" title="Failed" onRetry={() => undefined} />)).toContain('role="alert"');
    expect(renderToStaticMarkup(<StateView variant="forbidden" />)).toContain('role="alert"');
    expect(renderToStaticMarkup(<StateView variant="not_found" />)).toContain('role="region"');

    const tooltip = renderToStaticMarkup(
      <Tooltip content="Shortcut">
        <button type="button">Help</button>
      </Tooltip>
    );
    expect(tooltip).toContain('Help');
  });
});
