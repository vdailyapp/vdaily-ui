import { useState } from 'react';
import { Breadcrumb, useBreadcrumbs } from '@vdailyapp/ui';
import { Home, Package, ShoppingCart, Settings, User } from 'lucide-react';

export default function BreadcrumbDemo() {
  const [copiedPath, setCopiedPath] = useState<string>('');

  // Example 1: Static items with icons
  const staticItems = [
    { label: 'Home', path: '/', icon: <Home size={16} /> },
    { label: 'Products', path: '/products', icon: <Package size={16} /> },
    { label: 'Electronics', path: '/products/electronics', icon: <ShoppingCart size={16} /> },
  ];

  // Example 2: Items with preview
  const itemsWithPreview = [
    {
      label: 'Home',
      path: '/',
      icon: <Home size={16} />,
      preview: 'Return to the main dashboard',
    },
    {
      label: 'Settings',
      path: '/settings',
      icon: <Settings size={16} />,
      preview: <div className="space-y-1"><strong>Settings</strong><p>Manage your account settings</p></div>,
    },
    {
      label: 'Profile',
      path: '/settings/profile',
      icon: <User size={16} />,
      preview: 'Update your profile information',
    },
  ];

  const handleCopy = (path: string) => {
    setCopiedPath(path);
    setTimeout(() => setCopiedPath(''), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-6xl mx-auto space-y-12">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Breadcrumb Component Demo
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Interactive examples of the Breadcrumb component with various features
          </p>
        </div>

        {/* Example 1: Basic Breadcrumb */}
        <section className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Basic Breadcrumb
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Simple breadcrumb with default separator
          </p>
          <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded border border-gray-200 dark:border-gray-700">
            <Breadcrumb items={staticItems} />
          </div>
          <div className="mt-4">
            <pre className="text-sm bg-gray-100 dark:bg-gray-950 p-4 rounded overflow-x-auto">
              <code>{`<Breadcrumb items={[
  { label: 'Home', path: '/', icon: <Home size={16} /> },
  { label: 'Products', path: '/products', icon: <Package size={16} /> },
  { label: 'Electronics', path: '/products/electronics', icon: <ShoppingCart size={16} /> }
]} />`}</code>
            </pre>
          </div>
        </section>

        {/* Example 2: With Hover Preview */}
        <section className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            With Hover Preview
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Hover over items to see preview information
          </p>
          <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded border border-gray-200 dark:border-gray-700">
            <Breadcrumb items={itemsWithPreview} onCopy={handleCopy} />
          </div>
          {copiedPath && (
            <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded text-green-800 dark:text-green-200">
              Copied: {copiedPath}
            </div>
          )}
          <div className="mt-4">
            <pre className="text-sm bg-gray-100 dark:bg-gray-950 p-4 rounded overflow-x-auto">
              <code>{`<Breadcrumb items={[
  {
    label: 'Settings',
    path: '/settings',
    icon: <Settings size={16} />,
    preview: 'Manage your account settings'
  }
]} />`}</code>
            </pre>
          </div>
        </section>

        {/* Example 3: Compound Components */}
        <section className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Compound Components
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Use Breadcrumb.Item for more control
          </p>
          <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded border border-gray-200 dark:border-gray-700">
            <Breadcrumb separator=">">
              <Breadcrumb.Item label="Home" path="/" icon={<Home size={16} />} />
              <Breadcrumb.Item 
                label="Products" 
                path="/products" 
                icon={<Package size={16} />}
                preview="Browse all products"
              />
              <Breadcrumb.Item 
                label="Details" 
                path="/products/123" 
                icon={<ShoppingCart size={16} />}
              />
            </Breadcrumb>
          </div>
          <div className="mt-4">
            <pre className="text-sm bg-gray-100 dark:bg-gray-950 p-4 rounded overflow-x-auto">
              <code>{`<Breadcrumb separator=">">
  <Breadcrumb.Item label="Home" path="/" icon={<Home />} />
  <Breadcrumb.Item label="Products" path="/products" />
  <Breadcrumb.Item label="Details" path="/products/123" />
</Breadcrumb>`}</code>
            </pre>
          </div>
        </section>

        {/* Example 4: Custom Separator */}
        <section className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Custom Separator
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Use custom separators like arrows or dots
          </p>
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded border border-gray-200 dark:border-gray-700">
              <div className="mb-2 text-sm text-gray-600 dark:text-gray-400">Arrow separator:</div>
              <Breadcrumb items={staticItems} separator="→" />
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded border border-gray-200 dark:border-gray-700">
              <div className="mb-2 text-sm text-gray-600 dark:text-gray-400">Chevron separator:</div>
              <Breadcrumb items={staticItems} separator="〉" />
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded border border-gray-200 dark:border-gray-700">
              <div className="mb-2 text-sm text-gray-600 dark:text-gray-400">Dot separator:</div>
              <Breadcrumb items={staticItems} separator="•" />
            </div>
          </div>
        </section>

        {/* Features List */}
        <section className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Features
          </h2>
          <ul className="space-y-3 text-gray-700 dark:text-gray-300">
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span><strong>Icon Support:</strong> Add icons to breadcrumb items for better visual context</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span><strong>Hover Preview:</strong> Show additional information when hovering over items</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span><strong>Copy to Clipboard:</strong> Click the copy icon to copy the route path</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span><strong>Auto Route Detection:</strong> Automatically generate breadcrumbs from React Router or Next.js</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span><strong>Compound Pattern:</strong> Use as compound components or with items prop</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span><strong>Custom Separators:</strong> Use any string or React component as separator</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span><strong>Dark Mode:</strong> Full support for dark mode themes</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span><strong>Accessible:</strong> ARIA-compliant navigation structure</span>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
