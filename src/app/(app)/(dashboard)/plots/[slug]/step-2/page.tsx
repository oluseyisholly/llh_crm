import OfferStepThree from '@llh/components/general/_component/offer-steps/StepThree';
import OfferStepTwo from '@llh/components/general/_component/offer-steps/StepTwo';

export default async function Page({ searchParams }: { searchParams: Promise<{ [key: string]: string | undefined }> }) {
    // Await the searchParams promise first
    const params = await searchParams;
    const approval = params.approval;

    console.log({ approval });
    return approval && approval === '1' ? <OfferStepThree approval={approval} /> : <OfferStepTwo approval={approval} />;
}
// import React from 'react'

// const page = () => {
//   return (
//     <div>

//     </div>
//   )
// }

// export default page
