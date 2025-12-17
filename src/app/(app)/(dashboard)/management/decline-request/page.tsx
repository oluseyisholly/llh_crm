'use client';
import Header from '@llh/components/general/_component/header';
import React from 'react';
import dynamicImport from 'next/dynamic';
import ContentBody from '../../body';

export const dynamic = 'force-dynamic';

const DeclineRequestForm = dynamicImport(() => import('@llh/components/management/requests/decline'), {
    ssr: false
});

const AddRequests = (): React.JSX.Element => {
    return (
        <div className="w-full ">
            <Header hasBack={true} title={'Decline Request'} />
            <ContentBody>
                <DeclineRequestForm />
            </ContentBody>
        </div>
    );
};

export default AddRequests;
