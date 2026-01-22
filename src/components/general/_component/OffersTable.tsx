'use client';
import { OfferNameSpace } from '@llh/_shared/namespace/offer';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { setLastQueryResponse, setOfferResponse } from '@llh/redux/slices/plot';
import { useAppDispatch, useAppSelector } from '@llh/redux/store';
import { useLazyGetAllInvestorsOffersQuery, useLazyGetSingleSubdistrictQuery, useMarkOfferAsViewedMutation } from '@llh/services';
import { formatDueDate } from '@packages/utils/dateFormater';
import { formatOffers } from '@packages/utils/tableDataTransformer';
import { IconLoader2 } from '@tabler/icons-react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { IoRefresh } from 'react-icons/io5';
import OfferDocumentModal from '../modal/OfferDocumentModal';
import { ActionButton, Offer, TableColumn } from './types/offers';
import { downloadfile, downloadFile1 } from '@llh/utils';
import { actionKeys, findAction, ModuleKeys } from '@llh/utils/permissions';

interface OffersTableProps {
    offers: Offer[];
    isLoading: boolean;
    isError?: boolean;
    activeTab: OfferNameSpace.OfferStatus;
    onTabChange: (tab: OfferNameSpace.OfferStatus) => void;
    onSearch: (query: string) => void;
    itemsPerPage?: number;
}

export default function OffersTable({
    offers,
    isLoading,
    isError,
    activeTab,
    onTabChange,
    onSearch,
    itemsPerPage = 10
}: OffersTableProps) {
    const permissionData = useAppSelector((state) => state.permission);

    console.log({ offers });

    const [currentPage, setCurrentPage] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');
    // const [allOffers, setAllOffers] = useState<Offer[]>([]);
    const [showModal, setShowModal] = useState(false);
    const [offerData, setOfferData] = useState<Offer | null>(null);
    const canApprove = findAction(ModuleKeys.offers, actionKeys.canApprove, permissionData);

    const dispatch = useAppDispatch();
    const [markOfferAsViewed] = useMarkOfferAsViewedMutation();

    // Tab configuration
    const tabs: { key: OfferNameSpace.OfferStatus; label: string }[] = canApprove
        ? [
              { key: 'request', label: 'Requests' },
              { key: 'approval', label: 'Pending Approval' },
              { key: 'approved', label: 'Sent' },
              { key: 'accepted', label: 'Accepted' },
              { key: 'declined', label: 'Cancelled' }
          ]
        : [
              { key: 'request', label: 'Requests' },
              { key: 'approved', label: 'Sent' },
              { key: 'accepted', label: 'Accepted' },
              { key: 'declined', label: 'Cancelled' }
          ];

    // Dynamic columns based on active tab
    const getColumns = (): TableColumn[] => {
        const baseColumns: TableColumn[] = [
            { key: 'date', label: 'Date', width: 'min-w-[110px] sm:w-32' },
            { key: 'investorName', label: 'Investor Name', width: 'min-w-[140px] sm:w-32' },
            { key: 'districts', label: 'District', width: 'min-w-[120px] sm:w-32' }
        ];

        const notAcceptedColumn = [
            ...baseColumns,
            { key: 'landUse', label: 'Property Type', width: 'min-w-[130px] sm:w-28' },
            { key: 'density', label: 'Density', width: 'min-w-[100px] sm:w-24' },
            { key: 'preference', label: 'Amenities', width: 'min-w-[140px] sm:w-28' },
            { key: 'plots', label: 'No. of Plots', width: 'min-w-[110px] sm:w-20' },
            { key: 'squareMetre', label: 'Size (SQM)', width: 'min-w-[120px] sm:w-28' },
            { key: 'actions', label: '', width: 'min-w-[140px] sm:w-32' }
        ];

        switch (activeTab) {
            case 'request':
                return notAcceptedColumn;
            case 'approval':
                return notAcceptedColumn;
            case 'approved':
                return notAcceptedColumn;
            case 'declined':
                return [
                    ...baseColumns,
                    { key: 'plots', label: 'Plots', width: 'w-20' },
                    { key: 'squareMetre', label: 'Size (SQM)', width: 'w-28' },
                    { key: 'cancelReason', label: 'Reason for Decline', width: 'w-48' }
                ];
            case 'accepted':
                return [
                    ...baseColumns,
                    { key: 'plots', label: 'Plots', width: 'min-w-[100px] sm:w-20' },
                    { key: 'squareMetre', label: 'Size (SQM)', width: 'min-w-[120px] sm:w-28' },
                    { key: 'due', label: 'Payment Due', width: 'min-w-[140px] sm:w-48' },
                    { key: 'publicDocument', label: 'Proof Of Address', width: 'min-w-[160px] sm:w-48' },
                    { key: 'actions', label: '', width: 'min-w-[140px] sm:w-32' }
                ];
            default:
                return baseColumns;
        }
    };

    const [fetchSubDistrict, { isLoading: isLoadingSubDistrict, isError: isErrorSubDistrict }] =
        useLazyGetSingleSubdistrictQuery();

    const router = useRouter();

    const handleButtonAction = async (offer: Offer, tab: string) => {
        const subDistrictData = await fetchSubDistrict({ id: offer?.subDistrictId });
        switch (tab) {
            case 'request':
                // Mark offer as viewed when admin clicks Review Offer button
                if (offer?.id) {
                    try {
                        console.log('Marking offer as viewed:', offer.id);
                        const result = await markOfferAsViewed({ offerId: offer.id }).unwrap();
                        console.log('Offer marked as viewed successfully:', result);
                    } catch (error) {
                        // Log error but don't block navigation
                        console.error('Failed to mark offer as viewed:', error);
                    }
                } else {
                    console.warn('Cannot mark offer as viewed - offer ID is missing:', offer);
                }
                dispatch(setOfferResponse(offer));
                dispatch(setLastQueryResponse(subDistrictData?.data?.data as PlotNameSpace.ISubDistrict));
                router.push(`/plots/create-offer/step-1`);
                break;
            case 'approval':
                dispatch(setLastQueryResponse(subDistrictData?.data?.data as PlotNameSpace.ISubDistrict));
                dispatch(setOfferResponse(offer));
                router.push(`/plots/create-offer/step-1?approval=1`);
                break;
            case 'approved':
                break;
            case 'accepted':
                dispatch(setOfferResponse(offer));

                setOfferData(offer);
                setShowModal(true);
                break;
            default:
                break;
        }
    };

    // Dynamic actions based on active tab
    const getActions = (): ActionButton[] => {
        switch (activeTab) {
            case 'request':
                return [
                    {
                        label: 'Review Offer',
                        variant: 'primary',
                        onClick: (offer) => handleButtonAction(offer, 'request')
                    }
                ];
            case 'approval':
                return [
                    {
                        label: 'Review Offer',
                        variant: 'success',
                        onClick: (offer) => handleButtonAction(offer, 'approval')
                    }
                ];
            case 'approved':
                return [
                    {
                        label: 'Pending',
                        variant: 'warning',
                        onClick: (offer) => console.log('View pending offer:', offer)
                    }
                ];
            case 'accepted':
                return [
                    {
                        label: 'Preview Letter',
                        variant: 'primary',
                        onClick: (offer) => handleButtonAction(offer, 'accepted')
                    }
                ];
            default:
                return [];
        }
    };

    // Get button styles
    const getButtonStyles = (variant: ActionButton['variant']) => {
        const baseStyles =
            'px-3 py-1 rounded text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap';

        switch (variant) {
            case 'primary':
                return `${baseStyles} text-blue-600 border border-blue-600 hover:bg-blue-50`;
            case 'success':
                return `${baseStyles} text-teal-600 border border-teal-600 hover:bg-teal-50`;
            case 'warning':
                return `${baseStyles} text-gray-600 border border-gray-300 hover:bg-gray-50`;
            case 'secondary':
                return `${baseStyles} text-gray-600 border border-gray-300 hover:bg-gray-50`;
            default:
                return baseStyles;
        }
    };

    // Filter offers by active tab
    // const filteredOffers = offers.filter((offer) => {
    //     if (activeTab === 'accepted') {
    //         // console.log('sqmState: ', offer.sqmState);
    //         return offer.status === activeTab && offer.sqmState === 'reserved';
    //     }

    //     return offer.status === activeTab;
    // });

    // // Apply search filter
    // const searchFilteredOffers = filteredOffers.filter(
    //     (offer) =>
    //         // const investorName = `${offer.investor?.firstName} ${offer.investor?.lastName}`
    //         (offer.investorName && offer.investorName.toLowerCase().includes(searchQuery.toLowerCase())) ||
    //         (offer.district && offer.district.toLowerCase().includes(searchQuery.toLowerCase())) ||
    //         (offer.landUse && offer.landUse.toLowerCase().includes(searchQuery.toLowerCase()))
    // );

    // // Pagination
    // const totalPages = Math.ceil(searchFilteredOffers.length / itemsPerPage);
    // const startIndex = (currentPage - 1) * itemsPerPage;
    // const paginatedOffers = searchFilteredOffers.slice(startIndex, startIndex + itemsPerPage);
    // console.log({ offers });
    // Format due date
    const formatDue = (offer: Offer) => {
        if (!offer.dueDate) return '';
        return formatDueDate(offer);
    };

    // Render cell content
    const renderCellContent = (offer: Offer, columnKey: string) => {
        console.log({ offer });
        // Format date helper
        const formatOfferDate = (dateString: string | undefined) => {
            if (!dateString) return 'N/A';
            try {
                const date = new Date(dateString);
                const day = date.getDate();
                const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                const month = monthNames[date.getMonth()];
                const year = date.getFullYear().toString().slice(-2);
                return `${day}-${month}-${year}`;
            } catch {
                return 'N/A';
            }
        };

        switch (columnKey) {
            case 'date':
                // Check multiple possible date fields
                const dateValue = offer.createdAt || offer.offerDate || (offer as any).date;
                return formatOfferDate(dateValue);
            case 'investorName':
                return offer.investorName;
            case 'cancelReason':
                return offer?.cancelReason || 'N/A';
            case 'districts':
                return offer.district;
            case 'landUse':
                return offer.landUse || '';
            case 'density':
                return offer.density || '';
            case 'preference':
                return offer.landPreference || '';
            case 'plots':
                return offer?.numberOfPlots;
            case 'offerDocument':
                return offer?.offerDocument;
            case 'squareMetre':
                return Number(offer.totalSizeSqm).toLocaleString();
            case 'due':
                return formatDue(offer);
            case 'actions':
                return (
                    <div className="flex flex-wrap gap-2">
                        {getActions().map((action, index) => (
                            <button
                                key={index}
                                onClick={() => action.onClick(offer)}
                                className={getButtonStyles(action.variant)}
                            >
                                {action.label}
                            </button>
                        ))}
                    </div>
                );
            case 'publicDocument':
                return (
                    <div className="flex flex-wrap gap-2">
                        <button
                            onClick={() =>
                                downloadFile1(offer.publicDocument as string, `proof_of_address_${Date.now()}.pdf`)
                            }
                            className={getButtonStyles('primary')}
                        >
                            {'Download '}
                        </button>
                    </div>
                );
            default:
                return '';
        }
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchQuery(value);
        onSearch(value);
        setCurrentPage(1); // Reset to first page when searching
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    // const refresh = async () => {
    //     const data = await getInvestorsOffer({}).unwrap();

    //     const offer = formatOffers(data) as Offer[];
    //     // console.log({ offer });
    //     setAllOffers(offer);
    // };

    return (
        <div className="bg-white max-w-full overflow-x-hidden">
            {/* Header */}
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-6">
                    <div className="flex gap-2.5 items-center">
                    <h1 className="text-2xl font-bold text-gray-900">Offers</h1>
                    {/* <IoRefresh className="w-10 h-4 cursor-pointer" onClick={refresh} /> */}
                </div>

                {/* Search */}
                    <div className="relative w-full sm:w-auto">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                    <input
                        type="text"
                        placeholder="Search"
                        value={searchQuery}
                        onChange={handleSearchChange}
                            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-72 md:w-96"
                    />
                </div>
            </div>

            {/* Tabs */}
                <div className="mb-6">
                    <div className="flex space-x-4 sm:space-x-8 overflow-x-auto pb-2">
                    {tabs.map((tab) => (
                        <button
                            key={tab.key}
                            onClick={() => {
                                onTabChange(tab.key);
                                setCurrentPage(1);
                            }}
                            className={`py-3 px-5 border-b-2 font-medium text-[14px] transition-colors ${
                                activeTab === tab.key
                                    ? 'border-teal-500 text-teal-600'
                                    : 'border-transparent text-[#3C4A67] hover:text-gray-700 hover:border-gray-300'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Table */}
            <div className="w-full max-w-full overflow-x-auto rounded-lg border border-gray-100">
                <table className="min-w-full divide-y divide-gray-200 border-b">
                    {/* Header */}
                    <thead className="bg-gray-50 sticky top-0 z-10">
                        <tr>
                            {getColumns().map((column) => (
                                <th
                                    key={column.key}
                                    className={`px-3 sm:px-6 py-3 text-left text-[12px] font-medium text-[#212934] tracking-wider whitespace-nowrap ${
                                        column.width || ''
                                    }`}
                                >
                                    {column.label}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    {/* Body */}
                    <tbody className="bg-white divide-y divide-gray-200">
                        {isLoading ? (
                            <tr>
                                <td colSpan={getColumns().length} className="px-6 py-4 text-center">
                                    <IconLoader2 className="mx-auto h-10 w-10 animate-spin text-gray-500" />
                                </td>
                            </tr>
                        ) : offers.length > 0 ? (
                            offers.map((offer) => (
                                <tr key={offer.id} className="hover:bg-gray-50">
                                    {getColumns().map((column) => (
                                        <td
                                            key={column.key}
                                            className="px-3 sm:px-6 py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900"
                                        >
                                            {renderCellContent(offer, column.key)}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={getColumns().length}
                                    className="px-6 py-4 text-center text-sm text-gray-500"
                                >
                                    No request...
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Results Info and Pagination */}
            {/* <div className="flex justify-between items-center mt-6">
                <div className="text-sm text-gray-600">
                    Showing {startIndex + 1} of {searchFilteredOffers.length} result
                    {searchFilteredOffers.length !== 1 ? 's' : ''}
                </div>

                <div className="flex items-center space-x-2">
                    <button
                        onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                        className="p-2 rounded-md border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                    >
                        <ChevronLeft size={16} />
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            className={`px-3 py-2 rounded-md text-sm ${
                                currentPage === page
                                    ? 'bg-teal-500 text-white'
                                    : 'border border-gray-300 hover:bg-gray-50'
                            }`}
                        >
                            {page}
                        </button>
                    ))}

                    <select
                        value={currentPage}
                        onChange={(e) => handlePageChange(parseInt(e.target.value))}
                        className="px-2 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                            <option key={page} value={page}>
                                {page}
                            </option>
                        ))}
                    </select>

                    <button
                        onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                        disabled={currentPage === totalPages}
                        className="p-2 rounded-md border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                    >
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div> */}

            {showModal && (
                <OfferDocumentModal
                    offerData={offerData as any}
                    preview={true}
                    isOpen={showModal}
                    onClose={() => setShowModal(false)}
                />
            )}
        </div>
    );
}
