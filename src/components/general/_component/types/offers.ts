export type OfferStatus = 'requests' | 'approval' | 'sent' | 'accepted';

export type Offer = {
    id: string;
    investorName: string;
    districts: string;
    landUse?: string;
    density?: string;
    preference?: string;
    plots: number;
    squareMetre: number;
    daysToExpiration?: number;
    status: OfferStatus;
};

export type TableColumn = {
    key: string;
    label: string;
    width?: string;
};

export type ActionButton = {
    label: string;
    variant: 'primary' | 'secondary' | 'success' | 'warning';
    onClick: (offer: Offer) => void;
};
