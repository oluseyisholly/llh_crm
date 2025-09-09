import { cn } from '@packages/utils/cn';
import * as React from 'react';
import PhoneInput, { CountryData } from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

export interface InputProps {
    label?: string;
    value: string | undefined;
    onChange: (
        value: string,
        data: {} | CountryData,
        event: React.ChangeEvent<HTMLInputElement>,
        formattedValue: string
    ) => void;
    className?: string;
    type?: string;
    [key: string]: any; // Allow additional props if needed
}

const PhoneNumberInput = React.forwardRef<HTMLInputElement, InputProps>(({ className, label, ...props }, ref) => {
    return (
        <div className="relative w-full">
            <PhoneInput
                country={'ng'}
                inputClass={cn(
                    `peer h-[64px] w-full rounded-md border border-input bg-transparent 
         px-3 pt-4 pb-1 font-[500] text-[16px] shadow-sm 
         placeholder-transparent focus:border-primary focus:ring-0 
         disabled:cursor-not-allowed disabled:opacity-50`,
                    className
                )}
                buttonClass="!border-0 !bg-transparent" // flag button minimal look
                {...props}
            />
            {label && (
                <label
                    className={cn(
                        `absolute left-3 text-muted-foreground transition-all
               top-3.5 text-sm font-[400]
               peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm
               peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary
               peer-[:not(:placeholder-shown)]:top-1 peer-[:not(:placeholder-shown)]:text-xs`
                    )}
                >
                    {label}
                </label>
            )}
        </div>
    );
});

PhoneNumberInput.displayName = 'PhoneNumberInput';

export { PhoneNumberInput };
