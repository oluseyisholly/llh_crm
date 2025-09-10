/* eslint-disable @next/next/no-img-element */
import { useAuth } from '@llh/hooks';
import { ChevronDown } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { FaUserLarge } from 'react-icons/fa6';
import Image from 'next/image';
import { fetchNotifications, readNotification } from '@llh/queries/notification';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { INotification } from '@llh/types/types';

const Navbar = ({}: { isOpen: boolean; mdScreen: boolean }) => {
    const queryClient = useQueryClient();
    const { authData } = useAuth();
    const [open, setOpen] = useState(false);

    const dropdownRef = useRef<HTMLDivElement>(null);

    const { data } = useQuery<{ edges: INotification[]; totalCount: number }>('notifications', fetchNotifications);

    console.log(data);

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

                <div className="flex gap-5" ref={dropdownRef}>
                    <div className="relative inline-block cursor-pointer" onClick={() => setOpen((prev) => !prev)}>
                        <img src="/images/notification-icon.svg" alt="Notification" className="w-6 h-6 text-blue-500" />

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
                                                    <div className={`w-[8px] h-[8px] rounded-full bg-[#495F99]`}></div>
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
                    <div className="flex items-center gap-x-2">
                        <FaUserLarge color="#799EFF" size={20} />
                        <p className="text-sm">
                            {' '}
                            {authData?.firstName} {authData?.lastName}
                        </p>
                        <ChevronDown />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Navbar;
