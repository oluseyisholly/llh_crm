import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@packages/card';
import { formatDate } from '@packages/utils/dateFormater';
import { Badge } from 'lucide-react';
import { FaCheck } from 'react-icons/fa6';

export default function PlotProperties({ data }: { data: PlotNameSpace.IPurchasedPlot }) {
    return (
        <div>
            <Card className="rounded-t-none rounded-br-none mb-10 ">
                <CardContent className="grid gap-10 sm:grid-cols-[1fr_1fr] sm-grid-divider p-7">
                    <section>
                        <CardTitle className="text-[24px] font-semibold">{data?.offer?.district ?? 'Logos'}</CardTitle>
                        <CardDescription className="text-[14px] leading-6 text-light-text">
                            {`${data?.offer?.landUse}, ${data?.offer?.density}, ${data?.offer?.landPreference}`}
                        </CardDescription>
                        {/* <p className="text-[14px] leading-6 text-light-text !mt-8 font-bold">Qualities</p> */}
                        {/* <ul className="mt-3">
                            {qualities.map((quality, index) => (
                                <li key={index} className="flex items-center gap-3 mt-2">
                                    <FaCheck className="border  h-4 w-4 text-white bg-green-500 text-[8px] rounded-full" />
                                    <p className="text-[14px] leading-6">{quality}</p>
                                </li>
                            ))}
                        </ul> */}
                    </section>
                    {/*  */}
                    <section className="">
                        <ul className="grid gap-10 sm:grid-cols-[1fr_1fr] pl-7">
                            <li>
                                <p className="text-[14px] leading-6 text-light-text">Total Plots</p>
                                <p className="text-[16px] leading-6 font-semibold">{data?.offer?.numberOfPlots}</p>
                            </li>
                            {/* <li>
                                <p className="text-[14px] leading-6 text-light-text">Available Plots</p>
                                <p className="text-[16px] leading-6 font-semibold">{data?.numberOfPlots}</p>
                            </li>
                            <li>
                                <p className="text-[14px] leading-6 text-light-text">Price per Plot</p>
                                <p className="text-[16px] leading-6 font-semibold">N{data?.pricePerPlot}</p>
                            </li> */}
                            <li>
                                <p className="text-[14px] leading-6 text-light-text">Sold Plots</p>
                                <p className="text-[16px] leading-6 font-semibold">{data?.offer?.totalSizeSqm}</p>
                            </li>
                            <li>
                                <p className="text-[14px] leading-6 text-light-text">Reclaimation Start Date</p>
                                <p className="text-[16px] leading-6 font-semibold">
                                    {formatDate(data?.offer?.reclaimationStartDate as string)}
                                </p>
                            </li>
                            {/* <li>
                                <p className="text-[14px] leading-6 text-light-text">Status</p>
                                <Badge className="w-[50px] h-[20px] flex items-center justify-center bg-[#A9E6C9] text-[rgba(70,137,57,1)] rounded-full">
                                    <p className="text-[8px]">{data?.offer?.status}</p>
                                </Badge>
                            </li> */}
                            {/* {data?.publicDocument.map((doc: string | File, index: number) => ( */}
                            {/* <li>
                                    <p className="text-[14px] leading-6 text-light-text">Document</p>
                                    <a href={data?.offer?.publicDocument as string} className="text-[#008080] font-bold">
                                        View Document
                                    </a>
                                </li> */}

                            <li>
                                <p className="text-[14px] leading-6 text-light-text">Completion</p>
                                <p className="text-[16px] leading-6 font-semibold">
                                    {formatDate(data?.offer?.completionDate as string)}
                                </p>
                            </li>
                            <li>
                                <p className="text-[14px] leading-6 text-light-text">Investor</p>
                                <p className="text-[16px] leading-6 font-semibold">
                                    {`${data?.investor?.firstName} ${data?.investor?.lastName}`}
                                </p>
                            </li>
                            <li>
                                <p className="text-[14px] leading-6 text-light-text">Completion</p>
                                <p className="text-[16px] leading-6 font-semibold">
                                    {formatDate(data?.offer?.constructionStartDate as string)}
                                </p>
                            </li>
                        </ul>
                    </section>

                    {/* Vertical line - only shows on sm+ screens */}
                    <div
                        className="absolute hidden sm:block inset-y-0 left-1/2 w-px bg-gray-200 -translate-x-1/2"
                        style={{ marginLeft: `calc(1.25rem / 2)` }}
                    ></div>
                </CardContent>
            </Card>

            {/* second-card */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-[24px] leading-15">{`About ${data?.offer?.district}`}</CardTitle>
                    <CardDescription className="text-[16px]">
                        {' '}
                        {`${data?.offer?.landUse}, ${data?.offer?.density}, ${data?.offer?.landPreference}`}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-[16px] leading-6 text-light-text align-middle">{data?.offer?.description}</p>
                </CardContent>
                <CardFooter>
                    <p className="text-[16px] font-semibold leading-6">Read more</p>
                </CardFooter>
            </Card>
        </div>
    );
}
