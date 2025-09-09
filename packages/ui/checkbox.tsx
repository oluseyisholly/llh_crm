'use client';

import * as React from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { CheckIcon } from '@radix-ui/react-icons';
import { cn } from '@packages/utils/cn';

interface CheckBoxExtendedProps extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> {
    label?: string;
}

const Checkbox = React.forwardRef<React.ElementRef<typeof CheckboxPrimitive.Root>, CheckBoxExtendedProps>(
    ({ className, label, ...props }, ref) => (
        <div className="flex items-center gap-[8px]">
            <CheckboxPrimitive.Root
                ref={ref}
                className={cn(
                    'peer h-[18px] w-[18px] shrink-0 rounded-[2px] border border-gray-300  focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-[rgba(0,128,128,1)] data-[state=checked]:text-primary-foreground data-[state=checked]:border-[#B8C4CE]',
                    className
                )}
                {...props}
            >
                <CheckboxPrimitive.Indicator className={cn('flex items-center justify-center text-current')}>
                    <CheckIcon className="h-[16px] w-[15px] stroke-[9]" />
                </CheckboxPrimitive.Indicator>
            </CheckboxPrimitive.Root>
            {label && <label className="text-sm text-[#212934] text-[14px] font-[400]">{label}</label>}
        </div>
    )
);
Checkbox.displayName = CheckboxPrimitive.Root.displayName;

export { Checkbox };
