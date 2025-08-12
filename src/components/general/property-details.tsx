import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../packages/card";

import { FaCheck } from "react-icons/fa6";
type detailsType = {
  totalPlots: string;
  starts: string;
  completion: string;
  construction: string;
};
const qualities: string[] = [
  "Waterfront Living",
  "Nature and clean living",
  "Pedestrian and cycling paths",
  "A future proof city",
];
const details: detailsType = {
  totalPlots: "20",
  starts: "Dec 3, 2025",
  completion: "June 11, 2027",
  construction: "July 11, 2028",
};

export default function PropertyDetails() {
  return (
    <div className="grid gap-10">
      {/* first card */}
        <Card className="rounded-t-none rounded-br-none p-5 pb-7">
          <CardContent className="grid gap-10 sm:grid-cols-[1fr_1fr]">
            <section>
              <CardTitle className="text-[24px] font-semibold">
                Ikoyi Central
              </CardTitle>
              <CardDescription className="text-[14px] leading-6 text-light-text">
                Office, High, Standard, 625sqm
              </CardDescription>
              <p className="text-[14px] leading-6 text-light-text">Qualities</p>
              <ul className="mt-3">
                {qualities.map((quality, index) => (
                  <li key={index} className="flex items-center gap-3 mt-2">
                    <FaCheck className="border  h-4 w-4 text-white bg-green-500 text-[8px] rounded-full" />
                    <p className="text-[14px] leading-6 font-semibold">
                      {quality}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
            {/*  */}
            <section>
              <ul className="w-full flex flex-col gap-3">
              <li>
                <p className="text-[14px] leading-6 text-light-text">
                  Total Plots
                </p>
                <p className="text-[16px] leading-6 font-semibold">
                  {details.totalPlots}
                </p>
              </li>
              <li>
                <p className="text-[14px] leading-6 text-light-text">
                  Reclamation Starts
                </p>
                <p className="text-[16px] leading-6 font-semibold">
                  {details.starts}
                </p>
              </li>
              <li>
                <p className="text-[14px] leading-6 text-light-text">
                  Completion
                </p>
                <p className="text-[16px] leading-6 font-semibold">
                  {details.completion}
                </p>
              </li>
              <li>
                <p className="text-[14px] leading-6 text-light-text">
                  Construction Permissible from
                </p>
                <p className="text-[16px] leading-6 font-semibold">
                  {details.construction}
                </p>
              </li>
            </ul>
            </section>
          </CardContent>
        </Card>

      {/* second-card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-[24px] leading-15">
            About Ikoyi Central
          </CardTitle>
          <CardDescription className="text-[16px]">
            Office, High, Standard, 625sqm
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-[16px] leading-6 text-light-text align-middle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
          </p>
        </CardContent>
        <CardFooter>
          <p className="text-[16px] font-semibold leading-6">Read more</p>
        </CardFooter>
      </Card>
    </div>
  );
}
