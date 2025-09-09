// Select.tsx
import { cn } from '@packages/utils/cn';
import { ChevronDown } from 'lucide-react';
import * as React from 'react';

type Option = { value: string; label: string };

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label: string;
    placeholder?: string;
    options: Option[];
}

const LLHSelect = React.forwardRef<HTMLSelectElement, SelectProps>(
    ({ className, label, placeholder, options, defaultValue, onChange, ...props }, ref) => {
        const [focused, setFocused] = React.useState(false);
        const [hasValue, setHasValue] = React.useState<boolean>(() => {
            const dv = defaultValue ?? props.value;
            return dv !== undefined && dv !== '';
        });

        // keep hasValue in sync for controlled component (props.value)
        React.useEffect(() => {
            if (props.value !== undefined) setHasValue(!!props.value);
        }, [props.value]);

        const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
            setHasValue(!!e.target.value);
            onChange?.(e);
        };

        return (
            <div className="relative">
                <select
                    ref={ref}
                    className={cn(
                        `appearance-none peer h-[64px] w-full rounded-md border border-input bg-transparent px-3 pt-4 pb-1 font-[500] text-[16px] shadow-sm
                                 placeholder-transparent focus:border-primary focus:ring-0 disabled:cursor-not-allowed disabled:opacity-50`,
                        className
                    )}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    onChange={handleChange}
                    defaultValue={defaultValue ?? ''}
                    {...props}
                >
                    {/* Placeholder option shown when empty */}
                    <option value="" disabled>
                        {placeholder ?? label}
                    </option>

                    {options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>

                {/* Render label only when focused OR a value exists -> avoids overlap when empty */}
                {(focused || hasValue) && (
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

                {/* Arrow */}
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <ChevronDown className="h-6 w-6" />
                </span>
            </div>
        );
    }
);

LLHSelect.displayName = 'Select';
export { LLHSelect };
