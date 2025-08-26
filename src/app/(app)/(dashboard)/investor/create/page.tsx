'use client';

import CreateInvestorFormContainer from '@llh/components/investor/container';
import { Suspense } from 'react';

export default function Page() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <CreateInvestorFormContainer />
        </Suspense>
    );
}
