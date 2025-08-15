'use client';

import Form from 'next/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@packages/select';
import { useParams, useRouter } from 'next/navigation';
import { GoArrowLeft } from 'react-icons/go';
import Image from 'next/image';
import { Button, Input } from '@packages/ui';

export default function Page() {
    const router = useRouter();

    const params = useParams();
    const { id } = params;

    console.log('id::', id);

    return (
        <div className="">
            <section className="max-w-[1153px] mx-auto min-h-[85px]  px-4 [@media(min-width:680px)]:pl-[45px] sm:pl-[78px]">
                <div
                    onClick={() => {
                        router.push('/investor');
                    }}
                    className="h-[85px] flex items-center gap-4 sm:text-[20px] font-inter font-medium"
                >
                    <GoArrowLeft className="text-[20px] font-bold cursor-pointer" />
                    <p className="font-semibold">Edit Investor Record</p>
                </div>

                <div onClick={() => {}} className="flex items-center gap-3 mt-10 cursor-pointer">
                    <Image src={'/images/user.png'} alt="user-picture" width={72} height={72} />
                    <p className="text-[rgba(0,128,128,1)] sm:text-[16px] font-semibold">Tap to change Photo</p>
                </div>
                <Form
                    action=""
                    id="edit-investors"
                    className="grid gap-5 mt-10 *:w-[400px] *:h-[54px] *:cursor-pointer"
                >
                    <Input placeholder="First Name" />
                    <Input placeholder="Last Name" />
                    <Input placeholder="Email Address" />
                    <Select>
                        <SelectTrigger className="w-full py-[26px]">
                            <SelectValue placeholder="City" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="City-1">City-1</SelectItem>
                            <SelectItem value="City-2">City-2</SelectItem>
                            <SelectItem value="City-3">City-3</SelectItem>
                        </SelectContent>
                    </Select>
                    <Select>
                        <SelectTrigger className="w-full py-[26px]">
                            <SelectValue placeholder="Country" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Country-1">Country-1</SelectItem>
                            <SelectItem value="Country-2">Country-2</SelectItem>
                            <SelectItem value="Country-3">Country-3</SelectItem>
                        </SelectContent>
                    </Select>
                </Form>
                <Button
                    form="edit-investor"
                    onClick={() => {
                        router.push('/investor');
                    }}
                    type="submit"
                    className=" opacity-50 hover:scale-110 transition-all cursor-pointer w-40 bg-Green_primary text-[18px] h-[50px] mt-5 rounded-[8px] text-white"
                >
                    Save Changes
                </Button>
            </section>
        </div>
    );
}
