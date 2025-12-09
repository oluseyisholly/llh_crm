import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@packages/card';
import { formatDate } from '@packages/utils/dateFormater';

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
                    </section>
                    {/*  */}
                    <section className="">
                        <ul className="grid gap-10 sm:grid-cols-[1fr_1fr] pl-7">
                            <li>
                                <p className="text-[14px] leading-6 text-light-text">Total Plots</p>
                                <p className="text-[16px] leading-6 font-semibold">{data?.offer?.numberOfPlots}</p>
                            </li>

                            <li>
                                <p className="text-[14px] leading-6 text-light-text">Total Sqm</p>
                                <p className="text-[16px] leading-6 font-semibold">{data?.offer?.totalSizeSqm}</p>
                            </li>
                            <li>
                                <p className="text-[14px] leading-6 text-light-text">Reclaimation Start Date</p>
                                <p className="text-[16px] leading-6 font-semibold">
                                    {formatDate(data?.offer?.reclaimationStartDate as string)}
                                </p>
                            </li>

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
                    {/* <p className="text-[16px] font-semibold leading-6">Read more</p> */}
                </CardFooter>
            </Card>
        </div>
    );
}
