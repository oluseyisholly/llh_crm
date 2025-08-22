import Image from 'next/image';

export default function Filter() {
    return (
        <div className="flex text-center border-1 rounded-[8px] py-[6px] w-full px-4 gap-2 hover:bg-gray-100 transition-all cursor-pointer shadow-2xs">
            <Image src={'/images/filters-lines.svg'} alt="bar" width={15} height={15} />
            <p className="hidden sm:block text-[14px]">Filters</p>
        </div>
    );
}
