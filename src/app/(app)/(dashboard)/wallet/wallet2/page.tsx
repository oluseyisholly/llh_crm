import BackButton from "@llh/components/general/backbutton";
import { Label } from "../../../../../../packages/label";

export default function Page() {
  return (
    <div>
      <BackButton isArrow={true} title="#CRM478488484" isBadge={true} />

      <div className="grid grid-cols-2 mt-6">
        <div className="mb-8">
          <Label className="text-black/50">Transaction ID</Label>
          <p className="text-[20px] ">{"#CRM478488484"}</p>
        </div>

        <div className="mb-8">
          <Label className="text-black/50">Investor Name</Label>
          <p className="text-[20px] ">{"Olu Martins"}</p>
        </div>

        <div className="mb-8">
          <Label className="text-black/50">Amount</Label>
          <p className="text-[20px] ">{"₦1,000,000,000"}</p>
        </div>

        <div className="mb-8">
          <Label className="text-black/50">Plots</Label>
          <p className="text-[20px] ">{"10"}</p>
        </div>

        <div className="mb-8">
          <Label className="text-black/50">Payment method</Label>
          <p className="text-[20px] ">{"Pay with card, Visa *8494"}</p>
        </div>

        <div className="mb-8">
          <Label className="text-black/50">Districts</Label>
          <p className="text-[20px] ">{"Ikoyi Central"}</p>
        </div>

        <div className="mb-8">
          <Label className="text-black/50">Payment Left</Label>
          <p className="text-[20px] ">{"₦9,000,000,000"}</p>
        </div>

        <div className="mb-8">
          <Label className="text-black/50">Land Use</Label>
          <p className="text-[20px] ">{"Commercial Use"}</p>
        </div>

        <div className="mb-8">
          <Label className="text-black/50">Status</Label>
          <p className="text-[20px] ">{"Dec 3, 2022"}</p>
        </div>

        <div className="mb-8">
          <Label className="text-black/50">Preference</Label>
          <p className="text-[20px] ">{"Urban"}</p>
        </div>

        <div className="mb-8">
          <Label className="text-black/50">Payment status</Label>
          <p className="text-[20px] ">{}</p>
        </div>

        <div className="mb-8">
          <Label className="text-black/50">Density</Label>
          <p className="text-[20px] ">{"High Density Property"}</p>
        </div>

        <div className="mb-8">
          <Label className="text-black/50">Date</Label>
          <p className="text-[20px] ">{"Dec 3, 2022"}</p>
        </div>

        <div className="mb-8">
          <Label className="text-black/50">Square metre</Label>
          <p className="text-[20px] ">{"625sqm"}</p>
        </div>
      </div>
    </div>
  );
}
