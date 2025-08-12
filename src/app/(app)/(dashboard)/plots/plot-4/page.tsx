"use client";

import BackButton from "@/components/general/backbutton";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function Page() {
  const router = useRouter()

  return (
    <div className="px-10">
      <BackButton isArrow={true} title="Add New Plots" isBadge={false} />
      <div className="my-9">
        <p className="text-[12px] font-semibold">3/ 4: Plot informations</p>
      </div>
      <input
        id="fileInput"
        hidden
        type="file"
        accept="pdf"
        multiple
        onChange={() => {}}
      />

      {/* Public document container */}
      <p>Public documents</p>
      <div className="flex gap-5 shrink-0 my-2 mb-5">
        {/* upload landed property */}
        <label htmlFor="fileInput">
          <div className="border-2 border-dashed border-Green_primary w-50 h-40 cursor-pointer flex flex-col justify-center items-center p-5 text-center rounded-[5px]">
            <Image
              src={"/images/upload.svg"}
              alt="upload document"
              width={30}
              height={30}
            />
            <span className="text-[12px] ">
             Upload all Land public document.
            </span>
            <span className="text-[8px]">Max file size 5MB</span>
          </div>
        </label>

        {/* landed property preview */}
      </div>

      {/* private document container */}
      <p className="">Private documents</p>
      <div className="flex gap-5 shrink-0 ">
        {/* upload landed property */}
        <label htmlFor="fileInput">
          <div className="border-2 border-dashed border-Green_primary w-50 h-40 cursor-pointer flex flex-col justify-center items-center p-5 text-center rounded-[5px]">
            <Image
              src={"/images/upload.svg"}
              alt="upload document"
              width={30}
              height={30}
            />
            <span className="text-[12px] ">
              Upload all Land Private document.
            </span>
            <span className="text-[8px]">Max file size 5MB</span>
          </div>
        </label>

        {/* landed property preview */}
      </div>
      <div>
        <button
          onClick={() => {router.push("/plot/plot-5")}}
          className="w-40 hover:opacity-80 cursor-pointer bg-Green_primary text-[18px] py-2 mt-20 rounded-[5px] text-white"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
