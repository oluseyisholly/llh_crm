import OfferStepThree from '@llh/components/general/_component/offer-steps/StepThree';

export default function Page({ searchParams }: { searchParams: { [key: string]: string | undefined } }) {
    const approval = searchParams.approval;

    console.log({ approval });
    return <OfferStepThree approval={approval} />;
}
