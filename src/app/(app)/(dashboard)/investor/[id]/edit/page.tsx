'use client';

import Form from 'next/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@packages/select';
import { useRouter } from 'next/navigation';
import { GoArrowLeft } from 'react-icons/go';
import Image from 'next/image';

export default function Page() {
    const router = useRouter();

    return (
        <div className="">
            <section className="max-w-[1153px] mx-auto min-h-[85px]  px-4 [@media(min-width:680px)]:pl-[45px] sm:pl-[78px]">
                <div
                    onClick={() => {
                        router.push('/investor');
                    }}
                    className="  h-[85px] flex items-center gap-4 sm:text-[20px] font-inter font-medium"
                >
                    <GoArrowLeft className="text-[20px] font-bold" />
                    <p className="font-semibold">Edit Investor Record</p>
                </div>

                <div onClick={() => {}} className="flex items-center gap-3 mt-10 cursor-pointer">
                    <Image src={'/images/user.png'} alt="user-picture" width={72} height={72} />
                    <p className="text-[rgba(0,128,128,1)] sm:text-[16px] font-semibold">Tap to change Photo</p>
                </div>
               
            </section>
        </div>
    );
}
