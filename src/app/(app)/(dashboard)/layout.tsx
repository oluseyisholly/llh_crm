// GeneralLayout.tsx
/** @format */
'use client';

import Navbar from '@llh/components/navbar';
import SideBarScreen from '@llh/components/sidebar';
import SidebarToggle from '@llh/components/sidebarToggle/SideBartoggle';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useMediaQuery } from 'react-responsive';
import { useAppDispatch, useAppSelector } from '@llh/redux/store';
import { setAuthData } from '@llh/redux/slices/auth';
import { jwtDecode } from 'jwt-decode';
import { useTour } from '@reactour/tour';
import { useRouter, usePathname } from 'next/navigation';
import { useQuery } from 'react-query';
import { getAgentOnboarding } from '@llh/queries/agentOnboarding';
import { toast } from 'sonner';

const GeneralLayout = ({ children }: { children: React.ReactNode }) => {
    const isMobile = useMediaQuery({ maxWidth: 640 });
    const isTablet = useMediaQuery({ minWidth: 641, maxWidth: 1024 });
    const isDesktop = useMediaQuery({ minWidth: 1025 });
    const dispatch = useAppDispatch();
    const { authData } = useAppSelector((state) => state.auth);
    const { setIsOpen: setIsTourOpen } = useTour();
    const [mounted, setMounted] = useState(false);
    const router = useRouter();
    const pathname = usePathname();
    
    // Check if user is an agent
    const userType = authData?.type || (typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('llh-auth') || '{}').type : null);
    const isAgent = userType === 'agent' || (authData?.roleData?.name || '').toLowerCase().includes('agent');
    
    // Fetch agent onboarding data
    const { data: agentOnboardingData, isLoading: isLoadingOnboarding } = useQuery(
        ['agentOnboardingCheck', authData?.id],
        getAgentOnboarding,
        {
            enabled: !!isAgent && !!authData?.id,
            staleTime: 0, // Always check fresh
            cacheTime: 0, // Don't cache
        }
    );

    // Initialize sidebar state based on screen size
    const [isOpen, setIsOpen] = useState(isDesktop);

    // Initialize auth data from token if Redux is empty
    useEffect(() => {
        if (!authData || !authData.id) {
            const token = typeof window !== 'undefined' ? localStorage.getItem('llh-tk') : null;
            if (token) {
                try {
                    const decoded: any = jwtDecode(token);
                    console.log('Decoded token for auth init:', decoded);
                    dispatch(setAuthData({
                        id: decoded.id,
                        firstName: decoded.firstName,
                        lastName: decoded.lastName,
                        email: decoded.email,
                        agentCode: decoded.agentCode,
                        roleData: decoded.roleData,
                        type: decoded.type || 'admin',
                    }));
                } catch (error) {
                    console.error('Failed to decode token:', error);
                }
            }
        }
    }, [authData, dispatch]);

    // Render only after hydration
    useEffect(() => setMounted(true), []);

    // Check agent onboarding status and redirect if not completed
    useEffect(() => {
        if (!isAgent || !authData?.id) return;
        
        // Allow access to onboarding page
        if (pathname?.includes('/auth/onboarding')) return;
        
        // Wait for onboarding data to load
        if (isLoadingOnboarding) return;
        
        // Check if onboarding is completed
        const onboardingStatus = agentOnboardingData?.status;
        const isOnboardingComplete = onboardingStatus === 'completed';
        
        // If onboarding doesn't exist or is not complete, show toast and redirect to onboarding page
        if (!isOnboardingComplete) {
            toast.info('Please complete your onboarding first');
            router.push('/auth/onboarding');
        }
    }, [isAgent, authData?.id, agentOnboardingData, isLoadingOnboarding, pathname, router]);

    // Update sidebar state when screen size changes
    useEffect(() => {
        if (isDesktop) {
            setIsOpen(true);
        } else if (isMobile || isTablet) {
            setIsOpen(false);
        }
    }, [isMobile, isTablet, isDesktop]);

    // auto-open sidebar tour only for newly signed up admin users — skip on mobile
    useEffect(() => {
        if (!mounted || isMobile) return;
        
        // Check if user is admin (not agent)
        const userType = authData?.type || (typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('llh-auth') || '{}').type : null);
        const isAgent = userType === 'agent';
        
        // Skip tour for agents (they have their own tour logic in agent pages)
        if (isAgent) return;
        
        // Only show tour if user is newly signed up
        const isNewUser = localStorage.getItem('isNewUser') === 'true';
        const hasSeenTour = localStorage.getItem('admin-seen-tour');
        
        // If user has already seen tour, don't show it again
        if (hasSeenTour) return;
        
        // Only show tour for new users
        if (isNewUser) {
            const timer = setTimeout(() => {
                setIsTourOpen(true);
                // Mark tour as seen and remove new user flag
                localStorage.setItem('admin-seen-tour', 'true');
                localStorage.removeItem('isNewUser');
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [mounted, isMobile, authData, setIsTourOpen]);

    return (
        <div className="flex w-full bg-white relative">
            {/* Sidebar */}
            <SideBarScreen setIsOpen={setIsOpen} isOpen={isOpen} isMobile={isMobile} />

            {/* Toggle button for mobile and tablet */}
            {isMobile && <SidebarToggle onToggle={() => setIsOpen(!isOpen)} isOpen={isOpen} isMobile={isMobile} />}

            {/* Overlay for mobile */}
            {isMobile && isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 bg-black z-40"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Main content */}
            <div
                className={`transition-all duration-300 ${
                    isOpen && !isMobile ? 'ml-[15rem]' : isTablet ? 'ml-[4rem]' : 'ml-0'
                } overflow-x-hidden w-full relative ${isOpen ? 'z-30' : ' z-20'}`}
            >
                <Navbar isOpen={isOpen} mdScreen={isTablet} />

                {/* <div className={`mx-auto  pb-10 overflow-y-auto h-screen pt-20`}>{children}</div> */}

                <div className=" pb-10 overflow-y-auto h-screen pt-20 bg-[#dff1f178]">{children}</div>
            </div>
        </div>
    );
};

export default GeneralLayout;
