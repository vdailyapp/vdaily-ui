import { TextInput } from '@vdailyapp/ui';

import { getAppLayout } from '@/components/layouts/AppLayout';
import { NextPageWithLayout } from '@/types';

const Home: NextPageWithLayout = () => {
  return (
    <div className="flex h-full w-full items-center justify-center dark:bg-gray-700 dark:text-gray-100">
      <h1>hello</h1>
      <TextInput></TextInput>
    </div>
  );
};

export default Home;
