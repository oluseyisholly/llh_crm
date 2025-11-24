'use client';

import { Provider } from 'react-redux';
import { store, persistor } from '@llh/redux/store';
import { Toaster } from 'sonner';
import { QueryClient, QueryClientProvider } from 'react-query';
import { useState } from 'react';
import { PersistGate } from 'redux-persist/integration/react';
import { popOverVav } from '@llh/components/ui/popOverNav';
import { StylesObj, TourProvider } from '@reactour/tour';
import { popOverStyles } from '@llh/utils';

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

    const steps = [
        {
            selector: '.tour-step-1',
            content:
                'The Dashboard gives you a complete snapshot of your performance as an agent. You can easily copy your unique referral links and share them with investors. You’ll also see your total transaction value, total commissions earned, and the number of investors you’re managing. Below these stats, you’ll find a detailed table showing your investors, their transactions, and the commissions you’ve earned from each one.'
        },
        {
            selector: '.tour-step-2',
            content:
                'The Plots section is where you can explore and view all available properties. It gives you a clear overview of current listings, allowing you to check details and stay updated with the latest property opportunities. You’ll also see relevant news feeds here, keeping you informed about updates or announcements related to the properties.'
        },
        {
            selector: '.tour-step-3',
            content:
                'The Admin section is focused on your agent profile. Here, you can view your account information and submit requests directly to the management team when needed.'
        }
    ];

    return (
        <TourProvider
            showNavigation={true}
            steps={steps}
            styles={popOverStyles as StylesObj}
            disableInteraction={true} // lock user to the tour
            showCloseButton={false} // hide default close button
            onClickMask={() => {}} // disable mask click to close
            components={{
                Navigation: popOverVav
            }}
        >
            <Provider store={store}>
                <PersistGate loading={null} persistor={persistor}>
                    <QueryClientProvider client={queryClient}>
                        {children}
                        <Toaster position="top-right" richColors />
                    </QueryClientProvider>
                </PersistGate>
            </Provider>
        </TourProvider>
    );
}
