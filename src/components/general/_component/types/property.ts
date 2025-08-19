export type District = {
    id: string;
    name: string;
    totalPlots: number;
    totalSqm: number;
    image: string;
};

export type Property = {
    id: string;
    district?: string;
    landUse: string;
    density: string;
    preference: string;
    status: 'available' | 'paid-fully' | 'default';
    totalSqm: number;
    pricePerSqm: number;
    soldPlots: number;
    availableSqm: number;
    image: string;
    outstanding?: number;
    nextPaymentDue?: string;
    investor?: string;
};

export type Filters = {
    phase: string;
    district: string;
    landUse: string;
    density: string;
    preference: string;
};

export type statProp = {
    id: string;
    title: string;
    total: string | number | undefined;
};

export interface SubDistrictViewProps {
    // selectedDistrict: District;
    properties: Property[];
    itemsPerPage?: number;
    slug: string;
}
