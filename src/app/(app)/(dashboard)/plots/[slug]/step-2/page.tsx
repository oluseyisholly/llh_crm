import OfferStepThree from '@llh/components/general/_component/offer-steps/StepThree';
import OfferStepTwo from '@llh/components/general/_component/offer-steps/StepTwo';

export default function Page({ searchParams }: { searchParams: { [key: string]: string | undefined } }) {
    const approval = searchParams.approval;

    console.log({ approval });
    return approval && approval === '1' ? <OfferStepThree approval={approval} /> : <OfferStepTwo approval={approval} />;
}
