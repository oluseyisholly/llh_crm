import { properties } from '@llh/_shared/_utils/data';
import SubDistrictView from '@llh/components/general/_component/views/SubDistrictView';
type Params = Promise<{ slug: string }>;
export default async function SubDistrictPage({ params }: { params: Params }) {
    const slug = (await params).slug;
    const formattedSlug = slug.split('-').join(' ');

    return <SubDistrictView properties={properties} slug={formattedSlug} />;
}
