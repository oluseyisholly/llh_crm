'use client';

import Header from '@llh/components/general/_component/header';
import React from 'react';
import ContentBody from '../../body';
import DeclineRequestForm from '@llh/components/management/requests/decline';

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
