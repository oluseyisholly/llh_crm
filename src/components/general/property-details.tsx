import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import PlotProperties from './_component/property-details/PlotProperties';
import SubDistrictProp from './_component/property-details/SubDistrictProp';

type PlotData = {
    data: PlotNameSpace.ISubDistrict | PlotNameSpace.IPurchasedPlot | null;
    propertyType: string;
};

export default function PropertyDetails({ data, propertyType }: PlotData) {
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
