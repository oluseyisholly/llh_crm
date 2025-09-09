"use client";
import SearchInput from "@llh/components/search-input";
import { DatePicker } from "@packages/date-picker";
import React from "react";

const Dashboard = () => {
  return (
    <div className="w-full  px-[5px]  lg:px-[70px] ">
      <section className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Investors</h1>
        <div className="flex items-center gap-x-3">
          <SearchInput
            className="w-60"
            placeholder=""
            onChange={() => {}}
            value=""
          />
          <DatePicker setDate={() => {}} placeholder="Date" />
        </div>
      </section>
      <span>Dashboard Page</span>
    </div>
  );
};

export default Dashboard;
