'use client';
import Header from '@llh/components/general/_component/header';
import React from 'react';
import ContentBody from '../../body';
import ViewRequestDetails from '@llh/components/management/requests/view';

const View = (): React.JSX.Element => {
    return (
        <div className="w-full ">
            <Header
                hasBack={true}
                title={'Request Details'}
            />
            <ContentBody>
                <ViewRequestDetails />
            </ContentBody>
        </div>
    );
};

export default View;
