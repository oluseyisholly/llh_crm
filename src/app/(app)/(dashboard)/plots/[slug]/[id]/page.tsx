import DisplayPlot from '@llh/components/plot/displayPlot';
import PlotProperty from '@llh/components/plot/PlotPropertyDetails';
type Params = Promise<{ slug: string; id: string }>;
export default async function SubDistrictPage({ params }: { params: Params }) {
    const { slug, id } = await params;
    // console.log({ slug, id });
    return slug === 'Property' ? <PlotProperty id={id} /> : <DisplayPlot id={id} />;
}
