type Trigger<H> = H extends (...a: any) => readonly [infer T, any] ? T : never;
type Result<H> = H extends (...a: any) => readonly [any, infer R] ? R : never;

export type Dict<T = any> = Record<string, T>;

export type NavLink = {
    id: string;
    title: string;
    href: string;
    icon: React.ReactNode;
    moduleKey: string;
};

type CountryOption = { label: string; value: string };
type StateOption = { label: string; value: string };
type CityOption = { label: string; value: string };

export type StatProp = {
    id: string;
    title: string;
    total: string;
};

export type PropertyOption = {
    district: string[];
    phase: string[];
    landuse: string[];
    density: string[];
    preference: string[];
    squaremeter: string[];
};

interface DefaultAttributes {
    id?: string;
    deletedAt?: string;
    createdAt?: string;
    updatedAt?: string;
}

interface Phase {
    id: string;
    title: string;
    isEditing?: boolean; // only local UI state
}

interface IInvestor extends DefaultAttributes {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    password: string;
    isActive: boolean;
    city: string;
    country: string;
    agent: string;
    status: string;
    lastInteractionDate: Date;
    verified: boolean;
    meta: Record<string, any>;
}

interface INotification extends DefaultAttributes {
    message: string;
    investor: string;
    read: boolean;
    action: string; // offer sent, offer approved
    actionId: string; // transactionId, offerId, etc
    actionTye: 'offer' | 'transaction';
    admin: string; /// admin id
}

interface IPurchasedPlot extends DefaultAttributes {
    offerId: string;
    status: string; // paid-fully, paid-half
    landSerialNo: string;
    pricePerSqm: number;
    dateSold: string;
    discountAdded: number;
    totalPurchasePrice: number;
    investorId: string;
    offer?: Partial<IOffer>;
    investor?: Partial<IInvestor>;
    image: string;
}

interface IBlog extends DefaultAttributes {
    title: string;
    content: string;
    author?: string;
    adminId?: string;
    status: 'draft' | 'published' | string;
}

interface IPayment extends DefaultAttributes {
    firstName: string;
    lastName: string;
    landSerialNo: string;
    plotId: string
    investorId: string
    subDistrictId: string
    amountToPay: number
    amountPaid: number
    amountLeft: number
    offerNumber: number
    transactions: string[]
    totalPurchasePrice: number
    paymentTerms: {
        percentage: string
        term: string
        isPaid?: boolean
        dueDate: Date;
    }[]
    meta: Record<string, any>
}
interface APIResponse {
    edges: any[];
    pageInfo: {
        hasNextPage: boolean;
        hasPreviousPage: boolean;
        startCursor: string | null;
        endCursor: string | null;
    };
    totalCount: number;

    onChange?: (section: "prev" | "next", value: string) => void
}


