import OfferStepThree from '@llh/components/general/_component/offer-steps/StepThree';
import OfferStepTwo from '@llh/components/general/_component/offer-steps/StepTwo';
import DistrictStepTwo from '@llh/components/general/_component/district-steps/StepTwo';
import PlotStepTwo from '@llh/components/general/_component/plot-steps/Step2';

// export default async function Page({ searchParams }: { searchParams: Promise<{ [key: string]: string | undefined }> }) {
//     // Await the searchParams promise first
//     const params = await searchParams;
//     const approval = params.approval;

//     console.log({ approval });
//     return approval && approval === '1' ? <OfferStepThree approval={approval} /> : <OfferStepTwo approval={approval} />;
// }

type Params = Promise<{ slug: string }>;
type SearchParams = Promise<{ [key: string]: string | undefined }>;
export default async function Page({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
    const { slug } = await params;
    const { id, approval } = await searchParams;
    console.log({ slug, approval });

    console.log({ approval });

    return approval && approval === '1' ? (
        <OfferStepThree approval={approval} />
    ) : slug === 'create-district' || slug === 'update-district' ? (
        <DistrictStepTwo />
    ) : slug === 'add-plot' || slug === 'edit-plot' ? (
        <PlotStepTwo slug={slug} id={id} />
    ) : (
        <OfferStepTwo approval={undefined} />
    );
}
