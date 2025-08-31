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
            <div className="relative w-full">
                <select
                    ref={ref}
                    className={cn(
                        `block w-full appearance-none h-12 rounded-md border border-input bg-transparent
             px-3 pt-3 pb-2 text-sm focus:outline-none focus:ring-0`,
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
                            `absolute left-3 -top-2 z-10 inline-block px-1 text-xs transition-all
               pointer-events-none text-muted-foreground`,
                            // adapt background for dark mode if you use it:
                            'bg-white dark:bg-slate-900'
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
