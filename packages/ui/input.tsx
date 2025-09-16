import { cn } from '@packages/utils/cn';
import * as React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, placeholder, type = 'text', label, ...props }, ref) => {
    return (
        <div className="relative w-full">
            <input
                type={type}
                placeholder={placeholder || ''} // 👈 important for peer-placeholder-shown
                className={cn(
                    `no-spinners peer h-[64px] w-full rounded-md border border-input bg-transparent px-3 pt-4 pb-1 font-[500] text-[16px] shadow-sm
             placeholder-transparent focus:border-primary focus:ring-0 disabled:cursor-not-allowed disabled:opacity-50`,
                    className
                )}
                ref={ref}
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

Input.displayName = 'Input';

export { Input };
