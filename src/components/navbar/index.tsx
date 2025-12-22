/* eslint-disable @next/next/no-img-element */
import { useAuth } from '@llh/hooks';
import React, { useEffect, useRef, useState } from 'react';
import { FaUserLarge } from 'react-icons/fa6';
import Image from 'next/image';
import { fetchNotifications, readNotification } from '@llh/queries/notification';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { INotification } from '@llh/types/types';
import { useAppDispatch, useAppSelector } from '@llh/redux/store';
import { useGetSingleAdmin } from '@llh/hooks/admin/getAdmin';
import { setadminDetails } from '@llh/redux/slices/admin';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { getAgentOnboarding } from '@llh/queries/agentOnboarding';

const Navbar = ({}: { isOpen: boolean; mdScreen: boolean }) => {
    const queryClient = useQueryClient();
    const { authData } = useAuth();
    const dispatch = useAppDispatch();
    const [open, setOpen] = useState(false);

    const dropdownRef = useRef<HTMLDivElement>(null);

    const { data } = useQuery<{ edges: INotification[]; totalCount: number }>('notifications', fetchNotifications);
    const { lastLoggedIn } = useAppSelector((state) => state.auth);
    const router = useRouter();
    const { handleGetSingleAdmin } = useGetSingleAdmin(authData?.id as string);
    
    // Check if user is an agent
    const isAgent = authData?.roleData?.name?.toLowerCase().includes('agent') || false;
    
    // Fetch agent onboarding data if user is an agent
    // Use retry: false and handle errors gracefully to prevent issues during onboarding
    const { data: agentOnboardingData, error: onboardingError } = useQuery(
        ['agentOnboarding', authData?.id],
        getAgentOnboarding,
        {
            enabled: !!authData?.id && isAgent,
            staleTime: 5 * 60 * 1000, // Cache for 5 minutes
            retry: false, // Don't retry on error (e.g., during onboarding when data doesn't exist yet)
            refetchOnWindowFocus: false, // Don't refetch on window focus to avoid unnecessary calls
        }
    );
    
    // Determine display name: company name for agents, otherwise firstName + lastName
    // Handle all edge cases: onboarding in progress, errors, missing data, etc.
    const displayName = (() => {
        // If not an agent, use firstName + lastName
        if (!isAgent) {
            return `${authData?.firstName || ''} ${authData?.lastName || ''}`.trim() || 'User';
        }
        
        // If agent but onboarding data exists and has company name, use it
        if (agentOnboardingData?.companyName) {
            return agentOnboardingData.companyName;
        }
        
        // If agent but no company name yet (onboarding in progress or error), fallback to firstName + lastName
        return `${authData?.firstName || ''} ${authData?.lastName || ''}`.trim() || 'User';
    })();

    const handleRoutetoProfile = async () => {
        try {
            console.log('Profile clicked, authData:', authData);
            if (!authData?.id) {
                console.error('No user ID found');
                toast.error('Unable to load profile. Please try again.');
                return;
            }
            const adminData = await handleGetSingleAdmin();
            console.log('Admin data fetched:', adminData);
            dispatch(setadminDetails(adminData));
            router.push('/management/view');
        } catch (error) {
            console.error('Error routing to profile:', error);
            toast.error('Unable to load profile. Please try again.');
        }
    };

    // close when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const mutation = useMutation(readNotification);

    const onRead = (id?: string) => {
        mutation.mutate(
            { markAll: !!id, id },
            {
                onSuccess: () => {
                    queryClient.invalidateQueries('notifications');
                }
            }
        );
    };

    return (
        <div className="  fixed left-0 right-0 z-50 transition-all inset-x-0 dark:bg-blacky dark:border-b h-20  bg-white/75 backdrop-blur-xl">
            <section className="flex h-full items-center justify-between pr-8 pl-0 md:pl-4">
                {/* <Image src={'/images/llh-logo.png'} width={100} height={100} alt=" Logo" className={`relative z-50`} /> */}
                <div className="flex items-center gap-x-3 pl-4">
                    <Image src="/images/lagoon.svg" width={30} height={30} alt="Logout" className={`relative z-50`} />
                    <span className="text-xl font-semibold">Ikoyi Lagoons</span>
                </div>

                <div className="flex flex-col gap-2 ">
                    <div className="flex items-center gap-5" ref={dropdownRef}>
                        <div className="relative inline-block cursor-pointer" onClick={() => setOpen((prev) => !prev)}>
                            <img
                                src="/images/notification-icon.svg"
                                alt="Notification"
                                className="w-6 h-6 text-blue-500"
                            />

                            {data?.totalCount ? (
                                <div className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 rounded-full">
                                    {data?.totalCount}
                                </div>
                            ) : (
                                <></>
                            )}
                        </div>
                        {open && (
                            <div className="absolute right-3 mt-8 w-[400px] z-50">
                                {/* Pointer (small rotated square) */}
                                <div className="absolute right-[11.8rem] -top-2 w-4 h-4 bg-white border-l border-t border-gray-200 rotate-45"></div>

                                <div className="bg-white shadow-lg border border-gray-200 rounded-[8px]">
                                    {/* Header */}
                                    <div className="flex justify-between items-center px-4 py-3 mb-5">
                                        <h2 className="text-lg font-semibold">Notification</h2>
                                        <button
                                            onClick={() => onRead()}
                                            className="text-blue-500 text-sm font-medium hover:underline cursor-pointer"
                                        >
                                            Clear all
                                        </button>
                                    </div>

                                    {/* Notification List */}
                                    <div className="max-h-[500px] overflow-y-auto">
                                        {(data?.edges || []).map((section, idx) => (
                                            <div key={idx} className="px-4 py-3">
                                                {/* Date */}
                                                <p className="text-sm text-gray-500 mb-2">
                                                    {new Date(section.createdAt as string).toLocaleDateString()}
                                                </p>

                                                {/* Items */}
                                                <div
                                                    className="flex justify-between mt-5"
                                                    onClick={() => onRead(section.id)}
                                                >
                                                    <div className="flex gap-2">
                                                        <div
                                                            className={`w-[8px] h-[8px] rounded-full bg-[#495F99]`}
                                                        ></div>
                                                        <div>
                                                            <div className="text-[16px] font-[400] -mt-[8px]">
                                                                {section.message}
                                                            </div>
                                                            <div
                                                                className={`mt-1 max-w-[114px text-xs p-[4px] text-center capitalize rounded ${
                                                                    section.actionTye === 'offer'
                                                                        ? `bg-[#E1E7EC] text-black w-[82px]`
                                                                        : `bg-[#799EFF] text-white`
                                                                }`}
                                                            >
                                                                {section.action}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <span className="text-xs text-[#5F6B7A] whitespace-nowrap">
                                                        {new Date(section.createdAt as string).toLocaleTimeString()}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}{' '}
                        <div
                            onClick={() => handleRoutetoProfile()}
                            className="cursor-pointer flex items-center gap-x-2"
                        >
                            <FaUserLarge color="#799EFF" size={20} />
                            <div className="flex flex-col">
                                <p className="text-md">
                                    {displayName}
                                </p>
                            </div>
                        </div>
                    </div>
                    <p className="text-[12px] text-[#6A758A]">
                        <span className="font-[800]">Last logged In:</span> <span>{lastLoggedIn}</span>
                    </p>
                </div>
            </section>
        </div>
    );
};

export default Navbar;
