import DisplayPlot from '@llh/components/plot/displayPlot';
type Params = Promise<{ id: string }>;
export default async function SubDistrictPage({ params }: { params: Params }) {
    const id = (await params).id;
    return <DisplayPlot id={id} />;
}
