import OfferStepThree from '@llh/components/general/_component/offer-steps/StepThree';
import PlotStepThree from '@llh/components/general/_component/plot-steps/Step3';

// export default async function Page({ searchParams }: { searchParams: Promise<{ [key: string]: string | undefined }> }) {
//     // Await the searchParams promise first
//     const params = await searchParams;
//     const approval = params.approval;

//     console.log({ approval });
//     return <OfferStepThree approval={approval} />;
// }

type Params = Promise<{ slug: string }>;
type SearchParams = Promise<{ [key: string]: string | undefined }>;
export default async function Page({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
    const { slug } = await params;
    const { id, approval } = await searchParams;
    console.log({ slug, approval });

    console.log({ approval });

    

    return ((slug === 'add-plot') || (slug === 'edit-plot')) ? <PlotStepThree id={id} /> : <OfferStepThree approval={approval} />;
}
