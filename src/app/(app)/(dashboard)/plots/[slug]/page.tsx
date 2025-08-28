'use client';

import SubDistrictView from '@llh/components/general/_component/views/SubDistrictView';
import { useAppSelector } from '@llh/redux/store';
import { useGetAllSubDistrictsQuery } from '@llh/services/plot';
import { is } from 'date-fns/locale';
import { useParams } from 'next/navigation';

export default function SubDistrictPage() {
    const params = useParams();

    // slug from path: /sub-district/[slug]
    const slug = params.slug as string;
    const formattedSlug = slug.split('-').join(' ');

    const { districtId } = useAppSelector((state) => state.plot);
    console.log({ districtId });
    const { data, isLoading, isError } = useGetAllSubDistrictsQuery({
        districtId: districtId || 'bd28a76e-699a-4a87-98fd-cdfad4a86650'
    });
    console.log({ data, isLoading, isError });

    return isLoading ? <p>Loading...</p> : <SubDistrictView properties={data?.data?.edges} slug={formattedSlug} />;
}
