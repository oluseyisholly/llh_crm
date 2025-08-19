export type InvestorStatusType =
  | "Paid-Part"
  | "Paid Fully"
  | "Default"
  | "Null";

export default function InvestorStatus({
  paymentStatus,
}: {
  paymentStatus: InvestorStatusType;
}) {
  if (paymentStatus === "Paid Fully") {
    return (
      <div className="flex rounded-[50px] gap-1 px-2  py-[2px] justify-between items-center bg-[rgba(204,230,230,1)]">
        <div className="w-[5px] h-[5px] rounded-full bg-[rgba(0,102,102,1)]"></div>
        <div className="text-[rgba(0,102,102,1)] text-[10px] leading-[20px]">
          {paymentStatus}
        </div>
      </div>
    );
  }
  if (paymentStatus === "Paid-Part") {
    return (
      <div className="flex rounded-[50px] gap-1 px-2  py-[2px] justify-between items-center bg-[rgba(201,216,255,1)]">
        <div className="w-[5px] h-[5px] rounded-full bg-[rgba(73,95,153,1)]"></div>
        <div className="text-[rgba(73,95,153,1)] text-[10px] leading-[20px]">
          {paymentStatus}
        </div>
      </div>
    );
  }
  if (paymentStatus === "Null") {
    return (
      <div className="flex rounded-[50px] gap-1 px-2  py-[2px] w-[50px]   items-center bg-[rgba(225,231,236,1)]">
        <div className="w-[5px] h-[5px] rounded-full bg-[rgba(82,89,100,1)]"></div>
        <div className="text-[rgba(82,89,100,1)] text-[10px] leading-[20px]">
          {paymentStatus}
        </div>
      </div>
    );
  }

  if (paymentStatus === "Default") {
    return (
      <div className="flex rounded-[50px] gap-1 px-2  py-[2px] w-[62px]  items-center bg-[rgba(255,240,220,1)]">
        <div className="w-[5px] h-[5px] rounded-full bg-[rgba(153,108,47,1)]"></div>
        <div className="text-[rgba(153,108,47,1)] text-[10px] leading-[20px]">
          {paymentStatus}
        </div>
      </div>
    );
  }

  return (
    <div className="flex rounded-[50px] gap-1 px-2  py-[2px]  items-center bg-[rgba(225,231,236,1)]">
      <div className="w-[5px] h-[5px] rounded-full bg-[rgba(82,89,100,1)]"></div>
      <div className="text-[rgba(82,89,100,1)] text-[10px] leading-[20px]">
        {paymentStatus}
      </div>
    </div>
  );
}
