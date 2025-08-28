import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import PlotProperties from './_component/property-details/PlotProperties';
import SubDistrictProp from './_component/property-details/SubDistrictProp';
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
// const qualities: string[] = [
//     'Waterfront Living',
//     'Nature and clean living',
//     'Pedestrian and cycling paths',
//     'A future proof city'
// ];

type PlotData = {
    data: PlotNameSpace.ISubDistrict | PlotNameSpace.IPurchasedPlot | null;
    propertyType: string;
};

export default function PropertyDetails({ data, propertyType }: PlotData) {
    // const details: detailsType = {
    //     totalPlots: '20',
    //     status: 'AVAILABLE',
    //     plotSize: '625sqm',
    //     pricePerPlot: '1,187,500,000',
    //     soldPlot: '15',
    //     document: 'http://view-document.png',
    //     completion: 'June 11, 2027',
    //     reclaimation: 'July 11, 2028'
    // };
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
