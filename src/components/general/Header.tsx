"use client";
import { Calendar22 } from "../../../packages/date-picker2";
import { Input } from "../../../packages/input";
import { useState } from "react";
import { IoSearchOutline } from "react-icons/io5";

function Header({ title, style }: { title: string; style?: string }) {
  return (
    <div className={style}>
      <div className="flex items-center justify-between">
        <p className="text-[24px] font-semibold">{title}</p>

        {/*  */}
        <div className="flex items-center justify-center gap-5">
          <div className="relative">
            <IoSearchOutline className="absolute top-[50%] left-3 translate-y-[-50%] text-[20px] opacity-50" />
            <Input
              placeholder="Search"
              className="w-[250px] h-[38] pl-9 placeholder:text-[16px] outline-0"
            />
          </div>
          <Calendar22 showIcon={true} className="w-32 flex justify-between" htmlFor="" placeholder="Date"/>
        </div>
      </div>
    </div>
  );
}

export default Header;
