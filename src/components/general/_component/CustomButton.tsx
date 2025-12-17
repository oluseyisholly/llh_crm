
'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@packages/utils';

// 1. Define variants
const buttonVariants = cva(
    'inline-flex items-center whitespace-nowrap break-keep cursor-pointer justify-center rounded-[8px] text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
    {
        variants: {
            variant: {
                primary: 'bg-blue-600 text-white bg-[rgba(0,128,128,1)] hover:bg-gray-300 focus:ring-gray-100',
                secondary: 'bg-gray-100 text-gray-800 hover:bg-gray-300 focus:ring-gray-300',
                outline:
                    'border border-[rgba(0,128,128,1)]  text-[rgba(0,128,128,1)] hover:bg-gray-300 focus:ring-gray-100 border-[1px] ',
                ordinary: 'border border-[black]  text-[black] hover:bg-gray-300 focus:ring-gray-100 border-[1px] ',
                danger: 'bg-white border-red-700 text-red-700 hover:bg-gray-300 focus:ring-gray-300 border-[1px]'
            },
            size: {
                sm: 'px-3 py-1.5 text-xs',
                md: 'px-4 py-2 text-sm',
                lg: 'px-5 py-3 text-base'
            }
        },
        defaultVariants: {
            variant: 'primary',
            size: 'lg'
        }
    }
);

// 2. Button props type
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

// 3. ForwardRef Button
const CustomButton = forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, ...props }, ref) => {
    return <button ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />;
});

CustomButton.displayName = 'Button';
export { CustomButton, buttonVariants };
