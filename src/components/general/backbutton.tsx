'use client';
import { Badge } from '../../../packages/badge';
import { useRouter } from 'next/navigation';
import { GoArrowLeft } from 'react-icons/go';

export default function BackButton({
    isArrow,
    title,
    subTitle,
    isBadge
}: {
    isArrow: boolean;
    title?: string;
    subTitle?: string;
    isBadge: boolean;
}) {
    const router = useRouter();
    return (
        <div onClick={() => router.back()} className="flex items-center gap-5 cursor-pointer">
            {isArrow && <GoArrowLeft className="text-[20px] font-bold" />}
            {title && (
                <div className="py-5">
                    <p className="text-[20px] font-medium leading-7">{title}</p>
                    {subTitle && <p className="text-[14px] text-light-text">{subTitle}</p>}
                </div>
            )}

            {isBadge && (
                <Badge className="bg-Green_primary/20 rounded-full text-Green_primary w-[69px] h-[24px]">
                    <div className="h-2 w-2 rounded-full bg-Green_primary"></div>
                    <p>Verified</p>
                </Badge>
            )}
        </div>
    );
}
