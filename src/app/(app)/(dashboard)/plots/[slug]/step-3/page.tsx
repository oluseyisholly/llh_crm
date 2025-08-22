import OfferStepThree from '@llh/components/general/_component/offer-steps/StepThree';

export default async function Page({ searchParams }: { searchParams: { [key: string]: string | undefined } }) {
    const approval = (await searchParams).approval;
    console.log({ approval });
    return <OfferStepThree approval={approval} />;
}
