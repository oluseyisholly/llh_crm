"use client";
import { useState, Fragment } from "react";

import { addPlot } from "@/server-action";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../packages/select";

type FormInput = {
  phase: string;
  district: string;
  landUse: string;
  density: string;
  preference: string;
  squaremeter: string;
};

type AddPlot = {
  phase: string[];
  district: string[];
  landUse: string[];
  density: string[];
  preference: string[];
  squareMetre: string[];
};

const selectionList: AddPlot = {
  phase: ["Phase 1"],
  district: ["Ikoyi Central"],
  landUse: ["Office"],
  density: ["High"],
  preference: ["Standard"],
  squareMetre: ["625sqm"],
};

export default function Selection() {
  const [formInput, setForm] = useState<FormInput | null>(null);

  const handleSelectValueChange = () => {};

  return (
    <form action={addPlot} id="add-new-plot">
      <div className="w-full flex justify-end mt-10 mb-5 pr-10">
        <button
          className=" bg-Green_primary h-[50px] px-5 text-white text-[16px] rounded-[8px]"
          form="add-new-plot"
          type="submit"
        >
          Add New Plots
        </button>
      </div>

      <div className="grid grid-cols-[repeat(6,1fr)] gap-4 px-10">
        <label htmlFor="">
          Phase
          <Select onValueChange={handleSelectValueChange}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Phase 1" />
            </SelectTrigger>
            <SelectContent>
              {selectionList.phase.map((phase, index) => (
                <Fragment key={index}>
                  <SelectItem value="light">{phase}</SelectItem>
                </Fragment>
              ))}
            </SelectContent>
          </Select>
        </label>
        {/* district */}
        <label htmlFor="">
          District
          <Select onValueChange={handleSelectValueChange}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Ikoyi Central" />
            </SelectTrigger>
            <SelectContent>
              {selectionList.district.map((phase, index) => (
                <Fragment key={index}>
                  <SelectItem value="light">{phase}</SelectItem>
                </Fragment>
              ))}
            </SelectContent>
          </Select>
        </label>
        {/* land use */}
        <label htmlFor="">
          Land use
          <Select onValueChange={handleSelectValueChange}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Office" />
            </SelectTrigger>
            <SelectContent>
              {selectionList.landUse.map((phase, index) => (
                <Fragment key={index}>
                  <SelectItem value="light">{phase}</SelectItem>
                </Fragment>
              ))}
            </SelectContent>
          </Select>
        </label>
        {/* density */}
        <label htmlFor="">
          Density
          <Select onValueChange={handleSelectValueChange}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Hight" />
            </SelectTrigger>
            <SelectContent>
              {selectionList.density.map((phase, index) => (
                <Fragment key={index}>
                  <SelectItem value="light">{phase}</SelectItem>
                </Fragment>
              ))}
            </SelectContent>
          </Select>
        </label>
        {/* preference */}
        <label htmlFor="">
          Preference
          <Select onValueChange={handleSelectValueChange}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Standard" />
            </SelectTrigger>
            <SelectContent>
              {selectionList.preference.map((phase, index) => (
                <Fragment key={index}>
                  <SelectItem value="light">{phase}</SelectItem>
                </Fragment>
              ))}
            </SelectContent>
          </Select>
        </label>
        {/* Squaremeter */}
        <label htmlFor="">
          Square meter
          <Select onValueChange={handleSelectValueChange}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="625sqm" />
            </SelectTrigger>
            <SelectContent>
              {selectionList.squareMetre.map((phase, index) => (
                <Fragment key={index}>
                  <SelectItem value="light">{phase}</SelectItem>
                </Fragment>
              ))}
            </SelectContent>
          </Select>
        </label>
      </div>
    </form>
  );
}
