'use client';

import { useAppSelector } from '@llh/redux/store';
import Form from './form';

const EditRole = ({}) => {
    const data = useAppSelector((state) => state.role);

    return <Form _data={data} />;
};

export default EditRole;
