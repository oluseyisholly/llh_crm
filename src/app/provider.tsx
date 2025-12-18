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
            content: (
                <div className="space-y-2">
                  <p>
                    <strong>Your Personalized dashboard</strong> provides a quick snapshot of your performance and activity on the PRISM platform.
                  </p>
                  <p>
                    At the top, you’ll see your <strong>Agent Profile</strong> and your <strong>Referral Link</strong> - be sure to share this unique link with potential buyers to ensure your commission is properly tracked.</p>
                
                    From here, you can:
                  <ul>
                    <li>- View your registered buyers – including their names, registration dates, and unique customer IDs.</li>
                    <li>- Track purchases – see what properties each buyer has requested or purchased, along with transaction status and payment stage.</li>
                    <li>- Monitor commission performance – your commissions are calculated based on the verified purchases and payments of your referred buyers. These are displayed clearly so you can track what’s been earned and what’s pending.</li>
                   </ul>
                   <p>
                    

Stay proactive: Use this page to follow up with buyers, guide them through the verification process, remind them about upcoming payments, and support them as they make their land ownership journey in Ikoyi Lagoons.
                   </p>
                  
                </div>
              )    
        },
        {
            selector: '.tour-step-2',
            content: (
                <div className="space-y-2">
  <p>
     Welcome to your personalized <strong>Property marketplace.</strong>
  </p>

  <p>
   
    Begin your search by exploring the <strong>Ikoyi Lagoons Districts</strong>, a curated collection of prime land offerings, arranged by location within the island.
  </p>

  <p>
    Use the smart filters to tailor your search based on size, budget, or preference. To view a property, simply click on it to view detailed information, including location, size, estimate, indicative pricing, and availability.
  </p>
</div>

            )
                
        },
        {
            selector: '.tour-step-3',
            content: (
                <div className="space-y-2">
                <p>
                 The <strong>Admin page</strong> is your control center for managing your account information and viewing important updates.
                </p>
              
                <p>
                 
                The <strong>Profile</strong> section displays your key account details, including your name, email address, Agent Code, and registration status. These details help us identify you as the verified representative for any clients you&apos;ve referred.
                </p>
              
                <p>
                  Use the <strong>Requests</strong> tab to track submissions and approvals, such as commission requests, profile updates, or account support issues.
                </p>
                <p>If you need help or wish to update your details, please follow approved change request process to maintain data integrity across the platform.</p>
              </div>
            )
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

const steps = [
    {
        selector: '.tour-step-1',
        content: (
            <div className="text-gray-700 text-base leading-relaxed space-y-4">
                <p>
                    Your personalised dashboard provides a quick snapshot of your performance and activity on the PRISM
                    platform.
                </p>

                <p>
                    At the top, you’ll find your Agent Profile and your
                    <strong>Referral Link</strong>. Be sure to share this unique link with potential buyers to ensure
                    your commission is properly tracked.
                </p>

                <p>Below, you’ll see key performance indicators presented in summary cards, including:</p>

                <ul className="list-disc list-inside space-y-1">
                    <li>Total number of verified investors introduced</li>
                    <li>Total value of transactions attributed to you</li>
                    <li>Total commission earned to date</li>
                </ul>

                <p>Use this dashboard to stay on top of your activity and maximise your success as a PRISM agent.</p>
            </div>
        )
    },
    {
        selector: '.tour-step-2',
        content: (
            <div className="text-gray-700 text-base leading-relaxed space-y-4">
                <p>Welcome to your personalised property marketplace.</p>

                <p>
                    Begin your search by exploring the
                    <strong>Ikoyi Lagoons Districts</strong>, a curated collection of prime land offerings arranged by
                    location within the Island.
                </p>

                <p>Use the smart filters to tailor your search based on size, budget, or preference.</p>

                <p>
                    When a plot captures your interest, simply click on it to view detailed information, including
                    location, size estimate, indicative pricing, and availability.
                </p>
            </div>
        )
    },
    {
        selector: '.tour-step-3',
        content: (
            <div className="text-gray-700 text-base leading-relaxed space-y-4">
                <p>
                    The Admin page is your control centre for managing your account information and viewing important
                    updates.
                </p>

                <p>
                    The <strong>Profile</strong> section displays your key account details, including your name, email
                    address, Agent Code, and registration status. These details help us identify you as the verified
                    representative for any clients you’ve referred.
                </p>

                <p>
                    Use the <strong>Requests</strong> tab to track submissions and approvals, such as commission
                    requests, profile updates, or account support issues.
                </p>

                <p>
                    If you need help or wish to make a details change, please follow the approved change request process
                    to maintain data integrity across the platform.
                </p>
            </div>
        )
    }
];
