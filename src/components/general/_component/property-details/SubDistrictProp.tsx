import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { Badge } from '@packages/badge';
import { Card, CardContent, CardDescription, CardTitle } from '@packages/card';
import { formatDate } from '@packages/utils/dateFormater';

export default function SubDistrictProp({ data }: { data: PlotNameSpace.ISubDistrict }) {
    return (
        <div>
            <Card className="rounded-t-none rounded-br-none mb-6 sm:mb-10">
                <CardContent className="grid gap-6 sm:gap-10 sm:grid-cols-[1fr_1fr] sm-grid-divider p-4 sm:p-6 md:p-7">
                    <section>
                        <CardTitle className="text-lg sm:text-xl md:text-[24px] font-semibold">{data?.district ?? 'Logos'}</CardTitle>
                        <CardDescription className="text-xs sm:text-sm md:text-[14px] leading-5 sm:leading-6 text-light-text">
                            {`${data?.landUse}, ${data?.density}, ${data?.landPreference}`}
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
                    <section className="mt-4 sm:mt-0">
                        <ul className="grid gap-6 sm:gap-10 sm:grid-cols-[1fr_1fr] pl-0 sm:pl-7">
                            <li>
                                <p className="text-xs sm:text-sm md:text-[14px] leading-5 sm:leading-6 text-light-text">Total sqm</p>
                                <p className="text-sm sm:text-base md:text-[16px] leading-5 sm:leading-6 font-semibold">{data?.totalSqm?.toLocaleString() ?? 'N/A'}</p>
                            </li>
                            <li>
                                <p className="text-xs sm:text-sm md:text-[14px] leading-5 sm:leading-6 text-light-text">Available sqm</p>
                                <p className="text-sm sm:text-base md:text-[16px] leading-5 sm:leading-6 font-semibold">
                                    {data?.availableSqm?.toLocaleString() ?? 'N/A'}
                                </p>
                            </li>
                            <li>
                                <p className="text-xs sm:text-sm md:text-[14px] leading-5 sm:leading-6 text-light-text">Price per sqm</p>
                                <p className="text-sm sm:text-base md:text-[16px] leading-5 sm:leading-6 font-semibold">
                                    {data?.pricePerSqm ? `N${data.pricePerSqm.toLocaleString()}` : 'N/A'}
                                </p>
                            </li>
                            <li>
                                <p className="text-xs sm:text-sm md:text-[14px] leading-5 sm:leading-6 text-light-text">Sold Plots</p>
                                <p className="text-sm sm:text-base md:text-[16px] leading-5 sm:leading-6 font-semibold">{data?.soldPlots ?? 'N/A'}</p>
                            </li>
                            <li>
                                <p className="text-xs sm:text-sm md:text-[14px] leading-5 sm:leading-6 text-light-text">Status</p>
                                <Badge className="w-[50px] h-[18px] sm:h-[20px] flex items-center justify-center bg-[#A9E6C9] text-[rgba(70,137,57,1)] rounded-full mt-1">
                                    <p className="text-[7px] sm:text-[8px]">{data?.status ?? 'N/A'}</p>
                                </Badge>
                            </li>
                            <li>
                                <p className="text-xs sm:text-sm md:text-[14px] leading-5 sm:leading-6 text-light-text">Reclaimation Start Date</p>
                                <p className="text-sm sm:text-base md:text-[16px] leading-5 sm:leading-6 font-semibold">
                                    {formatDate(data?.reclaimationStartDate as string) || 'N/A'}
                                </p>
                            </li>
                            {/* {data?.publicDocument.map((doc: string | File, index: number) => ( */}
                            <li>
                                <p className="text-xs sm:text-sm md:text-[14px] leading-5 sm:leading-6 text-light-text">Document</p>
                                <a href={data?.publicDocument as string} className="text-[#008080] font-bold text-sm sm:text-base break-all">
                                    View Document
                                </a>
                            </li>

                            <li>
                                <p className="text-xs sm:text-sm md:text-[14px] leading-5 sm:leading-6 text-light-text">Completion</p>
                                <p className="text-sm sm:text-base md:text-[16px] leading-5 sm:leading-6 font-semibold">
                                    {formatDate(data?.completionDate as string) || 'N/A'}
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
        </div>
    );
}
