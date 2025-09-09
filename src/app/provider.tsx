'use client';

import { Provider } from 'react-redux';
import { store, persistor } from '@llh/redux/store';
import { Toaster } from 'sonner';
import { QueryClient, QueryClientProvider } from 'react-query';
import { useState } from 'react';
import { PersistGate } from 'redux-persist/integration/react';

export default function Providers({ children }: { children: React.ReactNode }) {
    const [queryClient] = useState(
        () =>
            new QueryClient({
                defaultOptions: {
                    queries: {
                        retry: false,
                        staleTime: 1000 * 60 * 10, // Data is considered fresh for 10 minutes
                        cacheTime: 1000 * 60 * 15, // Data is kept in cache for 15 minutes
                        refetchOnMount: false, // Do not refetch on component mount
                        refetchOnWindowFocus: false // Do not refetch on window focus
                    }
                }
            })
    );

    return (
        <Provider store={store}>
            <PersistGate loading={null} persistor={persistor}>
                <QueryClientProvider client={queryClient}>
                    {children}
                    <Toaster position="top-right" richColors />
                </QueryClientProvider>
            </PersistGate>
        </Provider>
    );
}
