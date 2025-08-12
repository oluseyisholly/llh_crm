/** @format */

import { Logo } from "@llh/components/logo";
import React from "react";
import { Input } from "../../../../packages/input";
import { Button } from "../../../../packages/button";

const LoginComponent = () => {
  return (
    <section className="flex items-center justify-center h-screen m">
      <div className="flex justify-between flex-col h-full items-center px-4 py-10 max-w-xl">
        <Logo height={120} width={100} />
        <div className="flex md:w-[500px] mx-auto flex-col flex-1 justify-center gap-6 w-full items-center h-full">
          <h1 className="font-semibold text-4xl ">Login</h1>
          <p className="text-center md:w-[400px] text-[#5B5B5B] mx-auto">
            Login into the admin account to manage land inventory, transactions,
            investors, and many more.
          </p>
          <section className="w-full flex flex-col gap-4">
            <Input placeholder="Email address" className="h-12" />
            <Input placeholder="Password" className="h-12" />
            <Button className="h-12 ">Login</Button>
          </section>
        </div>
      </div>
    </section>
  );
};

export default LoginComponent;
