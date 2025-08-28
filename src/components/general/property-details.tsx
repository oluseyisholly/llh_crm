import { Badge } from '@packages/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../../packages/card';

import { FaCheck } from 'react-icons/fa6';
import { ApiSingleResponse } from '@llh/_shared/namespace';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { formatDate } from '@packages/utils/dateFormater';
import SubDistrictProp from './_component/property-details/SubDistrictProp';
import PlotProperties from './_component/property-details/PlotProperties';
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
    data: PlotNameSpace.ISubDistrict | PlotNameSpace.IPurchasedPlot | null;
    propertyType: string;
};

export default function PropertyDetails({ data, propertyType }: PlotData) {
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
            {propertyType === 'SubDistrict' ? (
                <SubDistrictProp data={data as PlotNameSpace.ISubDistrict} />
            ) : (
                <PlotProperties data={data as PlotNameSpace.IPurchasedPlot} />
            )}
        </div>
    );
}
