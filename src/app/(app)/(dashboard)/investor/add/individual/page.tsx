"use client";
import { useFormStatus } from "react-dom";
import { Input } from "../../../../../../../packages";
import Form from "next/form";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../../../../packages/select";
import { GoArrowLeft } from "react-icons/go";
import Image from "next/image";

export default function Page() {
  const router = useRouter();
  const [isUpload, setUpload] = useState(false);

  return (
    <div className="">
      <section className="max-w-[1153px] mx-auto min-h-[85px]  px-4 [@media(min-width:680px)]:pl-[45px] sm:pl-[78px]">
        <div
          onClick={() => {
            router.push("/investor");
          }}
          className="  h-[85px] flex items-center gap-4 sm:text-[20px] font-inter font-medium"
        >
          <GoArrowLeft className="text-[20px] font-bold cursor-pointer" />
          <p className="font-semibold">Add Investor</p>
        </div>
        {/* UPLOAD IMAGE */}
        {isUpload === false && (
          <div
            onClick={() => setUpload(!isUpload)}
            className="flex items-center gap-3 mt-10 cursor-pointer"
          >
            <Image
              src={"/images/user.png"}
              alt="user-picture"
              width={72}
              height={72}
            />
            <p className="text-[rgba(0,128,128,1)] sm:text-[16px] font-semibold">
              Upload photo
            </p>
          </div>
        )}
        {/* TAP TO CHANGE PHOTO */}
        {isUpload === true && (
          <div
            onClick={() => setUpload(!isUpload)}
            className="flex items-center gap-3 mt-10 cursor-pointer "
          >
            <Image
              src={"/images/profile-picture.png"}
              alt="user-picture"
              width={72}
              height={72}
            />
            <p className="text-[rgba(0,128,128,1)] sm:text-[16px] font-semibold">
              Tap to change photo
            </p>
          </div>
        )}

        {/* FORM */}
        <Form
          id="add-investor"
          action=""
          className="mt-10 grid grid-cols-1 gap-5 *:w-[400px] *:h-[54px] *:cursor-pointer"
        >
          <Input placeholder="First Name" />
          <Input placeholder="Last Name" />
          <Input placeholder="Email Address" />

          {/*  */}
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

          {/*  */}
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
        <button
          form="add-investor"
          onClick={() => {
            router.back();
          }}
          className=" opacity-50 hover:scale-110  transition-all cursor-pointer w-40 bg-Green_primary text-[18px] h-[50px] mt-20 rounded-[8px] text-white"
        >
          Add Investor
        </button>
      </section>
    </div>
  );
}
