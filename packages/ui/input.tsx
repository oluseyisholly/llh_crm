import { cn } from '@packages/utils/cn';
import * as React from 'react';

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, label, ...props }, ref) => {
    return (
        <>
            {label ? (
                <div
                    className={cn(
                        `flex flex-col h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50`,
                        className
                    )}
                >
                    <p className="w-full text-[#6D7786] text-[14px]">{label}</p>
                    <input
                        type={type}
                        className={cn(
                            `flex w-full rounded-md bg-transparent px-3 py-1 text-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50`,
                            className
                        )}
                        ref={ref}
                        {...props}
                    />
                </div>
            ) : (
                <input
                    type={type}
                    className={cn(
                        `flex flex-col h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50`,
                        className
                    )}
                    ref={ref}
                    {...props}
                />
            )}
        </>
    );
});
Input.displayName = 'Input';

export { Input };
