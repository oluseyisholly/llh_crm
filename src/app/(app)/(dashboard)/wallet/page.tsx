"use client"

import { Calendar22 } from "../../../../../packages/date-picker2";
import { statProp } from "@llh/components/general/statCard";
import Transactions from "@llh/components/general/transactions";
import SearchInput from "@llh/components/search-input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../../../packages";

const walletStat: statProp[] = [
  { id: "1", title: "Total Wallet Balance", total: "₦200,000,000" },
];

export default function Page() {
  return (
    <div>
     <section className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Wallet</h1>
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 my-7">
        {walletStat.map((stat) => {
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
      <Transactions data={[] as any} />
    </div>
  );
}
