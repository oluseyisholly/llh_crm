/** @format */
'use client';
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useMediaQuery } from 'react-responsive';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { Label } from '@radix-ui/react-dropdown-menu';

import { Logo } from '../logo';
import { navigationOptions } from '@llh/_shared/mockdata';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../../../packages/tooltip';
import Image from 'next/image';
import { useAuth } from '@llh/hooks';

type Props = {
    setIsOpen: any;
    isOpen: boolean;
    isTab: boolean;
};

const SideBarScreen = ({ isOpen, isTab, setIsOpen }: Props) => {
    const [, setHoveredTab] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<string>('2');
    const isMd = useMediaQuery({ minWidth: 768, maxWidth: 1023 });

    const Sidebar_animation = isTab
        ? {
              open: {
                  x: 0,
                  width: '15rem',
                  transition: {
                      damping: 40
                  }
              },
              closed: {
                  x: -250,
                  width: 0,
                  transition: {
                      damping: 40,
                      delay: 0.15
                  }
              }
          }
        : {
              open: {
                  width: '15rem',
                  transition: {
                      damping: 40
                  }
              },
              closed: {
                  width: '4rem',
                  transition: {
                      damping: 40
                  }
              }
          };

    useEffect(() => {
        if (isTab || isMd) {
            setIsOpen(false);
        } else {
            setIsOpen(true);
        }
    }, [isTab, isMd, setIsOpen]);

    const handleMouseEnter = (tabId: string) => {
        setHoveredTab(tabId);
    };

    const handleMouseLeave = () => {
        setHoveredTab(null);
    };

    const handleTabClick = (tabId: string) => {
        setActiveTab(tabId);
    };

    const { handleLogout } = useAuth()

    return (
        <motion.div
            initial={{ x: isTab ? -250 : 0 }}
            variants={Sidebar_animation}
            animate={isOpen ? 'open' : 'closed'}
            // className='fixed z-50 border-r border-r-gray-100 w-60 flex flex-col justify-between'
            className="fixed left-0 z-50 flex flex-col justify-between h-full bg-white w-60"
        >
            <ul className={`flex flex-col ${isOpen ? 'px-4' : 'px-3 items-center '} mt-[14px] gap-1 w-full `}>
                <div className="mb-8">
                    {isOpen ? (
                        <h2 className="font-semibold text-[40px] text-[#008080]">PRISM</h2>
                    ) : (
                        <h2 className="font-semibold text-[20px] text-[#008080]">PRISM</h2>
                    )}
                </div>
                {navigationOptions.map((data) => (
                    <li key={data.id} className="w-full" onClick={() => handleTabClick(data.id)}>
                        <Link href={data?.href} passHref>
                            <div
                                className={`hover:text-primary flex items-center font-semibold h-[40px] rounded ${
                                    data.id === '9' ? 'mt-10' : ''
                                } ${isOpen ? 'justify-start gap-x-3 ' : 'justify-center'} ${
                                    activeTab === data.id ? 'bg-blacky text-primary' : 'text-[#8895A7]'
                                }`}
                                onMouseEnter={() => handleMouseEnter(data.id)}
                                onMouseLeave={handleMouseLeave}
                            >
                                {isOpen ? (
                                    <>
                                        <div className="text-sm">{data.icon}</div>
                                        <p className={`text-sm font-medium ${isOpen ? 'flex' : 'hidden'}`}>
                                            {data.title}
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <TooltipProvider delayDuration={0}>
                                            <Tooltip>
                                                <TooltipTrigger>{data.icon}</TooltipTrigger>
                                                <TooltipContent>
                                                    <Label className="text-sm text-black ">{data.title}</Label>
                                                </TooltipContent>
                                            </Tooltip>
                                        </TooltipProvider>
                                    </>
                                )}
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>
            <div className="flex flex-col ml-5 mt-28">
                <div className='flex gap-3 cursor-pointer' onClick={handleLogout}>
                    <Image
                        src={'/images/logout.png'}
                        width={30}
                        height={30}
                        alt=" Logo"
                        // className={`w-[172px] h-[32px]`}
                    />
                    <p>Logout</p>
                </div>

                <div className='mt-7 flex justify-center items-center'>
                <Logo width={100} height={100} />
                </div>
            </div>
            {!isMd && (
                <div
                    onClick={() => setIsOpen(!isOpen)}
                    className={`p-4 cursor-pointer flex items-center ${isOpen ? 'justify-end' : 'justify-center '}`}
                >
                    <div className={`w-8 h-8 flex items-center justify-center rounded-md bg-blacky `}>
                        {isOpen ? <ChevronLeft color="white" size={18} /> : <ChevronRight size={18} color="white" />}
                    </div>
                </div>
            )}
        </motion.div>
    );
};

export default SideBarScreen;
