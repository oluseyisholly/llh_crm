"use client";

import Image from "next/image";
import { GoArrowLeft } from "react-icons/go";
import VerificationStatus from "@/components/general/verification-status";
import Navigation from "../../../../../components/general/navigation";
import { useRouter } from "next/navigation";
import Link from "next/link";

type property = {
  id: number;
  image: string;
  mainAddress: string;
  subAddress: string;
  plot: string;
  size: string;
  status: "Part-Paid";
  dueDate: string;
  startDate: string;
  outsatanding: string;
};

const properties: property[] = [
  {
    id: 1,
    image: "/images/property.png",
    mainAddress: "Ikoyi Central",
    subAddress: "Office, High, Standard",
    plot: "2 plots",
    size: "625sqm",
    status: "Part-Paid",
    dueDate: "03/12/25",
    startDate: "03/12/25",
    outsatanding: "₦1,900,00",
  },
  {
    id: 2,
    image: "/images/property.png",
    mainAddress: "Ikoyi Central",
    subAddress: "Office, High, Standard",
    plot: "2 plots",
    size: "625sqm",
    status: "Part-Paid",
    dueDate: "03/12/25",
    startDate: "03/12/25",
    outsatanding: "₦1,900,00",
  },
  {
    id: 3,
    image: "/images/property.png",
    mainAddress: "Ikoyi Central",
    subAddress: "Office, High, Standard",
    plot: "2 plots",
    size: "625sqm",
    status: "Part-Paid",
    dueDate: "03/12/25",
    startDate: "03/12/25",
    outsatanding: "₦1,900,00",
  },
  {
    id: 4,
    image: "/images/property.png",
    mainAddress: "Ikoyi Central",
    subAddress: "Office, High, Standard",
    plot: "2 plots",
    size: "625sqm",
    status: "Part-Paid",
    dueDate: "03/12/25",
    startDate: "03/12/25",
    outsatanding: "₦1,900,00",
  },
  {
    id: 5,
    image: "/images/property.png",
    mainAddress: "Ikoyi Central",
    subAddress: "Office, High, Standard",
    plot: "2 plots",
    size: "625sqm",
    status: "Part-Paid",
    dueDate: "03/12/25",
    startDate: "03/12/25",
    outsatanding: "₦1,900,00",
  },
  {
    id: 6,
    image: "/images/property.png",
    mainAddress: "Ikoyi Central",
    subAddress: "Office, High, Standard",
    plot: "2 plots",
    size: "625sqm",
    status: "Part-Paid",
    dueDate: "03/12/25",
    startDate: "03/12/25",
    outsatanding: "₦1,900,00",
  },
];

type navlinktype = {
  name: string;
  path: string;
};

const navlinks: navlinktype[] = [
  { name: "Properties", path: "/investor/properties" },
  { name: "Profile", path: "/investor/profile" },
  { name: "KYC", path: "/investor/kyc" },
  { name: "Transactions", path: "/investor/transactions" },
];

export default function Properties() {
  const router = useRouter();
  const status = "unverified";
  const profileName = "Olu Martins";

  return (
    <div className="px-10">
      <div
        onClick={() => {
          router.push("/investor");
        }}
        className="flex items-center gap-5 cursor-pointer"
      >
        <GoArrowLeft className="text-[20px] font-bold" />
        <p className="font-semibold text-lg">{profileName}</p>
        <VerificationStatus status={status} />
      </div>
      <Navigation navlinks={navlinks} style="mt-8" />

      {/* property list and each linking to its own dynamic route*/}
      <div className="grid gap-10 mt-5 sm:grid-cols-2">
        {properties.map((property) => (
          <Link href={`/investor/properties/${property.id}`} key={property.id}>
            <div className="flex border rounded-[5px] ">
              <Image src={property.image} width={200} height={194} alt="" />
              <div className="flex-1 px-2">
                <div className="p-2 flex flex-col h-full justify-between py-4">
                  {/* row1 propertyaddress*/}
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-[16px] font-semibold">
                        {property.mainAddress}
                      </div>
                      <div className="text-[10px]">{property.subAddress}</div>
                    </div>
                    <div>
                      <div className="text-[12px] font-semibold">
                        {property.plot}
                      </div>
                      <div className="text-[14px] font-semibold">
                        {property.size}
                      </div>
                    </div>
                  </div>
                  {/* row2 payment */}
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-[12px] text-light-text">Status</p>
                      <VerificationStatus status={property.status}/>
                    </div>
                    <div className="flex flex-col">
                      <p className="text-[12px] text-light-text">
                        Outstanding Payment
                      </p>
                      <p className="text-[12px] font-medium self-end">
                        {property.outsatanding}
                      </p>
                    </div>
                  </div>
                  {/* row3  */}
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-[12px] text-light-text">
                        Next Payment Due
                      </p>
                      <p className="text-[12px] font-medium">
                        {property.dueDate}
                      </p>
                    </div>
                    <div className="flex flex-col">
                      <p className="text-[12px] text-light-text">
                        Reclamation Starts
                      </p>
                      <p className="text-[12px] font-medium self-end">
                        {property.startDate}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
