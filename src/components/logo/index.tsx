'use client';

import { cn } from '@llh/_shared/_utils/cn';
import Image from 'next/image';
import Link from 'next/link';

type LogoProps = {
    className?: string;
    width?: number | `${number}`;
    height?: number | `${number}`;
    link: string
};

export const Logo = ({ className, width = 24, height = 24, link = "/" }: LogoProps) => {
    return (
        <Link href={link || "/"} className={cn('flex items-center text-sm justify-between md:block', className)}>
            <Image
                src={'/images/ikoyi-svg.svg'}
                width={width}
                height={height}
                alt=" Logo"
                className={`border ${className}`}
            />
        </Link>
    );
};
