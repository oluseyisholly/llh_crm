import { Calendar22 } from "@packages/date-picker2";
import { Input } from "../../../packages/input";
import { IoSearchOutline } from "react-icons/io5";

export default function SearchandDate() {
  return (
    <div className="flex items-center justify-center gap-5">
      <div className="relative">
        <IoSearchOutline className="absolute top-[50%] left-3 translate-y-[-50%] text-[25px] opacity-50" />
        <Input
          placeholder="Search"
          className="w-[300px] h-[48] pl-11 placeholder:text-[16px]"
        />
      </div>
      <Calendar22 showIcon={true} className="flex justify-between w-32" htmlFor="" placeholder="Date"/>
    </div>
  );
}
