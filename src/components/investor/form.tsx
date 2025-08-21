'use client';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../packages/select';
import { useState } from 'react';

type VerificationStatus = 'Approve' | 'Pending' | 'Decline';

export default function Form() {
    const [verificationStatus, setVerification] = useState<VerificationStatus | string>('Approve');
    const handleChange = (value: string) => {
        setVerification(value);
    };

    return (
        <div>
            <form action="">
                <fieldset className="text-[16px] mb-2">Status</fieldset>
                <Select onValueChange={handleChange}>
                    <SelectTrigger className="w-[200px] border-2 p-5 rounded-[8px]">
                        <SelectValue placeholder="" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Approve">Approve</SelectItem>
                        <SelectItem value="Decline">Decline</SelectItem>
                        <SelectItem value="Pending">Pending</SelectItem>
                    </SelectContent>
                </Select>

                {/* text field is declined */}
                {verificationStatus === 'Decline' && (
                    <div className="mt-5">
                        <p className="text-[16px]">Reason why?</p>
                        <textarea
                            className="border w-[200px] h-[80px] mt-4 rounded-[5px] resize-none p-2"
                            value={'Expired international passport'}
                        ></textarea>
                    </div>
                )}
                <div className="mt-3">
                    <button
                        type="submit"
                        className="bg-Green_primary text-white w-[200px] border-2 p-2 h-[50px] rounded-[8px] cursor-pointer"
                    >
                        Submit
                    </button>
                </div>
            </form>
        </div>
    );
}
