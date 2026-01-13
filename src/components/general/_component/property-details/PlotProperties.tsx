import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { Card, CardContent, CardDescription, CardTitle } from '@packages/card';
import { formatDate } from '@packages/utils/dateFormater';

export default function PlotProperties({ data }: { data: PlotNameSpace.IPurchasedPlot }) {
    return (
        <div>
            <Card className="rounded-t-none rounded-br-none mb-6 sm:mb-10">
                <CardContent className="grid gap-6 sm:gap-10 sm:grid-cols-[1fr_1fr] sm-grid-divider p-4 sm:p-6 md:p-7">
                    <section>
                        <CardTitle className="text-lg sm:text-xl md:text-[24px] font-semibold">{data?.offer?.district ?? 'Logos'}</CardTitle>
                        <CardDescription className="text-xs sm:text-sm md:text-[14px] leading-5 sm:leading-6 text-light-text">
                            {`${data?.offer?.landUse}, ${data?.offer?.density}, ${data?.offer?.landPreference}`}
                        </CardDescription>
                    </section>
                    {/*  */}
                    <section className="mt-4 sm:mt-0">
                        <ul className="grid gap-6 sm:gap-10 sm:grid-cols-[1fr_1fr] pl-0 sm:pl-7">
                            <li>
                                <p className="text-xs sm:text-sm md:text-[14px] leading-5 sm:leading-6 text-light-text">Total Plots</p>
                                <p className="text-sm sm:text-base md:text-[16px] leading-5 sm:leading-6 font-semibold">{data?.offer?.numberOfPlots ?? 'N/A'}</p>
                            </li>

                            <li>
                                <p className="text-xs sm:text-sm md:text-[14px] leading-5 sm:leading-6 text-light-text">Total Sqm</p>
                                <p className="text-sm sm:text-base md:text-[16px] leading-5 sm:leading-6 font-semibold">{data?.offer?.totalSizeSqm?.toLocaleString() ?? 'N/A'}</p>
                            </li>
                            <li>
                                <p className="text-xs sm:text-sm md:text-[14px] leading-5 sm:leading-6 text-light-text">Reclaimation Start Date</p>
                                <p className="text-sm sm:text-base md:text-[16px] leading-5 sm:leading-6 font-semibold">
                                    {formatDate(data?.offer?.reclaimationStartDate as string) || 'N/A'}
                                </p>
                            </li>

                            <li>
                                <p className="text-xs sm:text-sm md:text-[14px] leading-5 sm:leading-6 text-light-text">Completion</p>
                                <p className="text-sm sm:text-base md:text-[16px] leading-5 sm:leading-6 font-semibold">
                                    {formatDate(data?.offer?.completionDate as string) || 'N/A'}
                                </p>
                            </li>
                            <li>
                                <p className="text-xs sm:text-sm md:text-[14px] leading-5 sm:leading-6 text-light-text">Investor</p>
                                <p className="text-sm sm:text-base md:text-[16px] leading-5 sm:leading-6 font-semibold">
                                    {data?.investor?.firstName && data?.investor?.lastName 
                                        ? `${data.investor.firstName} ${data.investor.lastName}` 
                                        : 'N/A'}
                                </p>
                            </li>
                            <li>
                                <p className="text-xs sm:text-sm md:text-[14px] leading-5 sm:leading-6 text-light-text">Construction Start</p>
                                <p className="text-sm sm:text-base md:text-[16px] leading-5 sm:leading-6 font-semibold">
                                    {formatDate(data?.offer?.constructionStartDate as string) || 'N/A'}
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
