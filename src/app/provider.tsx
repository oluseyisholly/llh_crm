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
            content: `dashboard The Dashboard gives you a quick summary of your activity.
At the top, you’ll see your referral link and profile info.
Below, the cards show number of investors, total transaction value, and total commission earned`
        },
        {
            selector: '.tour-step-2',
            content:
                'Plot The Plots page is your property marketplace—start in Explore Ikoyi Lagoons Districts to browse what’s available by location. Use filters to narrow down your search based on your preferences. When you find a plot you like, click on it to see more details'
        },
        {
            selector: '.tour-step-3',
            content: `The Admin page is where you manage your account and requests.
On Profile, you can view your personal details like name, role, agent code, phone, email, and activity dates.
Switch to Requests to see and track any submissions or approvals tied to your account`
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
