"use client";

import Details from "../property-details";
import Payment from "../payment";
import Transactions from "../transactions";
import Navigation2 from "../navigation2";
import { Navigation2Type } from "../navigation2";
import { useState } from "react";

type viewing = "details" | "payment" | "transactions";
type link = {
  name: string;
  view: viewing;
};

const navbar: Navigation2Type[] = [
  { name: "Property Details", page: "details" },
  { name: "Payment", page: "payment" },
  { name: "Transactions", page: "transactions" },
];

export default function PropertyInfo() {
  const [isViewing, setViewing] = useState(navbar[0].page);

  return (
    <div className=" border-2 border-red-700">
      <Navigation2
        isViewing={isViewing}
        handler={setViewing}
        navbar={navbar}
        className="flex"
      />
      {isViewing === "details" && <Details />}
      {isViewing === "payment" && <Payment />}
      {isViewing === "transactions" && <Transactions />}
    </div>
  );
}
