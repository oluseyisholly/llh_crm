export type Verification =
  | "verified"
  | "unverified"
  | "Pending"
  | 'pending'
  | "Received"
  | "Failed"
  | "Part-Paid";

export default function VerificationStatus({
  status,
}: {
  status: Verification;
}) {
  if (status === "verified") {
    return (
      <div className="flex rounded-full px-3 gap-2 justify-center w-fit  items-center bg-[rgba(204,230,230,1)]">
        <div className="w-2 h-2 rounded-full bg-[rgba(0,102,102,1)]"></div>
        <div className="text-[rgba(0,102,102,1)] text-[12px]">{status}</div>
      </div>
    );
  }

  if (status === "unverified") {
    return (
      <div className="flex w-fit  rounded-full px-3 gap-2 justify-center items-center bg-[rgba(255,241,229,1))]">
        <div className="w-2 h-2 rounded-full bg-[rgba(153,70,0,1)]"></div>
        <div className="text-[rgba(153,70,0,1)] text-[12px]">{status}</div>
      </div>
    );
  }

  if (status === "Part-Paid") {
    return (
      <div className="flex w-fit  rounded-full px-2 py-1 gap-2 justify-center items-center bg-[rgba(73,95,153,1)]">
        <div className="text-white text-[10px]">{status}</div>
      </div>
    );
  }
  return (
    <div className="flex rounded-full px-3 gap-2 justify-center w-fit  items-center bg-[rgba(204,230,230,1)]">
      <div className="w-2 h-2 rounded-full bg-blue-500]"></div>
      <div className="text-[rgba(0,102,102,1)] text-[12px]">{status}</div>
    </div>
  );
}
