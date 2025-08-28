import OfferStepThree from '@llh/components/general/_component/offer-steps/StepThree';

export default async function Page({ searchParams }: { searchParams: Promise<{ [key: string]: string | undefined }> }) {
    // Await the searchParams promise first
    const params = await searchParams;
    const approval = params.approval;

    console.log({ approval });
    return <OfferStepThree approval={approval} />;
}
// import React from 'react'

// const page = () => {
//   return (
//     <div>

//     </div>
//   )
// }

// export default page
