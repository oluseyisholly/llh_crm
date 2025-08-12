import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../packages/table";

import { Badge } from "../../../packages/badge";
import { IoSearchOutline } from "react-icons/io5";
import { Input } from "../../../packages/input";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../packages/card";
import SearchInput from "../search-input";
import Filter from "../general/fliter";

type Transactions = {
  id: string;
  transactionId: string;
  name: string;
  district: string;
  amount: string;
  plots: string;
  date: string;
  status: "Pending" | "Received" | "Failed";
};

const transactions: Transactions[] = [
  {
    id: "1",
    transactionId: "#CRM478488484",
    name: "Olu Martins",
    district: "Lagoon Views",
    amount: "₦200,000,000",
    plots: "14",
    date: "Jan 11, 2050",
    status: "Received",
  },
  {
    id: "2",
    transactionId: "#CRM478488484",
    name: "Olu Martins",
    district: "Marina Creek",
    amount: "₦200,000,000",
    plots: "14",
    date: "Jan 11, 2050",
    status: "Received",
  },
  {
    id: "3",
    transactionId: "#CRM478488484",
    name: "Olu Martins",
    district: "Crystal Core",
    amount: "₦200,000,000",
    plots: "14",
    date: "Jan 11, 2050",
    status: "Received",
  },
  {
    id: "4",
    transactionId: "#CRM478488484",
    name: "Olu Martins",
    district: "Towns Greens",
    amount: "₦200,000,000",
    plots: "14",
    date: "Jan 11, 2050",
    status: "Pending",
  },
  {
    id: "5",
    transactionId: "#CRM478488484",
    name: "Olu Martins",
    district: "Ikoyi Central",
    amount: "₦200,000,000",
    plots: "14",
    date: "Jan 11, 2050",
    status: "Received",
  },
  {
    id: "6",
    transactionId: "#CRM478488484",
    name: "Olu Martins",
    district: "Community Hub",
    amount: "₦200,000,000",
    plots: "14",
    date: "Jan 11, 2050",
    status: "Pending",
  },
  {
    id: "7",
    transactionId: "#CRM478488484",
    name: "Olu Martins",
    district: "Lagoon Views",
    amount: "₦200,000,000",
    plots: "14",
    date: "Jan 11, 2050",
    status: "Failed",
  },
];

export default function Transactions() {
  return (
    <div>
      <Card>
        <CardHeader className="grid gap-5">
          <CardTitle className="text-[24px] font-semibold">
            Transactions
          </CardTitle>
          <CardDescription className="flex justify-between items-center">
            <SearchInput
              placeholder="Search Transactions"
              value=""
              onChange={() => {}}
              containerClass="w-[200px]"
            />
            <Filter/>
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* table */}
          <Table>
            <TableCaption></TableCaption>
            <TableHeader>
              <TableRow className="bg-[rgba(248,255,255,1)] *:text-[14px] *:leading-7">
                <TableHead className="">Transaction ID</TableHead>
                <TableHead>Investor Name</TableHead>
                <TableHead>Districts</TableHead>
                <TableHead className="">Amount</TableHead>
                <TableHead className="">Plots</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((tran) => (
                <TableRow key={tran.id} className="*:text-[14px] *:py-3">
                  <TableCell>{tran.transactionId}</TableCell>
                  <TableCell> {tran.name}</TableCell>
                  <TableCell className="">{tran.district}</TableCell>
                  <TableCell className="font-medium">{tran.amount}</TableCell>
                  <TableCell>{tran.plots}</TableCell>
                  <TableCell>{tran.date} </TableCell>
                  <TableCell className="font-medium">
                    {/* received */}
                    {tran.status === "Received" && (
                      <Badge className="w-[80px] h-[25px] flex items-center justify-center bg-[rgba(228,243,225,1)] text-[rgba(70,137,57,1)] rounded-full">
                        <div className="w-2 h-2 rounded-full bg-[rgba(70,137,57,1)]"></div>
                        <p>{tran.status}</p>
                      </Badge>
                    )}
                    {/* pending */}
                    {tran.status === "Pending" && (
                      <Badge className="w-[80px] h-[25px] flex items-center justify-center bg-[rgba(255,240,219,1)] text-[rgba(153,90,6,1)] rounded-full">
                        <div className="w-2 h-2 rounded-full bg-[rgba(153,90,6,1)]"></div>
                        <p>{tran.status}</p>
                      </Badge>
                    )}

                    {/* failed */}
                    {tran.status === "Failed" && (
                      <Badge className="w-[80px] h-[25px] flex items-center justify-center bg-[rgba(255,225,230,1)] text-[rgba(214,47,75,1)] rounded-full">
                        <div className="w-2 h-2 rounded-full bg-[rgba(214,47,75,1)]"></div>
                        <p>{tran.status}</p>
                      </Badge>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* pagination */}
      <div className="flex justify-between items-center border h-[50px] w-full">
        <p>showing 1 of 1 result</p>
        <div></div>
      </div>
    </div>
  );
}
