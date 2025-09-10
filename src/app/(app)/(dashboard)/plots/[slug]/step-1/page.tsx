import OfferStepOne from '@llh/components/general/_component/offer-steps/StepOne';
import OfferStepTwo from '@llh/components/general/_component/offer-steps/StepTwo';
import DistrictStepOne from '@llh/components/general/_component/district-steps/StepOne';
import PlotStepOne from '@llh/components/general/_component/plot-steps/Step1';

type Params = Promise<{ slug: string }>;
type SearchParams = Promise<{ [key: string]: string | undefined }>;
export default async function Page({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
    const { slug } = await params;
    const { id, approval } = await searchParams;
    // console.log({ slug, approval, id });

    console.log({ slug, id });
    // const slug = param.slug;
    // const id = param.id;
    // const approval = param.approval;

    return approval && approval === '1' ? (
        <OfferStepTwo approval={approval} />
    ) : slug === 'create-district' || slug === 'edit-district' ? (
        <DistrictStepOne slug={slug} />
    ) : slug === 'add-plot' || slug === 'edit-plot' ? (
        <PlotStepOne slug={slug} id={id} />
    ) : (
        <OfferStepOne />
    );
}
