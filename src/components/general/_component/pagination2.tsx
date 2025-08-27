'use client';
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { has } from 'lodash';

interface PaginationProps {
    currentPage: number;
    totalItems: number;
    limit?: number;
    nextCursor?: string | null;
    prevCursor?: string | null;
    onPageChange: (params: { next?: string; prev?: string; limit: number; page?: number }) => void;
    hasNextPage?: boolean;
    hasPrevPage?: boolean;
    isLoading?: boolean;
}

export default function Pagination2({
    currentPage,
    totalItems,
    limit = 10,
    nextCursor = null,
    prevCursor = null,
    onPageChange,
    hasNextPage = false,
    hasPrevPage = false,
    isLoading = false
}: PaginationProps) {
    const totalPages = Math.ceil(totalItems / limit) || 0;

    const handlePageChange = (cursor: string | null, direction: 'next' | 'prev') => {
        if (cursor) {
            onPageChange({ [direction]: cursor, limit });
        }
    };

    const handleSelectPage = (page: number) => {
        onPageChange({ page, limit });
    };

    // Generate page numbers for display (limited range for simplicity)
    const pageRange = 5; // Show 5 pages around current page
    const startPage = Math.max(1, currentPage - Math.floor(pageRange / 2));
    const endPage = Math.min(totalPages, startPage + pageRange - 1);
    const pages = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);

    return (
        <div className="flex justify-between items-center ">
            <p className="text-[14px] text-[#6A758A]">{`showing ${currentPage} of ${totalPages} page${
                totalPages > 1 ? 's' : ''
            }`}</p>

            <div className="flex items-center space-x-2">
                <button
                    onClick={() => handlePageChange(prevCursor, 'prev')}
                    disabled={isLoading || !hasPrevPage}
                    className="p-2 rounded-md border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                    <ChevronLeft size={16} />
                </button>

                {pages.map((page) => (
                    <button
                        key={page}
                        // onClick={() => handleSelectPage(page)}
                        className={`px-3 py-2 rounded-md text-sm ${
                            currentPage === page ? 'bg-teal-500 text-white' : 'border border-gray-300 hover:bg-gray-50'
                        }`}
                    >
                        {page}
                    </button>
                ))}

                {/* <select
                    value={currentPage}
                    // onChange={(e) => handleSelectPage(parseInt(e.target.value))}
                    className="px-2 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <option key={page} value={page}>
                            {page}
                        </option>
                    ))}
                </select> */}

                <button
                    onClick={() => handlePageChange(nextCursor, 'next')}
                    disabled={isLoading || !hasNextPage}
                    className="p-2 rounded-md border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                    <ChevronRight size={16}/>
                </button>
            </div>
        </div>
    );
}
