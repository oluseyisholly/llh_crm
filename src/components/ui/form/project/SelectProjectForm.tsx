import { Button, Select, SelectItem, SelectTrigger, SelectValue } from '@packages/ui';
import React, { useState } from 'react';
import { SelectContent } from '@packages/select';
import { useRouter } from 'next/navigation';

const SelectProjectForm = () => {
    const [proj, setProj] = useState('');
    const [open, setOpen] = useState(false);
    const router = useRouter();

    const onChange = (val: string) => {
        setProj(val);
    };

    const onFinish = () => {
        console.log({ proj });

        if (!proj) {
            return;
        }

        localStorage.setItem('project', proj);
        router.push('/auth/login');
    };

    return (
        <div>
            <Select value={proj} onValueChange={onChange} open={open} onOpenChange={setOpen}>
                <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select Project" className="text-sm" />
                </SelectTrigger>
                <SelectContent>
                    {[
                        {
                            label: 'Ikoyi Lagoons',
                            value: 'Ikoyi Lagoons'
                        }
                    ].map((country) => (
                        <SelectItem key={country.value} value={country.value}>
                            {country.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>

            <Button
                type="submit"
                className={`cursor-pointer w-full bg-Green_primary text-[18px] h-[50px] rounded-[8px] text-white mt-7`}
                onClick={onFinish}
            >
                Continue
            </Button>
        </div>
    );
};

export default SelectProjectForm;
