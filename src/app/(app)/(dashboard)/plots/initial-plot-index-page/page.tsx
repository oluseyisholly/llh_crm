'use client';
import SearchInput from '@llh/components/search-input';
import { Calendar22 } from '../../../../../../packages/date-picker2';
import Image from 'next/image';
import DisplayPlot from '@llh/components/plot/displayPlot';
import Form from 'next/form';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@packages/select';

import { Card, CardContent, CardHeader, CardTitle } from '@packages/card';
import { Label } from '@packages/label';
import { useEffect, useMemo, useState } from 'react';
import Dropdown from '@llh/components/general/_component/dropdown';
import { useRouter } from 'next/navigation';
import { useFindAllPlotsQuery, useLazyGetPlotByQueryQuery } from '@llh/services/plot';
import { IconLoader2 } from '@tabler/icons-react';
import { clearLastQueryResponse, setLastQueryResponse } from '@llh/redux/slices/plot';
import { useAppDispatch, useAppSelector } from '@llh/redux/store';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';

type statProp = {
    id: string;
    title: string;
    total: string | number | undefined;
};

type PlotQueryParams = {
    phase: string;
    district: string;
    landUse: string;
    density: string;
    landPreference: string;
    sizeSqm: number;
};

export type PropertyOption = {
    phase: string[];
    district: string[];
    landUse: string[];
    density: string[];
    // preference: string[];
    sizeSqm: number[];
    landPreference: string[];
    lanSize?: string[];
};

export const propertyOptions: PropertyOption = {
    phase: ['Phase 1', 'Phase 2', 'Phase 3'],
    district: ['Community Hub', 'Lagoon Views', 'Ikoyi Central', 'Towns Greens', 'Crystal Core', 'Marina Creek'],
    landUse: ['Office', 'Restaurant'],
    density: ['High', 'Low', 'Medium'],
    landPreference: ['Standard', 'Exclusive'],
    sizeSqm: [620, 300, 200, 900]
};

export default function Page() {
    // Fetch plots data
    const {
        data: plotsData,
        isLoading,
        isError
    } = useFindAllPlotsQuery({
        status: 'available'
        // limit: 10,
        // page: 1
    });

    const [trigger, { data, isLoading: isPlotLoading, isError: isPlotError, isFetching: isPlotFetching }] =
        useLazyGetPlotByQueryQuery();
    useEffect(() => {
        if (data) {
            setPlot(true);
        }
    }, [plotsData]);

    const currentPlotData = useAppSelector((state) => state.plot.lastResponse?.data) as PlotNameSpace.Plot;

    const dispatch = useAppDispatch();

    const [filters, setFilters] = useState<PlotQueryParams>({
        phase: '',
        district: '',
        landUse: '',
        density: '',
        landPreference: '',
        sizeSqm: 0
    });

    useEffect(() => {
        const ready =
            filters.phase &&
            filters.district &&
            filters.landUse &&
            filters.density &&
            filters.landPreference &&
            filters.sizeSqm > 0;

        const plotData = {
            phase: currentPlotData?.phase || '',
            district: currentPlotData?.district || '',
            landUse: currentPlotData?.landUse || '',
            density: currentPlotData?.density || '',
            landPreference: currentPlotData?.landPreference || '',
            sizeSqm: currentPlotData?.sizeSqm as number
        };

        const hasAllValues = Object.values(plotData).every((value) => !!value);
        console.log({ hasAllValues, ready });

        if (!hasAllValues && !ready) return;
        console.log({ filters }, 'completed');

        (async () => {
            const queryPayload = ready ? filters : plotData;
            if (hasAllValues && !ready) {
                setFilters(plotData);
            }

            const result = await trigger(queryPayload);

            if (result.data) {
                dispatch(setLastQueryResponse(result.data as any));
            } else if (result.error) {
                dispatch(clearLastQueryResponse());
            }
        })();
    }, [filters, trigger, dispatch]);

    // Prepare stats
    const plotStat: statProp[] = [
        { id: '1', title: 'Available Plots', total: isError ? 'N/A' : (plotsData?.data.totalCount as number) || 0 },
        { id: '2', title: 'Sold Part', total: isError ? 'N/A' : 0 },
        { id: '3', title: 'Sold Full', total: isError ? 'N/A' : 0 }
    ];

    // const [formValue, setFormValue] = useState(defaultValue);
    // show the plot property if plot is added otherWise none
    const [isPlot, setPlot] = useState(false);
    const router = useRouter();

    const handleCreatePlot = () => {
        console.log('.......');
        router.push('/plots/add/step-1');
    };

    return (
        <div className="bg-Green_primary-100/10">
            <section className="flex flex-wrap justify-between items-center ">
                <h1 className="font-semibold text-2xl ">Plots</h1>
                <div className="flex flex-wrap-reverse gap-3.5 justify-end items-center gap-x-3 w-full max-w-[400px]">
                    <SearchInput className="" placeholder="" onChange={() => {}} value="" />
                    <Calendar22 showIcon={true} className="" htmlFor="" placeholder="Date" />
                </div>
            </section>
            <section className="grid mt-6  grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {plotStat.map((stat) => {
                    return (
                        <div key={stat.id} className="rounded-xl border-gray-100">
                            <Card className="rounded-xl  dark:border-white/5 bg-card text-card-foreground border-1 border-[#EDEFF3] transition-all duration-300 ease-in-out transform-gpu hover:scale-95">
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-sm">{stat.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">
                                        {isLoading ? (
                                            <IconLoader2 className="mr-2 h-10 w-10 animate-spin" />
                                        ) : (
                                            stat.total
                                        )}
                                    </div>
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
                        // form="add-new-plot"
                        onClick={handleCreatePlot}
                    >
                        Add New Plots
                    </button>
                </div>

                <Form id="add-new-plot" action="/plot/plot-2">
                    <div className="grid gap-5 grid-cols-2 sm:flex sm:gap-1 sm:justify-start  sm:gap-x-4 gap-y-2 sm:flex-wrap">
                        <Dropdown
                            propertyKey="phase"
                            options={propertyOptions.phase}
                            filters={filters}
                            onFiltersChange={setFilters}
                            currentPlotData={currentPlotData?.phase || ''}
                        />
                        <Dropdown
                            propertyKey="district"
                            options={propertyOptions.district}
                            filters={filters}
                            onFiltersChange={setFilters}
                            currentPlotData={currentPlotData?.district || ''}
                        />
                        <Dropdown
                            propertyKey="landUse"
                            options={propertyOptions.landUse}
                            filters={filters}
                            onFiltersChange={setFilters}
                            currentPlotData={currentPlotData?.landUse || ''}
                        />
                        <Dropdown
                            propertyKey="density"
                            options={propertyOptions.density}
                            filters={filters}
                            onFiltersChange={setFilters}
                            currentPlotData={currentPlotData?.density || ''}
                        />
                        <Dropdown
                            propertyKey="landPreference"
                            options={propertyOptions.landPreference}
                            filters={filters}
                            onFiltersChange={setFilters}
                            currentPlotData={currentPlotData?.landPreference || ''}
                        />
                        <Dropdown
                            propertyKey="sizeSqm"
                            options={propertyOptions.sizeSqm} // numbers are fine; component stringifies
                            filters={filters}
                            onFiltersChange={setFilters}
                            currentPlotData={
                                currentPlotData?.sizeSqm ? String(Math.floor(Number(currentPlotData.sizeSqm))) : ''
                            }
                        />
                    </div>
                </Form>
            </section>
            <section className={`${isPlotFetching || isPlotLoading ? 'flex justify-center' : ''} border `}>
                {/* no post */}
                {isPlotFetching || isPlotLoading ? (
                    <IconLoader2 className="mr-2 h-10 w-10 animate-spin" />
                ) : !isPlotError &&
                  filters.density &&
                  filters.district &&
                  filters.landUse &&
                  filters.sizeSqm &&
                  filters.landPreference &&
                  filters.phase ? (
                    <DisplayPlot src={'/images/property-big.png'} />
                ) : (
                    <div className="w-full flex flex-col justify-center items-center mx-auto my-[100px]">
                        <Image src={'/images/group-33.png'} alt="" width={100} height={100} />
                        <p className="font-semibold text-[24px]">No Plots Yet</p>
                        <p className="text-[16px] text-[rgba(41,45,50,1)] leading-9">
                            Click the button below to start adding plots.
                        </p>
                        <button
                            className=" bg-Green_primary h-[40px] px-5 mt-1 text-white text-[16px] rounded-[8px] cursor-pointer hover:opacity-80"
                            onClick={handleCreatePlot}
                        >
                            Add New Plots
                        </button>
                    </div>
                )}
            </section>
        </div>
    );
}
