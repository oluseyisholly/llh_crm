'use client';

import Title from '../../../../../components/general/backbutton';
import { Input } from '../../../../../../packages/input';
import Form from 'next/form';
import { useRouter } from 'next/navigation';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@packages/select';

export default function Page() {
    const router = useRouter();

    return (
        <div className="px-10">
            <Title isArrow={true} title={'Add investor'} isBadge={false} />
            <Form action="" className="grid grid-cols-1 gap-5 mt-5">
                <Input placeholder="First Name" className="w-[250px] h-[50px] " />
                <Input placeholder="Last Name" className="w-[250px] h-[50px]" />
                <Input placeholder="Email Address" className="w-[250px] h-[50px]" />

                <Select>
                    <SelectTrigger className="w-[250px] py-6">
                        <SelectValue placeholder="City" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="City-1">City-1</SelectItem>
                        <SelectItem value="City-2">City-2</SelectItem>
                        <SelectItem value="City-3">City-3</SelectItem>
                    </SelectContent>
                </Select>

                {/*  */}
                <Select>
                    <SelectTrigger className="w-[250px] py-6">
                        <SelectValue placeholder="Country" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Country-1">Country-1</SelectItem>
                        <SelectItem value="Country-2">Country-2</SelectItem>
                        <SelectItem value="Country-3">Country-3</SelectItem>
                    </SelectContent>
                </Select>

                <button
                    onClick={() => {
                        router.back();
                    }}
                    type="submit"
                    className={`bg-Green_primary cursor-pointer hover:opacity-80 transition-all text-white mt-11  w-[130px] border-2 p-2 h-[45px] rounded-[8px] cursor-pointer"`}
                >
                    Submit
                </button>
            </Form>
        </div>
    );
}
