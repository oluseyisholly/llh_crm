'use client';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../../../../packages/select';
import Form from 'next/form';
import Image from 'next/image';
import { IoIosAdd } from 'react-icons/io';
import { useRouter } from 'next/navigation';
import BackButton from '@llh/components/general/backbutton';

export default function Page() {
    const router = useRouter();
    return (
        <div className="px-10">
            <BackButton isArrow={true} title="Add New Plots" isBadge={false} />
            <div className="my-9">
                <p className="text-[12px] font-semibold">4/ 4: Payment Terms</p>
            </div>

            <Form action={() => {}}>
                <div className="grid grid-cols-[200px_1fr] gap-5 pr-30">
                    <div className="relative">
                        <Image
                            src={'/images/percentage-square.png'}
                            alt=""
                            width={20}
                            height={20}
                            className="absolute top-[50%] translate-y-[-50%]"
                        />
                        <Select>
                            <SelectTrigger className="w-full py-5 cursor-pointer">
                                <SelectValue className="" placeholder="Percentage" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem className="cursor-pointer" value="light">
                                    Light
                                </SelectItem>
                                <SelectItem className="cursor-pointer" value="dark">
                                    Dark
                                </SelectItem>
                                <SelectItem className="cursor-pointer" value="system">
                                    System
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <Select>
                        <SelectTrigger className="w-full py-5 cursor-pointer">
                            <SelectValue placeholder="Select Terms" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem className="cursor-pointer" value="light">
                                Light
                            </SelectItem>
                            <SelectItem className="cursor-pointer" value="dark">
                                Dark
                            </SelectItem>
                            <SelectItem className="cursor-pointer" value="system">
                                System
                            </SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div>
                    <button
                        onClick={() => {}}
                        type="submit"
                        className="w-35 border-2 border-Green_primary text-[16px] py-2 mt-10 rounded-[8px] text-Green_primary flex justify-center cursor-pointer hover:bg-Green_primary hover:text-white"
                    >
                        <IoIosAdd className="text-[25px]" />
                        Add Terms
                    </button>
                </div>
            </Form>

            <div>
                <button
                    onClick={() => {
                        router.push('/plot');
                    }}
                    type="submit"
                    className="w-35  text-white bg-Green_primary text-[16px] py-[10] mt-40 rounded-[8px]  flex justify-center cursor-pointer  hover:opacity-80"
                >
                    Add Project
                </button>
            </div>
        </div>
    );
}
