import { ReactElement } from 'react';
import { Provider } from 'react-redux';
import { UIProvider } from '@vdailyapp/ui';

import AppContextProvider from '@/contexts/AppContext';
import { store } from '@/redux';
import { AppPropsWithLayout } from '@/types';

import '@/styles/globals.scss';

const App = ({ Component, pageProps }: AppPropsWithLayout) => {
  const getLayout = Component.getLayout ?? ((page: ReactElement) => page);

  return (
    <AppContextProvider>
      <Provider store={store}>
        <UIProvider>{getLayout(<Component {...pageProps} />)}</UIProvider>
      </Provider>
    </AppContextProvider>
  );
};
export default App;
