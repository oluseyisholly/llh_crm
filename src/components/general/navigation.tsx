"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type navlinktype = {
  name: string;
  path: string;
};

export default function Navigation({ navlinks, style }: { navlinks: navlinktype[], style?: string }) {
  const pathname = usePathname();
  return (
    <div className={style}>
      <ul className="flex gap-5">
        {navlinks.map((link) => {
          const isActive = pathname === link.path;
          return (
            <li
              className={`${
                isActive ? "border-b-2  border-Green_primary" : ""
              } text-[18px] px-5 pb-3`}
              key={link.name}
            >
              <Link href={link.path}>{link.name}</Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
