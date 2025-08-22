import { Badge } from '@packages/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../../packages/card';

import { FaCheck } from 'react-icons/fa6';
import { useAppSelector } from '@llh/redux/store';
import { useGetPlotByQueryQuery, useLazyGetPlotByQueryQuery } from '@llh/services/plot';
import { skipToken } from '@reduxjs/toolkit/query';
import { ApiArrayResponse, ApiSingleResponse } from '@llh/_shared/namespace';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { formatDate } from '@packages/utils/dateFormater';
type detailsType = {
    totalPlots: string;
    plotSize: string;
    completion: string;
    pricePerPlot: string;
    soldPlot: string;
    status: string;
    reclaimation: string;
    document: string;
};
const qualities: string[] = [
    'Waterfront Living',
    'Nature and clean living',
    'Pedestrian and cycling paths',
    'A future proof city'
];

type PlotData = {
    data: ApiSingleResponse<PlotNameSpace.Plot> | null;
};

export default function PropertyDetails({ data }: PlotData) {
    // const lastQueryParams = useAppSelector((state) => state.plot.lastQueryParams);
    // Auto-fetch when params exist
    // const { data, isLoading, isError } = useGetPlotByQueryQuery(lastQueryParams ? lastQueryParams : skipToken);
    const details: detailsType = {
        totalPlots: '20',
        status: 'AVAILABLE',
        plotSize: '625sqm',
        pricePerPlot: '1,187,500,000',
        soldPlot: '15',
        document: 'http://view-document.png',
        completion: 'June 11, 2027',
        reclaimation: 'July 11, 2028'
    };
    return (
        <div className="">
            {/* first card */}
            <Card className="rounded-t-none rounded-br-none mb-10 ">
                <CardContent className="grid gap-10 sm:grid-cols-[1fr_1fr] sm-grid-divider p-7">
                    <section>
                        <CardTitle className="text-[24px] font-semibold">{data?.data?.district ?? 'Logos'}</CardTitle>
                        <CardDescription className="text-[14px] leading-6 text-light-text">
                            {`${data?.data?.landUse}, ${data?.data?.density}, ${data?.data?.landPreference}, ${data?.data?.sizeSqm}sqm`}
                        </CardDescription>
                        <p className="text-[14px] leading-6 text-light-text !mt-8 font-bold">Qualities</p>
                        <ul className="mt-3">
                            {qualities.map((quality, index) => (
                                <li key={index} className="flex items-center gap-3 mt-2">
                                    <FaCheck className="border  h-4 w-4 text-white bg-green-500 text-[8px] rounded-full" />
                                    <p className="text-[14px] leading-6">{quality}</p>
                                </li>
                            ))}
                        </ul>
                    </section>
                    {/*  */}
                    <section className="">
                        <ul className="grid gap-10 sm:grid-cols-[1fr_1fr] pl-7">
                            <li>
                                <p className="text-[14px] leading-6 text-light-text">Size of sqm</p>
                                <p className="text-[16px] leading-6 font-semibold">{data?.data?.sizeSqm}</p>
                            </li>
                            <li>
                                <p className="text-[14px] leading-6 text-light-text">Available Plots</p>
                                <p className="text-[16px] leading-6 font-semibold">{data?.data?.numberOfPlots}</p>
                            </li>
                            <li>
                                <p className="text-[14px] leading-6 text-light-text">Price per Plot</p>
                                <p className="text-[16px] leading-6 font-semibold">N{data?.data?.pricePerPlot}</p>
                            </li>
                            <li>
                                <p className="text-[14px] leading-6 text-light-text">Sold Plots</p>
                                <p className="text-[16px] leading-6 font-semibold">{details.soldPlot}</p>
                            </li>
                            <li>
                                <p className="text-[14px] leading-6 text-light-text">Status</p>
                                <Badge className="w-[50px] h-[20px] flex items-center justify-center bg-[#A9E6C9] text-[rgba(70,137,57,1)] rounded-full">
                                    <p className="text-[8px]">{data?.data?.status}</p>
                                </Badge>
                            </li>
                            <li>
                                <p className="text-[14px] leading-6 text-light-text">Reclaimation Start Date</p>
                                <p className="text-[16px] leading-6 font-semibold">
                                    {formatDate(data?.data?.reclaimationStartDate as string)}
                                </p>
                            </li>
                            {data?.data?.publicDocuments.map((doc: string | File, index: number) => (
                                <li key={index}>
                                    <p className="text-[14px] leading-6 text-light-text">Document {index + 1}</p>
                                    <a href={doc as string} className="text-[#008080] font-bold">
                                        View Document
                                    </a>
                                </li>
                            ))}
                            <li>
                                <p className="text-[14px] leading-6 text-light-text">Completion</p>
                                <p className="text-[16px] leading-6 font-semibold">
                                    {formatDate(data?.data?.completionDate as string)}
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
                    <CardTitle className="text-[24px] leading-15">{`About ${data?.data?.district}`}</CardTitle>
                    <CardDescription className="text-[16px]">
                        {' '}
                        {`${data?.data?.landUse}, ${data?.data?.density}, ${data?.data?.landPreference}, ${data?.data?.sizeSqm}sqm`}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-[16px] leading-6 text-light-text align-middle">{data?.data?.description}</p>
                </CardContent>
                <CardFooter>
                    <p className="text-[16px] font-semibold leading-6">Read more</p>
                </CardFooter>
            </Card>
        </div>
    );
}
