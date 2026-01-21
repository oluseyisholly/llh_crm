'use client';

import { IPaymentTerms } from '@llh/_shared/namespace';
import { OfferNameSpace } from '@llh/_shared/namespace/offer';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import BackButton from '@llh/components/general/backbutton';
import { clearLastQueryResponse, clearOfferResponse, updateLastResponse, updateOffer } from '@llh/redux/slices/plot';
import { useAppDispatch, useAppSelector } from '@llh/redux/store';
import { useSendOrApproveOffer2Mutation, useSendOrApproveOfferMutation } from '@llh/services';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@packages/select';
import { Input, Modal2 } from '@packages/ui';
import { IconLoader2 } from '@tabler/icons-react';
import { Trash2 } from 'lucide-react';
import Form from 'next/form';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { IoIosAdd } from 'react-icons/io';
import { toast } from 'sonner';
import OfferDocumentModal from '../../modal/OfferDocumentModal';
import { Offer } from '../types/offers';
import { formatOfferDocument } from '@packages/utils/tableDataTransformer';
import { IOfferDocumentData } from '../types/property';
import OfferPDF from '../../modal/offerDocumentCopy';
import { pdf } from '@react-pdf/renderer';
import { findTermDataByTermValue, termsData } from '@llh/utils';

export default function OfferStepThree({ approval }: { approval: string | undefined }) {
    const offerData = useAppSelector((state) => state.plot.offerResponse) as Offer;
    const CANCEL_REASONS = [
        'Property no longer available',
        'Unable to agree - price',
        'Unable to agree - instalments',
        'Offer expired',
        'Offer made in error',
        'Investor unresponsive/unreachable',
        'KYC Incomplete',
        'Due Diligence concerns'
    ] as const;

    type CancelReason = (typeof CANCEL_REASONS)[number];

    const [cancelReason, setCancelReason] = useState<CancelReason | ''>('');
    //const [cancelNote, setCancelNote] = useState(''); // optional extra context
    const [isCancel, setIsCancel] = useState(false);
    // const [documentOffer, setDocumentOffer] = useState<typeof formatOfferDocument | null>(null)
    const router = useRouter();
    const [sendOrApproveOffer, { isLoading }] = useSendOrApproveOfferMutation();
    const [sendOrApproveOffer2, { isLoading: isLoading2 }] = useSendOrApproveOffer2Mutation();
    const [showCancelModal, setShowCancelModal] = useState(false);

    // console.log({ offerData });
    const subDistrictData = useAppSelector((state) => state.plot.lastResponse) as PlotNameSpace.ISubDistrict;
    const [submitState, setSubmitState] = useState(false);
    const dispatch = useAppDispatch();
    // Create a type for internal use that includes ID
    type PaymentTermWithId = IPaymentTerms & { id: number };
    // console.log({ documentData });
    const [localUrl, setLocalUrl] = useState<string>();

    const _offerData = useMemo<Partial<IOfferDocumentData>>(() => {
        return offerData ? formatOfferDocument(offerData) : {};
    }, [offerData]);

    // Initialize form values based on approval status
    const [formValues, setFormValues] = useState<PaymentTermWithId[]>(() => {
        // Use offerData paymentTerms if approval is "1", otherwise use subDistrictData paymentTerms
        const initialTerms = approval === '1' ? offerData?.paymentTerms || [] : subDistrictData?.paymentTerms || [];
        // If no terms exist, start with one empty term
        // Add IDs to each term for internal tracking

        return initialTerms.length > 0
            ? initialTerms.map((term) => ({
                  ...term,
                  id: Date.now() + Math.random(),
                  termValue: term?.termValue ? term?.termValue : 0,
                  term:
                      term.termValue !== undefined
                          ? String(term.termValue === null ? 'null' : term.termValue)
                          : term.term
              }))
            : [{ percentage: '', term: '', id: Date.now() + Math.random(), termValue: 0 }];
    });

    const handleInputChange = (id: number, field: keyof IPaymentTerms, value: string) => {
        if (field === 'percentage') {
            // Clean the value by removing non-numeric characters
            const cleanValue = value.replace(/[^\d]/g, '');

            // Only update if it's a valid number or empty string
            if (cleanValue === '' || !isNaN(Number(cleanValue))) {
                setFormValues((prevValues) =>
                    prevValues.map((term) => (term.id === id ? { ...term, percentage: cleanValue } : term))
                );
            }
        } else {
            // For non-percentage fields
            setFormValues((prevValues) =>
                prevValues.map((term) => (term.id === id ? { ...term, [field]: value } : term))
            );
        }
    };

    // Usage in your component:

    const handleAddTerm = () => {
        setFormValues([
            ...formValues,
            {
                percentage: '',
                term: '',
                id: Date.now() + Math.random(),
                termValue: 0
            }
        ]);
    };

    const handleRemoveTerm = (id: number) => {
        if (formValues.length <= 1) return; // Don't remove the last term
        setFormValues(formValues.filter((term) => term.id !== id));
    };

    // Function to get the data without IDs for submission to backend
    const getPaymentTermsForBackend = (): IPaymentTerms[] => {
        return formValues.map(({ id, ...rest }) => ({
            ...rest,
            termValue: rest.term === 'null' ? null : Number(rest.term),
            term: findTermDataByTermValue(termsData, rest?.term)?.term as string
        }));
    };

    const handleEdit = () => {
        setShowModal(false);
        // Navigate back to offer steps
        router.push(`/plots/create-offer/step-1?approval=1`);
    };

    // Create a type guard to check if a key belongs to IOffer type
    const isOfferUpdateKey = (key: string): key is keyof OfferNameSpace.IOffer => {
        const offerCreationKeys: (keyof OfferNameSpace.IOffer)[] = [
            'id',
            'density',
            'district',
            'landUse',
            'landPreference',
            'pricePerSqm',
            'reclaimationStartDate',
            'completionDate',
            'constructionStartDate',
            'description',
            'images',
            'publicDocument',
            'paymentTerms',
            'status',
            'numberOfPlots',
            'totalSizeSqm',
            'totalPurchasedPrice',
            'discountAdded',
            'totalSizeSqm',
            'phase',
            'dueDate',
            'offerDate',
            'offerDocument',
            'sqmState',
            'plotDetails'
        ];
        return offerCreationKeys.includes(key as keyof OfferNameSpace.IOffer);
    };

    // Function to extract only OfferCreationType fields from an object
    const extractOfferCreationFields = (obj: any): OfferNameSpace.IOffer => {
        const result: Partial<OfferNameSpace.IOffer> = {};

        Object.keys(obj).forEach((key) => {
            if (isOfferUpdateKey(key) && obj[key] !== undefined) {
                result[key] = obj[key];
            }
        });

        return result as OfferNameSpace.IOffer;
    };

    const submitOffer = async (uploadurl: string = '', cancel: boolean = false) => {
        const paymentTermsForBackend = getPaymentTermsForBackend();
        setIsCancel(cancel);
        // Merge the data

        const mergedData =
            approval === '1'
                ? {
                      ...subDistrictData,
                      ...offerData,
                      paymentTerms: paymentTermsForBackend,
                      id: offerData.id,
                      pricePerSqm: offerData.pricePerSqm ?? subDistrictData.pricePerSqm,
                      offerDocument: uploadurl
                  }
                : {
                      ...offerData,
                      ...subDistrictData,
                      paymentTerms: paymentTermsForBackend,
                      id: offerData.id,
                      pricePerSqm: subDistrictData?.pricePerSqm
                  };

        // Extract only the fields that belong to OfferCreationType
        const offerCreationData = extractOfferCreationFields(mergedData);

        try {
            const data =
                approval === '1'
                    ? await sendOrApproveOffer2({
                          ...offerCreationData,
                          status: cancel ? 'declined' : 'approved'
                      }).unwrap()
                    : await sendOrApproveOffer({
                          ...offerCreationData,
                          status: cancel ? 'declined' : 'approval'
                      }).unwrap();

            // const data = await sendOrApproveOffer({
            //     ...offerCreationData,
            //     status: approval === '1' ? 'approved' : 'approval'
            // }).unwrap();

            if (data.status) {
                dispatch(clearOfferResponse());
                dispatch(clearLastQueryResponse());
                toast.success(cancel ? 'Offer details canceled successfully' : 'Offer details updated successfully');
                router.push('/plots');
            }

            // toast.success('Offer document has been uploaded & sent successfully!');
        } catch (error: any) {
            // console.error('Error setting up offer details:', error);
            toast.error(error.data.message || cancel ? 'an error occured' : 'Failed setting up offer details');
        }
        setIsCancel(false);
    };

    const handleSend = async (uploadurl: string, cancel: boolean) => {
        await submitOffer(uploadurl, cancel);
    };

    const [showModal, setShowModal] = useState(false);

    const handleSubmit = async () => {
        setSubmitState(true);
        const paymentTerms = getPaymentTermsForBackend();
        //check if percentage > 100
        const totalPercentages = paymentTerms.reduce((acc, terms) => acc + parseInt(terms.percentage), 0);
        // console.log({ offerData });
        if (totalPercentages !== 100) return toast.error('Total Percentages must be equal to 100');

        if (approval === '1') {
            const updatedSubDistrictData: PlotNameSpace.ISubDistrict = {
                ...subDistrictData,
                paymentTerms
            };
            const blob = await pdf(<OfferPDF offerData={_offerData} />).toBlob();
            const url = URL.createObjectURL(blob);

            setLocalUrl(url);
            dispatch(updateLastResponse(updatedSubDistrictData));
        } else {
            const updatedOfferData: Offer = {
                ...offerData,
                paymentTerms
            };
            dispatch(updateOffer(updatedOfferData));
        }
        approval ? setShowModal(true) : submitOffer();
        setSubmitState(false);
    };

    return (
        <div className="px-10">
            <BackButton isArrow={true} title="Offer Details" isBadge={false} />

            {/* Header */}
            <div className="mt-9  pb-2 mb-6">
                <h2 className="text-lg font-medium text-gray-800">{`${
                    approval ? '2 / 2 : Offer Details' : '3 / 3 : Offer Details'
                }`}</h2>
            </div>

            <Form action={() => {}}>
                {formValues.map((term, index) => (
                    <div
                        key={term.id}
                        className="grid grid-cols-1 sm:grid-cols-[200px_1fr_auto] gap-3 sm:gap-5 sm:pr-30 mb-7 sm:mb-5 items-center"
                    >
                        <div className="w-full py-4 border rounded-md flex items-center px-4 justify-between bg-white">
                            <div className="relative w-full ">
                                <Input
                                    value={term.percentage}
                                    onChange={(e) => handleInputChange(term.id, 'percentage', e.target.value)}
                                    name={`percentage-${term.id}`}
                                    className="peer ps-4 placeholder-transparent w-full border-none shadow-none text-base max-w-[100px] focus:outline-none bg-transparent pt-2"
                                    placeholder=""
                                />
                                <label
                                    className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                        term.percentage
                                            ? 'top-[-8px] text-xs text-gray-400'
                                            : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-[-2px] peer-focus:text-xs peer-focus:text-gray-400'
                                    }`}
                                >
                                    Percentage
                                </label>
                            </div>
                            <Image src={'/images/percentage-square.png'} alt="percentage" width={20} height={20} />
                        </div>

                        <Select value={term.term} onValueChange={(value) => handleInputChange(term.id, 'term', value)}>
                            <SelectTrigger className="w-full !py-6 cursor-pointer !h-max max-w-[480px] sm:min-w-[250px] relative">
                                <SelectValue placeholder="Select Terms" />
                            </SelectTrigger>
                            <SelectContent>
                                {termsData.map((data, i) => (
                                    <SelectItem className="cursor-pointer" value={data.termValue} key={i}>
                                        {data.term}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        {/* Delete button for extra terms */}
                        {formValues.length > 1 && (
                            <button
                                type="button"
                                onClick={() => handleRemoveTerm(term.id)}
                                className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-100 transition-colors self-center"
                                title="Remove term"
                            >
                                <Trash2 className="h-5 w-5" />
                            </button>
                        )}
                    </div>
                ))}

                <div>
                    <button
                        onClick={handleAddTerm}
                        type="button"
                        className="w-35 border-2 border-[#008080] text-[16px] py-2 mt-10 rounded-[8px] text-Green_primary flex justify-center cursor-pointer"
                    >
                        <IoIosAdd className="text-[25px]" />
                        Add Terms
                    </button>
                </div>
            </Form>

            <div className="flex gap-4">
                <button
                    onClick={handleSubmit}
                    disabled={submitState}
                    type="button"
                    className="w-35 text-white bg-Green_primary text-[16px] py-[10] mt-40 rounded-[8px] flex justify-center cursor-pointer hover:opacity-80"
                >
                    {isLoading && !showCancelModal ? <IconLoader2 className="mr-2 h-5 w-5 animate-spin" /> : 'CONTINUE'}
                </button>

                {!approval && (
                    <button
                        onClick={() => setShowCancelModal(true)}
                        className="w-35 text-red-500 bg-red-100 text-[16px] py-[10] mt-40 rounded-[8px] flex justify-center cursor-pointer hover:opacity-80"
                    >
                        {'CANCEL OFFER'}
                    </button>
                )}
            </div>
            {showModal && (
                <OfferDocumentModal
                    isOpen={showModal}
                    onClose={() => setShowModal(false)}
                    onEdit={handleEdit}
                    onSend={handleSend}
                    offerData={_offerData}
                    localUrl={localUrl as string}
                    isCancel={isCancel}
                    setIsCancel={setIsCancel}
                    setShowCancelModal={setShowCancelModal}
                />
            )}

            <Modal2
                isOpen={showCancelModal}
                onClose={() => {
                    setShowCancelModal(false);
                    setCancelReason('');
                }}
                title="Cancel Offer"
                showTermsLink={false}
                closeOnOverlayClick={false}
            >
                <div className="space-y-4">
                    <div className="space-y-1">
                        <p className="text-gray-800 font-medium">Cancel this offer?</p>
                        <p className="text-gray-700">
                            This will mark the offer as <span className="font-semibold">Declined/Cancelled</span>.
                            Please select a reason for audit and reporting.
                        </p>
                    </div>

                    {/* Reason dropdown */}
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                            Cancellation reason <span className="text-red-500">*</span>
                        </label>

                        <select
                            value={cancelReason}
                            onChange={(e) => setCancelReason(e.target.value as CancelReason | '')}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-300"
                        >
                            <option value="" disabled>
                                Select a reason...
                            </option>
                            {CANCEL_REASONS.map((reason) => (
                                <option key={reason} value={reason}>
                                    {reason}
                                </option>
                            ))}
                        </select>

                        {!cancelReason && (
                            <p className="text-xs text-gray-500">
                                Pick the closest match. You can add extra detail below if needed.
                            </p>
                        )}
                    </div>

                    {/* Optional note */}
                    {/* <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Additional notes (optional)</label>
                        <textarea
                            value={cancelNote}
                            onChange={(e) => setCancelNote(e.target.value)}
                            placeholder="Add any helpful context (e.g., requested by merchant, internal review outcome, dates, etc.)"
                            className="w-full min-h-[90px] px-3 py-2 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-300"
                        />
                    </div> */}

                    <div className="flex gap-3 justify-end mt-6">
                        <button
                            onClick={() => {
                                setShowCancelModal(false);
                                setCancelReason('');
                                // setCancelNote('');
                            }}
                            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                            No, Keep Offer
                        </button>

                        <button
                            disabled={!cancelReason}
                            onClick={async () => {
                                if (!cancelReason) {
                                    toast.error('Please select a cancellation reason.');
                                    return;
                                }

                                try {
                                    await sendOrApproveOffer({
                                        ...(offerData as OfferNameSpace.IOffer),
                                        status: 'declined',
                                        cancelReason
                                    }).unwrap();

                                    toast.success('Offer cancelled successfully');
                                    setShowCancelModal(false);
                                    setCancelReason('');
                                    router.push('/plots');
                                    // setCancelNote('');
                                } catch (error: any) {
                                    toast.error(error?.data?.message || error?.message || 'Failed to cancel offer');
                                }
                            }}
                            className={`px-4 py-2 rounded-lg text-white transition-colors ${
                                cancelReason ? 'bg-red-500 hover:bg-red-600' : 'bg-red-300 cursor-not-allowed'
                            }`}
                        >
                            Yes, Cancel Offer
                        </button>
                    </div>
                </div>
            </Modal2>
        </div>
    );
}
