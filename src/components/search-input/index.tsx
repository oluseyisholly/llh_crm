/** @format */
import React from 'react';
import { Search } from 'lucide-react';
import { Input } from '../../../packages/input';

interface SearchInputProps {
    placeholder: string;
    className?: string;
    iconClassName?: string;
    value?: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    type?: string;
    onClick?: () => void;
    containerClass?: string;
}

const SearchInput = ({
    placeholder,
    className,
    value,
    onChange,
    iconClassName,
    type,
    onClick,
    containerClass,
    ...props
}: SearchInputProps) => {
    return (
        <div
            className={`relative rounded-md border border-[#EDEFF3] w-full max-w-[280px] flex justify-end gap-2 items-center  ${containerClass}`}
            onClick={onClick}
        >
            <div className={` border-[#EDEFF3] pl-3  ${iconClassName ? iconClassName : 'top-[11px]'} `}>
                <Search size={18} color="#52575C" />
            </div>
            <Input
                className={` text-base text-[#52575C] w-full pl-0 shadow-none border-none dark:bg-white/5  dark:border-white/5 bg-[#fcfcfd] ${className}`}
                placeholder={placeholder || 'Search'}
                // value={value || ''}
                onChange={onChange}
                type={type}
                {...props}
            />
        </div>
    );
};

export default SearchInput;
