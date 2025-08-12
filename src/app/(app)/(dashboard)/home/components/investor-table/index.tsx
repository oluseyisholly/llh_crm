/** @format */

import { Filter, Plus, Badge } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../../../../../packages/card";

import {
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  Table,
} from "../../../../../../../packages/table";
import { Button } from "../../../../../../../packages/button";
import SearchInput from "@/components/search-input";

interface Investor {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateAdded: string;
  agent: string;
  status: "Paid-Fully" | "Paid-Part" | "Default";
}

const investors: Investor[] = [
  {
    id: "1",
    name: "Olu Martins",
    email: "olumartins@gmail.com",
    phone: "+2348088049907",
    dateAdded: "Jan 11, 2050",
    agent: "Joseph Ajayi",
    status: "Paid-Fully",
  },
  {
    id: "2",
    name: "Olu Martins",
    email: "olumartins@gmail.com",
    phone: "+2348088049907",
    dateAdded: "Jan 11, 2050",
    agent: "Joseph Ajayi",
    status: "Paid-Part",
  },
  {
    id: "3",
    name: "Olu Martins",
    email: "olumartins@gmail.com",
    phone: "+2348088049907",
    dateAdded: "Jan 11, 2050",
    agent: "Joseph Ajayi",
    status: "Paid-Fully",
  },
  {
    id: "4",
    name: "Olu Martins",
    email: "olumartins@gmail.com",
    phone: "+2348088049907",
    dateAdded: "Jan 11, 2050",
    agent: "Joseph Ajayi",
    status: "Default",
  },
  {
    id: "5",
    name: "Olu Martins",
    email: "olumartins@gmail.com",
    phone: "+2348088049907",
    dateAdded: "Jan 11, 2050",
    agent: "Joseph Ajayi",
    status: "Paid-Fully",
  },
  {
    id: "6",
    name: "Olu Martins",
    email: "olumartins@gmail.com",
    phone: "+2348088049907",
    dateAdded: "Jan 11, 2050",
    agent: "Joseph Ajayi",
    status: "Default",
  },
  {
    id: "7",
    name: "Olu Martins",
    email: "olumartins@gmail.com",
    phone: "+2348088049907",
    dateAdded: "Jan 11, 2050",
    agent: "Joseph Ajayi",
    status: "Paid-Fully",
  },
];

export function InvestorsDashboard() {
  return (
    <div className="flex mt-10 flex-col gap-6 ">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-gray-100">
          <Card className="">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm">Total Investors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,200</div>
            </CardContent>
          </Card>
        </div>
        <div className="rounded-xl border border-gray-100">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm">Default Investors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,200</div>
            </CardContent>
          </Card>
        </div>
        <div className="rounded-xl border border-gray-100">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm">Active Investors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,050</div>
            </CardContent>
          </Card>
        </div>
        <div className="rounded-xl border border-gray-100">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm">Inactive Investors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">500</div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Investors Table Card */}
      <div className="rounded-xl border border-gray-100">
        <Card className="flex-1  rounded-xl ">
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Investors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row items-center w-full justify-between gap-4 mb-4">
              <div className=" w-60  ">
                <SearchInput
                  className="w-60"
                  placeholder="Search transactions"
                  onChange={() => {}}
                  value=""
                />
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <Button
                  variant="outline"
                  className="flex items-center gap-2 w-full border-gray-200 text-black sm:w-auto"
                >
                  <Filter className="h-4 w-4" /> Filters
                </Button>
                <Button className="flex items-center gap-2 bg-[#008080] hover:bg-[#006666] text-white w-full sm:w-auto">
                  Add Investor
                </Button>
              </div>
            </div>

            <div className="overflow-x-auto ">
              <Table className="">
                <TableHeader className="">
                  <TableRow className="">
                    <TableHead className="min-w-[150px] text-base font-medium">
                      Investor Name
                    </TableHead>
                    <TableHead className="min-w-[200px] text-base font-medium">
                      Email Address
                    </TableHead>
                    <TableHead className="min-w-[150px] text-base font-medium">
                      Phone Number
                    </TableHead>
                    <TableHead className="min-w-[120px] text-base font-medium">
                      Date Added
                    </TableHead>
                    <TableHead className="min-w-[120px] text-base font-medium">
                      Agent
                    </TableHead>
                    <TableHead className="min-w-[100px] text-base font-medium">
                      Status
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="">
                  {investors.map((investor) => (
                    <TableRow key={investor.id}>
                      <TableCell className="font-medium text-[#212934]">
                        {investor.name}
                      </TableCell>
                      <TableCell className="text-[#212934] font-medium">
                        {investor.email}
                      </TableCell>
                      <TableCell className="text-[#212934] font-medium">
                        {investor.phone}
                      </TableCell>
                      <TableCell className="text-[#212934] font-medium">
                        {investor.dateAdded}
                      </TableCell>
                      <TableCell className="font-medium text-[#212934]">
                        {investor.agent}
                      </TableCell>
                      <TableCell>
                        <div
                          className={`px-2 py-1 rounded-full text-xs flex items-center gap-1 w-fit
                          ${
                            investor.status === "Paid-Fully" &&
                            "bg-green-100 text-green-700"
                          }
                          ${
                            investor.status === "Paid-Part" &&
                            "bg-blue-100 text-blue-700"
                          }
                          ${
                            investor.status === "Default" &&
                            "bg-orange-100 text-orange-700"
                          }
                        `}
                        >
                          <div
                            className={`w-1.5 h-1.5 rounded-full
                            ${
                              investor.status === "Paid-Fully" && "bg-green-500"
                            }
                            ${investor.status === "Paid-Part" && "bg-blue-500"}
                            ${investor.status === "Default" && "bg-orange-500"}
                          `}
                          />
                          {investor.status}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
