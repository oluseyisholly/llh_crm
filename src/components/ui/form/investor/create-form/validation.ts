import { z } from 'zod';

const email = z.string().email('Email must be a valid email address').min(1, 'Email is required');
const password = z.string().min(1, 'Password field is required').min(7, 'Password must be at least 7 characters long');
const firstName = z.string().min(1, 'First name field is required');
const lastName = z.string().min(1, 'Last name field is required');
const phoneNumber = z.string().min(1, 'Phone number field is required');
const city = z.string().min(1, 'City field is required');
const country = z.string().min(1, 'Country field is required');
const companyName = z.string().min(1, 'Country field is required');

export const createInvestorValues = {
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    city: '',
    country: '',
    password: '123456789',
    companyName: '',
};

export const createInvestorFormValidationSchema = z.object({
    email,
    password,
    firstName,
    lastName,
    phoneNumber,
    city,
    country,
    companyName,
});
