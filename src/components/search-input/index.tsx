/** @format */
import React from "react";
import { Search } from "lucide-react";
import { Input } from "../../../packages/input";

interface SearchInputProps {
  placeholder: string;
  className?: string;
  iconClassName?: string;
  value: string;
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
      className={`relative rounded-md border border-[#EDEFF3]  ${containerClass}`}
      onClick={onClick}
    >
      <Input
        className={`border-[#EDEFF3] pl-10 text-xs text-[#52575C] shadow-none border dark:bg-white/5 w-full dark:border-white/5 bg-[#fcfcfd] ${className}`}
        placeholder={placeholder || "Search"}
        value={value}
        onChange={onChange}
        type={type}
        {...props}
      />
      <div
        className={`absolute  left-[15px]  ${
          iconClassName ? iconClassName : "top-[11px]"
        } `}
      >
        <Search size={18} color="#52575C" />
      </div>
    </div>
  );
};

export default SearchInput;
