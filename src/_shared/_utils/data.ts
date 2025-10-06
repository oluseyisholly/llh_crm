/** @format */

import { District, IOfferDocumentData, Property } from '@llh/components/general/_component/types/property';
import { PlotNameSpace } from '../namespace/plot';
import { Offer } from '@llh/components/general/_component/types/offers';

export const properties: Property[] = [
    {
        id: '1',
        district: 'Ikoyi Central',
        landUse: 'Office',
        density: 'High',
        preference: 'Standard',
        status: 'paid-fully',
        totalSqm: 23500,
        pricePerSqm: 1900,
        soldPlots: 20,
        availableSqm: 22323,
        image: '/images/property-big.png',
        outstanding: 1900.0
    },
    {
        id: '2',
        district: 'Community Hub',
        landUse: 'Residential',
        density: 'High',
        preference: 'Lagoon View',
        status: 'paid-fully',
        totalSqm: 23500,
        pricePerSqm: 1900,
        soldPlots: 20,
        availableSqm: 22323,
        image: '/images/property-big.png',
        outstanding: 1900.0,
        nextPaymentDue: '2023-12-01',
        investor: 'Damilare Daniel'
    },
    {
        id: '3',
        district: 'Town Greens',
        landUse: 'Townhouses',
        density: 'High',
        preference: 'Standard',
        status: 'default',
        totalSqm: 23500,
        pricePerSqm: 1900,
        soldPlots: 20,
        availableSqm: 22323,
        image: '/images/property-big.png',
        outstanding: 1900.0,
        nextPaymentDue: '2023-12-01',
        investor: 'Funmi'
    },
    {
        id: '4',
        district: 'Ikoyi Central',
        landUse: 'Office',
        density: 'High',
        preference: 'Lagoon View',
        status: 'available',
        totalSqm: 23500,
        pricePerSqm: 1900,
        soldPlots: 20,
        availableSqm: 22323,
        image: '/images/property-big.png',
        outstanding: 1900.0,
        nextPaymentDue: '2023-12-01',
        investor: 'Wisdom Peters'
    },
    {
        id: '5',
        district: 'Community Hub',
        landUse: 'Hotel',
        density: 'High',
        preference: 'Park View',
        status: 'paid-fully',
        totalSqm: 23500,
        pricePerSqm: 1900,
        soldPlots: 20,
        availableSqm: 22323,
        image: '/images/property-big.png',
        outstanding: 1900.0,
        nextPaymentDue: '2023-12-01',
        investor: 'Funmi'
    },
    {
        id: '6',
        district: 'Marina Creek',
        landUse: 'Townhouses',
        density: 'Medium',
        preference: 'Standard',
        status: 'paid-fully',
        totalSqm: 23500,
        pricePerSqm: 1900,
        soldPlots: 20,
        availableSqm: 22323,
        image: '/images/property-big.png',
        outstanding: 1900.0,
        nextPaymentDue: '2023-12-01',
        investor: 'Wisdom Peters'
    }
];

export const districts: District[] = [
    { id: '1', name: 'Ikoyi Central', totalPlots: 296, totalSqm: 262, image: '/images/property-big.png' },
    { id: '2', name: 'Community Hub', totalPlots: 296, totalSqm: 262, image: '/images/property-big.png' },
    { id: '3', name: 'Town Greens', totalPlots: 296, totalSqm: 262, image: '/images/property-big.png' },
    { id: '4', name: 'Marina Creek', totalPlots: 208, totalSqm: 262, image: '/images/property-big.png' }
];

// export const Plots: PlotNameSpace.Plot[] = [
//     {
//         id: '1',
//         phase: 'Phase 1',
//         district: 'Ikoyi Central',
//         landUse: 'Office',
//         density: 'High',
//         landPreference: 'Standard',
//         numberOfPlots: 14,
//         sizeSqm: 620.0,
//         pricePerPlot: 10000000.0,
//         reclaimationStartDate: '2025-08-08T15:30:00.000Z',
//         completionDate: '2025-08-08T15:30:00.000Z',
//         constructionStartDate: '2025-08-08T15:30:00.000Z',
//         description: 'This is testing description of a plot being uploaded',
//         images: ['https://res.cloudinary.com/donlini/image/upload/v1755507255/misau/o904ipmwyq0inqusozlb.jpg'],
//         publicDocuments: ['http://testing.com', 'http://beautiful.IMG92lsidi.png'],
//         offerDocuments: ['testing offer document'],
//         paymentTerms: [
//             {
//                 term: 'slkdf;lskdj',
//                 percentage: '10%'
//             },
//             {
//                 term: 's;alkdjf;lk',
//                 percentage: '20%'
//             }
//         ],
//         status: 'available',
//         createdAt: '2025-08-09T02:31:54.933Z',
//         updatedAt: '2025-08-09T02:31:54.933Z',
//         deletedAt: null,
//         investor: {
//             name: 'Wisdom Peters'
//         }
//     },
//     {
//         id: '2',
//         phase: 'Phase 1',
//         district: 'Community Hub',
//         landUse: 'Residential',
//         density: 'High',
//         landPreference: 'Lagoon View',
//         numberOfPlots: 14,
//         sizeSqm: 620.0,
//         pricePerPlot: 10000000.0,
//         reclaimationStartDate: '2025-08-08T15:30:00.000Z',
//         completionDate: '2025-08-08T15:30:00.000Z',
//         constructionStartDate: '2025-08-08T15:30:00.000Z',
//         description: 'This is testing description of a plot being uploaded',
//         images: ['https://res.cloudinary.com/donlini/image/upload/v1755507255/misau/o904ipmwyq0inqusozlb.jpg'],
//         publicDocuments: ['http://testing.com', 'http://beautiful.IMG92lsidi.png'],
//         offerDocuments: ['testing offer document'],
//         paymentTerms: [
//             {
//                 term: 'slkdf;lskdj',
//                 percentage: '10%'
//             },
//             {
//                 term: 's;alkdjf;lk',
//                 percentage: '20%'
//             }
//         ],
//         status: 'available',
//         createdAt: '2025-08-09T02:31:54.933Z',
//         updatedAt: '2025-08-09T02:31:54.933Z',
//         deletedAt: null,
//         investor: {
//             name: 'Wisdom Peters'
//         }
//     },
//     {
//         id: '3',
//         phase: 'Phase 1',
//         district: 'Town Greens',
//         landUse: 'Townhouses',
//         density: 'High',
//         landPreference: 'Standard',
//         numberOfPlots: 14,
//         sizeSqm: 620.0,
//         pricePerPlot: 10000000.0,
//         reclaimationStartDate: '2025-08-08T15:30:00.000Z',
//         completionDate: '2025-08-08T15:30:00.000Z',
//         constructionStartDate: '2025-08-08T15:30:00.000Z',
//         description: 'This is testing description of a plot being uploaded',
//         images: ['https://res.cloudinary.com/donlini/image/upload/v1755507255/misau/o904ipmwyq0inqusozlb.jpg'],
//         publicDocuments: ['http://testing.com', 'http://beautiful.IMG92lsidi.png'],
//         offerDocuments: ['testing offer document'],
//         paymentTerms: [
//             {
//                 term: 'slkdf;lskdj',
//                 percentage: '10%'
//             },
//             {
//                 term: 's;alkdjf;lk',
//                 percentage: '20%'
//             }
//         ],
//         status: 'available',
//         createdAt: '2025-08-09T02:31:54.933Z',
//         updatedAt: '2025-08-09T02:31:54.933Z',
//         deletedAt: null,
//         investor: {
//             name: 'Damilare-Daniel'
//         }
//     },
//     {
//         id: '4',
//         phase: 'Phase 1',
//         district: 'Ikoyi Central',
//         landUse: 'Office',
//         density: 'High',
//         landPreference: 'Lagoon View',
//         numberOfPlots: 14,
//         sizeSqm: 620.0,
//         pricePerPlot: 10000000.0,
//         reclaimationStartDate: '2025-08-08T15:30:00.000Z',
//         completionDate: '2025-08-08T15:30:00.000Z',
//         constructionStartDate: '2025-08-08T15:30:00.000Z',
//         description: 'This is testing description of a plot being uploaded',
//         images: ['https://res.cloudinary.com/donlini/image/upload/v1755507255/misau/o904ipmwyq0inqusozlb.jpg'],
//         publicDocuments: ['http://testing.com', 'http://beautiful.IMG92lsidi.png'],
//         offerDocuments: ['testing offer document'],
//         paymentTerms: [
//             {
//                 term: 'slkdf;lskdj',
//                 percentage: '10%'
//             },
//             {
//                 term: 's;alkdjf;lk',
//                 percentage: '20%'
//             }
//         ],
//         status: 'available',
//         createdAt: '2025-08-09T02:31:54.933Z',
//         updatedAt: '2025-08-09T02:31:54.933Z',
//         deletedAt: null,
//         investor: {
//             name: 'Funmi'
//         }
//     }
// ];

export const mockOffers: Offer[] = [
    // {
    //     id: '1',
    //     investorName: 'Olu Martins',
    //     districts: 'Lagoon Views',
    //     landUse: 'Office',
    //     density: 'High',
    //     preference: 'Standard',
    //     plots: 2,
    //     squareMetre: 1250,
    //     daysToExpiration: 14,
    //     status: 'accepted'
    // },
    // {
    //     id: '2',
    //     investorName: 'Olu Martins',
    //     districts: 'Marina Creek',
    //     landUse: 'Office',
    //     density: 'Medium',
    //     preference: 'Standard',
    //     plots: 3,
    //     squareMetre: 1875,
    //     daysToExpiration: 7,
    //     status: 'accepted'
    // },
    // {
    //     id: '3',
    //     investorName: 'Olu Martins',
    //     districts: 'Lagoon Views',
    //     landUse: 'Office',
    //     density: 'High',
    //     preference: 'Standard',
    //     plots: 2,
    //     squareMetre: 1250,
    //     status: 'approval'
    // },
    // {
    //     id: '4',
    //     investorName: 'Olu Martins',
    //     districts: 'Marina Creek',
    //     landUse: 'Office',
    //     density: 'Medium',
    //     preference: 'Park View',
    //     plots: 3,
    //     squareMetre: 1875,
    //     status: 'sent'
    // },
    // {
    //     id: '5',
    //     investorName: 'Olu Martins',
    //     districts: 'Crystal Core',
    //     landUse: 'Office',
    //     density: 'Low',
    //     preference: 'Townhouses',
    //     plots: 4,
    //     squareMetre: 2500,
    //     status: 'requests'
    // }
];

// export const OfferDocumentData: IOfferDocumentData = {
//     // Sample data - replace with actual form data
//     investorName: 'John Doe',
//     investorEmail: 'john.doe@email.com',
//     phone: '+234 801 234 5678',
//     address: '123 Victoria Island, Lagos State',
//     plots: [
//         { sqmType: '625sqm', numberOfPlots: 2 },
//         { sqmType: '1000sqm', numberOfPlots: 1 }
//     ],
//     discount: 5,
//     totals: {
//         totalSqm: 2250,
//         landPrice: 4275000,
//         fees: 213750,
//         discountAmount: 213750,
//         discountAmountInWords: 'Two Hundred Thirteen Thousand Seven Hundred Fifty Naira',
//         totalPrice: 4275000,
//         perSquareMeter: 2240003,
//         totalPriceInWords: 'Four Million Two Hundred Seventy-Five Thousand Naira'
//     },
//     offerNumber: 'OFF-2024-001',
//     date: new Date().toLocaleDateString('en-GB'),
//     validUntil: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString('en-GB'),
//     density: 'High',
//     landUse: 'Residential',
//     // location: 'Victoria Island, Lagos',
//     gender: 'male',
//     landPreference: 'Standard'
// };
