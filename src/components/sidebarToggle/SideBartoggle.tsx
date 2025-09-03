// SidebarToggle.tsx
/** @format */
'use client';

import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

type SidebarToggleProps = {
    onToggle: () => void;
    isOpen: boolean;
    isMobile: boolean;
};

export default function SidebarToggle({ onToggle, isOpen, isMobile }: SidebarToggleProps) {
    return (
        <motion.button
            onClick={onToggle}
            className={`fixed top-1/2 flex items-center justify-center 
        w-8 h-16 -translate-y-1/2 bg-white rounded-r-lg shadow-md 
        border-r border-t border-b border-gray-200 z-50`}
            animate={{
                left: isOpen && isMobile ? '15rem' : '0rem' // slide with sidebar
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        >
            <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
                <ChevronRight className="w-5 h-5 text-gray-600" />
            </motion.div>
        </motion.button>
    );
}
