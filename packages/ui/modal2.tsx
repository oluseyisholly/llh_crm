'use client';

import React from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
    showTermsLink?: boolean;
    closeOnOverlayClick?: boolean;
}

export const Modal2: React.FC<ModalProps> = ({
    isOpen,
    onClose,
    title,
    children,
    showTermsLink = true,
    closeOnOverlayClick = true
}) => {
    if (!isOpen) return null;

    return createPortal(
        <div className="fixed inset-0 z-[200]">
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
                onClick={closeOnOverlayClick ? onClose : undefined}
            />

            <div className="absolute inset-0 flex items-start justify-center p-6 sm:p-10 pt-12 overflow-y-auto">
                <div className="w-full max-w-[640px] bg-white rounded-[12px] shadow-xl relative mt-4">
                    {/* Header */}
                    {title && (
                        <div className="px-6 py-4 border-b border-gray-100 relative flex items-center justify-center">
                            <h3 className="text-[#000000] font-semibold text-[20px]">{title}</h3>
                            <button
                                aria-label="Close"
                                onClick={onClose}
                                className="absolute right-4 p-2 rounded-md hover:bg-gray-50"
                            >
                                <X className="w-5 h-5 text-gray-500" />
                            </button>
                        </div>
                    )}

                    <div className="px-8 py-6">
                        {children}

                        {showTermsLink && (
                            <div className="flex justify-center mt-8">
                                <a
                                    href="/legal/terms"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#008080] text-xs underline"
                                >
                                    Terms & Conditions
                                </a>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
};
