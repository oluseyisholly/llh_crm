"use client";
import SearchInput from "@/components/search-input";
import { Calendar22 } from "../../../../../packages/date-picker2";
import Image from "next/image";
import DisplayPlot from "@/components/plot/displayPlot";
import Form from "next/form";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../../packages/select";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../../../packages";
import { Label } from "../../../../../packages/label";
import { useState } from "react";

type statProp = {
  id: string;
  title: string;
  total: string;
};

type PropertyOption = {
  district: [
    "Community Hub",
    "Lagoon Views",
    "Ikoyi Central",
    "Towns Greens",
    "Crystal Core",
    "Marina Creek"
  ];
  phase: ["Phase 1", "Phase 2", "Phase 3"];
  landuse: ["Office", "Restaurant"];
  density: ["High", "Low", "Medium"];
  preference: ["Standard"];
  squaremeter: ["625sqm"];
};

export const propertyOptions: PropertyOption = {
  district: [
    "Community Hub",
    "Lagoon Views",
    "Ikoyi Central",
    "Towns Greens",
    "Crystal Core",
    "Marina Creek",
  ],
  phase: ["Phase 1", "Phase 2", "Phase 3"],
  landuse: ["Office", "Restaurant"],
  density: ["High", "Low", "Medium"],
  preference: ["Standard"],
  squaremeter: ["625sqm"],
};

const plotStat: statProp[] = [
  { id: "1", title: "Available Plots", total: "1200" },
  { id: "2", title: "Sold Part", total: "2560" },
  { id: "3", title: "Sold Full", total: "500" },
];

export default function Page() {
  const defaultValue = {
    district: "",
    phase: "",
    landuse: "",
    density: "",
    preference: "",
    sqauremeter: "",
  };
  const [formValue, setFormValue] = useState(defaultValue);
  // show the plot property if plot is added otherWise none
  const [isPlot, setPlot] = useState(true);

  return (
    <div className="bg-Green_primary-100/10">
      <section className="flex justify-between items-center">
        <h1 className="font-semibold text-2xl">Investors</h1>
        <div className="flex items-center gap-x-3">
          <SearchInput
            className="w-60"
            placeholder=""
            onChange={() => {}}
            value=""
          />
          <Calendar22 showIcon={true} className="w-32 flex justify-between" htmlFor="" placeholder="Date" />
        </div>
      </section>

      <section className="grid mt-6  grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {plotStat.map((stat) => {
          return (
            <div key={stat.id} className="rounded-xl border-gray-100">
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
      </section>

      {/* Select property info section */}

      <section>
        {/* button  */}
        <div className="w-full flex justify-end my-8">
          <button
            className=" bg-Green_primary h-[40px] px-5 text-white text-[16px] rounded-[8px] hover:opacity-80 cursor-pointer"
            form="add-new-plot"
            type="submit"
          >
            Add New Plots
          </button>
        </div>

        <Form id="add-new-plot" action="/plot/plot-2">
          <div hidden>
            <input
              type="text"
              name="phase"
              value={formValue.phase}
              onChange={() => {}}
            />
            <input
              type="text"
              name="district"
              value={formValue.district}
              onChange={() => {}}
            />
            <input
              type="text"
              name="land-use"
              value={formValue.landuse}
              onChange={() => {}}
            />
            <input
              type="text"
              name="density"
              value={formValue.density}
              onChange={() => {}}
            />
            <input
              type="text"
              name="preference"
              value={formValue.preference}
              onChange={() => {}}
            />
            <input
              type="text"
              name="square-meter"
              value={formValue.sqauremeter}
              onChange={() => {}}
            />
          </div>

          <div className="grid gap-5 grid-cols-2 sm:flex sm:gap-1 sm:justify-center  sm:gap-x-4 gap-y-2 sm:flex-wrap">
            {/* PHASE */}
            <div className="grid gap-2">
              {" "}
              <Label className="text-[rgba(65,70,81,1)]">Phase</Label>
              <Select
                onValueChange={(value) => {
                  setFormValue({ ...formValue, phase: value });
                }}
              >
                <SelectTrigger className="w-[153px]">
                  <SelectValue placeholder="Phase 1" />
                </SelectTrigger>
                <SelectContent className="">
                  {propertyOptions.phase.map((data, index) => (
                    <SelectItem key={index} value={data}>
                      {data}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/*  DISTRICT*/}
            <div className="grid gap-2">
              <Label className="text-[rgba(65,70,81,1)]">District</Label>

              <Select
                onValueChange={(value) =>
                  setFormValue({ ...formValue, district: value })
                }
              >
                <SelectTrigger className="w-[153px]">
                  <SelectValue placeholder="District" />
                </SelectTrigger>
                <SelectContent>
                  {propertyOptions.landuse.map((data, index) => (
                    <SelectItem key={index} value={data}>
                      {data}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* LAND USE */}
            <div className="grid gap-2">
              <Label className="text-[rgba(65,70,81,1)]">Land Use</Label>{" "}
              <Select
                onValueChange={(value) =>
                  setFormValue({ ...formValue, landuse: value })
                }
              >
                <SelectTrigger className="w-[153px]">
                  <SelectValue placeholder="Landuse" />
                </SelectTrigger>
                <SelectContent>
                  {propertyOptions.district.map((data, index) => (
                    <SelectItem key={index} value={data}>
                      {data}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* DENSITY */}
            <div className="grid gap-2">
              <Label className="text-[rgba(65,70,81,1)]">Density</Label>
              <Select
                onValueChange={(value) =>
                  setFormValue({ ...formValue, density: value })
                }
              >
                <SelectTrigger className="w-[153px]">
                  <SelectValue placeholder="Density" />
                </SelectTrigger>
                <SelectContent>
                  {propertyOptions.density.map((data, index) => (
                    <SelectItem key={index} value={data}>
                      {data}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* PREFERENCE */}
            <div className="grid gap-2">
              <Label className="text-[rgba(65,70,81,1)]">Preference</Label>{" "}
              <Select
                onValueChange={(value) =>
                  setFormValue({ ...formValue, preference: value })
                }
              >
                <SelectTrigger className="w-[153px]">
                  <SelectValue placeholder="Preference" />
                </SelectTrigger>
                <SelectContent>
                  {propertyOptions.preference.map((data, index) => (
                    <SelectItem key={index} value={data}>
                      {data}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* SQAURE-METER */}
            <div className="grid gap-2">
              <Label className="text-[rgba(65,70,81,1)]">Square meter</Label>{" "}
              <Select
                onValueChange={(value) =>
                  setFormValue({ ...formValue, sqauremeter: value })
                }
              >
                <SelectTrigger className="w-[153px]">
                  <SelectValue placeholder="Square meter" />
                </SelectTrigger>
                <SelectContent>
                  {propertyOptions.squaremeter.map((data, index) => (
                    <SelectItem key={index} value={data}>
                      {data}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </Form>
      </section>

      {/* no post */}
      {!isPlot && (
        <div className="w-full flex flex-col justify-center items-center mx-auto my-[100px]">
          <Image src={"/images/group-33.png"} alt="" width={100} height={100} />
          <p className="font-semibold text-[24px]">No Plots Yet</p>
          <p className="text-[16px] text-[rgba(41,45,50,1)] leading-9">
            Click the button below to start adding plots.
          </p>
          <button
            className=" bg-Green_primary h-[40px] px-5 mt-1 text-white text-[16px] rounded-[8px] cursor-pointer hover:opacity-80"
            form="add-new-plot"
            type="submit"
          >
            Add New Plots
          </button>
        </div>
      )}

      {isPlot && <DisplayPlot src={"/images/property-big.png"} />}
    </div>
  );
}
