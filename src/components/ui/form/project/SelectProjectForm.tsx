import { Button } from '@packages/ui';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LLHSelect } from '@packages/ui/select-new';

const SelectProjectForm = () => {
    const [proj, setProj] = useState('');
    const router = useRouter();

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
            <LLHSelect
                label=""
                name="project"
                onChange={(e) => setProj(e.target.value)}
                options={[
                    {
                        label: 'Ikoyi Lagoons',
                        value: 'Ikoyi Lagoons'
                    }
                ]}
            />

            <Button
                type="submit"
                className={`cursor-pointer w-full bg-Green_primary text-[18px] rounded-[8px] text-white mt-7`}
                onClick={onFinish}
            >
                Continue
            </Button>
        </div>
    );
};

export default SelectProjectForm;
