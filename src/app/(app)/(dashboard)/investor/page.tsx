"use client";
import SearchInput from "@llh/components/search-input";
import InvestorTable from "@llh/components/investor/investor-table";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@packages/card";
import { Calendar22 } from "@packages/date-picker2";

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
      <section className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Investors</h1>
        <div className="flex items-center gap-x-3">
          <SearchInput
            className="w-60"
            placeholder=""
            onChange={() => {}}
            value=""
          />
          <Calendar22 showIcon={true} className="flex justify-between w-32" htmlFor="" placeholder="Date"/>
        </div>
      </section>

      <div className="w-full my-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {investorsStat.map((stat) => {
            return (
              <div key={stat.id} className="border border-gray-100 rounded-xl">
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
