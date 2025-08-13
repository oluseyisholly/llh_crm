/** @format */
'use client';
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useMediaQuery } from 'react-responsive';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { Label } from '@radix-ui/react-dropdown-menu';

import { Logo } from '../logo';
import { navigationOptions } from '@llh/_shared/mockdata';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../../../packages/tooltip';

type Props = {
    setIsOpen: any;
    isOpen: boolean;
    isTab: boolean;
};

const SideBarScreen = ({ isOpen, isTab, setIsOpen }: Props) => {
    const [hoveredTab, setHoveredTab] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<string>('1');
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

    return (
        <motion.div
            initial={{ x: isTab ? -250 : 0 }}
            variants={Sidebar_animation}
            animate={isOpen ? 'open' : 'closed'}
            className="fixed left-0 z-50 flex flex-col justify-between h-full bg-white border-r border-r-gray-100 w-60"
        >
            <ul className={`flex flex-col ${isOpen ? 'px-4' : 'px-3 items-center '} mt-[14px] gap-1 w-full `}>
                <div className="mb-8">{isOpen ? <Logo width={150} height={150} /> : <div>CM</div>}</div>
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
