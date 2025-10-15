import { instance, next } from './base';

export const createAgent = async (values: any) => {
    // Get the Agent role ID first
    const rolesResponse = await instance().get('/roles').catch(next);
    const rolesData = rolesResponse?.data?.data;
    
    // Handle both array and object with edges
    let roles: any[] = [];
    if (Array.isArray(rolesData)) {
        roles = rolesData;
    } else if (rolesData?.edges && Array.isArray(rolesData.edges)) {
        roles = rolesData.edges;
    }
    
    const agentRole = roles.find((role: any) => role.name?.toLowerCase() === 'agent');
    
    if (!agentRole) {
        throw new Error('Agent role not found');
    }

    const payload = {
        firstName: values.firstName || values.companyName || 'Agent',
        lastName: values.lastName || 'User',
        email: values.email,
        phoneNumber: values.phoneNumber,
        password: values.password,
        roleId: agentRole.id,
        gender: 'not-specified',
        countryCode: values.countryCode || '',
        meta: {
            companyName: values.companyName,
            address: values.address,
            tin: values.tin,
            lasreraCertificateNumber: values.lasreraCertificateNumber || undefined
        }
    };

    console.log('Creating agent with payload:', payload);
    const { data } = await instance().post('/admins', payload).catch((err) => {
        const message = err?.response?.data?.message || 'Unable to create account';
        throw new Error(message);
    });
    console.log('Agent created successfully:', data);
    return data?.data;
};

export const verifyAgent = async (values: { otp: string; email: string }) => {
    console.log('Verifying agent with:', values);
    const { data } = await instance().patch('/admins/verify', values).catch(next);
    console.log('Verify response:', data);
    if (data?.meta?.token) {
        console.log('Setting token:', data.meta.token);
        localStorage.setItem('llh-tk', data.meta.token);
    } else {
        console.warn('No token in response:', data);
    }
    return data?.data;
};

export const resendAgentVerification = async (values: { email: string }) => {
    const { data } = await instance().post('/admins/resend-verification', values).catch(next);
    if (data?.meta?.token) {
        localStorage.setItem('llh-tk', data.meta.token);
    }
    return data?.data;
};

