"use client";
import Navigation from "../../../../../components/general/navigation";
import Transactions from "@/components/general/transactions";
import { GoArrowLeft } from "react-icons/go";
import VerificationStatus from "@/components/general/verification-status";
import { useSearchParams, useRouter } from "next/navigation";
import { Verification } from "@/components/general/verification-status";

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

export default function Page() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const profileName = searchParams.get("profilename") || "Olu Martins";
  const status = searchParams.get("status") || "verified";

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
        <VerificationStatus status={status as Verification} />
      </div>
      <Navigation navlinks={navlinks} style="mt-8" />
      <Transactions />
    </div>
  );
}
