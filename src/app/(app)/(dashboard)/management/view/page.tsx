import Header from '@llh/components/general/_component/header';
import React from 'react';
import ContentBody from '../../body';
import ViewEmployeeDetails from '@llh/components/management/view';

const View = (): React.JSX.Element => {
    return (
        <div className="w-full ">
            <Header
                hasBack={true}
                title={'Employee Details'}
                pageUrl={'/management/edit-employee'}
                buttonName={'Edit Profile'}
            />
            <ContentBody>
                <ViewEmployeeDetails />
            </ContentBody>
        </div>
    );
};

export default View;
