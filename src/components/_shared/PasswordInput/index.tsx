import { cn } from '@packages/utils/cn';
import * as React from 'react';
import { AppButton } from '../AppButton';
import { IconEye, IconEyeOff } from '@tabler/icons-react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

const PasswordInput = React.forwardRef<HTMLInputElement, InputProps>(({ className, label, ...props }, ref) => {
    const [showPassword, setShowPassword] = React.useState(false);

    const handleVisibility = () => {
        setShowPassword((show) => !show);
    };

    return (
        <div className="relative w-full">
            <input
                type={showPassword ? 'text' : 'password'}
                placeholder=" "
                className={cn(
                    `peer h-[64px] w-full rounded-md border border-input bg-transparent px-3 pt-4 pb-1 font-[500] text-[16px] shadow-sm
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
            <AppButton
                type="button"
                size="icon"
                variant="ghost"
                className="absolute w-6 h-6 -translate-y-1/2 rounded-md right-1 top-1/2 text-muted-foreground"
                onClick={handleVisibility}
            >
                {showPassword ? <IconEye size={18} /> : <IconEyeOff size={18} />}
            </AppButton>
        </div>
    );
});

PasswordInput.displayName = 'Input';

export { PasswordInput };
