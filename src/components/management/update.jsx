"use client";

import { useAppSelector } from "@llh/redux/store";
import ManagementForm from "./form";

const UpdateEmployee = ({}) => {
  const data = useAppSelector((state) => state.admin);

  return <ManagementForm _data={{ ...data }} />;
};

export default UpdateEmployee;
