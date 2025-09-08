import { useState } from 'react';

export default function useFormData<T>({ initialState }) {
    const [formData, setFormData] = useState<T>(initialState);

    const handleChange = (e: any) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return {
        handleChange,
        formData,
        setFormData
    };
}
