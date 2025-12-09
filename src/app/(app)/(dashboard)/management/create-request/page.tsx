'use client';
import Header from '@llh/components/general/_component/header';
import React from 'react';
import ContentBody from '../../body';
import AddRequestForm from '@llh/components/management/requests/create';

const AddRequests = (): React.JSX.Element => {
    return (
        <div className="w-full ">
            <Header hasBack={true} title={'Create Request'} />
            <ContentBody>
                <AddRequestForm />
            </ContentBody>
        </div>
    );
};

export default AddRequests;
     