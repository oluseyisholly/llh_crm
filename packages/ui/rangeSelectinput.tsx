import React, { useState } from 'react';

interface RangeInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    onRangeChange?: (range: { min: number | null; max: number | null }) => void;
    name?: string;
}

const RangeInput: React.FC<RangeInputProps> = ({
    onRangeChange,
    placeholder = 'Min - Max',
    className = '',
    name = 'input',
    ...rest
}) => {
    const [value, setValue] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const input = e.target.value;
        setValue(input);

        // Parse range (expecting format "min - max")
        const [min, max] = input.split('-').map((v) => v.trim());
        onRangeChange?.({
            min: min && !isNaN(Number(min)) ? Number(min) : null,
            max: max && !isNaN(Number(max)) ? Number(max) : null
        });
    };

    return (
        <div className="flex flex-col gap-2 w-full">
            <div>
                <label className="text-[#212934] text-[16px] font-medium">Maximum {name}</label>
                <input
                    {...rest}
                    type="text"
                    name="max"
                    value={value}
                    onChange={handleChange}
                    placeholder={placeholder}
                    className={`w-full px-4 py-[16px] text-[16px] font-[400] rounded-[4px] border border-[#B8C4CE] focus:outline-none  ${className}`}
                />
            </div>

            <div>
                <label className="text-[#212934] text-[16px] font-medium">Minimum {name}</label>
                <input
                    {...rest}
                    type="text"
                    name="min"
                    value={value}
                    onChange={handleChange}
                    placeholder={placeholder}
                    className={`w-full px-4 py-[16px] text-[16px] font-[400] rounded-[4px] border border-[#B8C4CE] focus:outline-none  ${className}`}
                />
            </div>
        </div>
    );
};

export default RangeInput;
