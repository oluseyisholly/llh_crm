"use client";
import SearchInput from "@/components/search-input";
// import { InvestorsDashboard } from "../home/components/investor-table";
import InvestorTable from "@/components/investor/investor-table";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../../../packages";
import { Calendar22 } from "../../../../../packages/date-picker2";

type statProp = {
  id: string
  title: string;
  total: string;
};

const investorsStat: statProp[] = [
  { id: "1", title: "Total Investors", total: "1,200" },
  { id: "2", title: "Total Investors", total: "1,200" },
  { id: "3", title: "Total Investors", total: "1,050" },
  { id: "4", title: "Total Investors", total: "500" },
];

const Page = () => {
  return (
    <div className="w-full">
      <section className="flex justify-between items-center">
        <h1 className="font-semibold text-2xl">Investors</h1>
        <div className="flex items-center gap-x-3">
          <SearchInput
            className="w-60"
            placeholder=""
            onChange={() => {}}
            value=""
          />
          <Calendar22 showIcon={true} className="w-32 flex justify-between" htmlFor="" placeholder="Date"/>
        </div>
      </section>

      <div className="my-10 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {investorsStat.map((stat) => {
            return (
              <div key={stat.id} className="rounded-xl border border-gray-100">
                <Card className="">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm">{stat.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.total}</div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
      <InvestorTable />
      {/* <InvestorsDashboard /> */}
    </div>
  );
};

export default Page;
