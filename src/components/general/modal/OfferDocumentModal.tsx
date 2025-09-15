import { useAppSelector } from '@llh/redux/store';
import { formatOfferDocument } from '@packages/utils/tableDataTransformer';
import { Edit, Play, Send, X } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { Offer } from '../_component/types/offers';
import { IOfferDocumentData } from '../_component/types/property';

export interface IOfferDocumentProps {
    isOpen: boolean;
    onClose: () => void;
    onEdit?: () => void;
    onSend?: (offerData: any) => void;
    preview?: boolean;
}

export default function OfferDocumentModal({ preview, isOpen, onClose, onEdit, onSend }: IOfferDocumentProps) {
    const documentRef = useRef<HTMLDivElement>(null);
    const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
    const documentData = useAppSelector((state) => state.plot.offerResponse) as Offer;
    // console.log({ documentData });

    const offerData = useMemo<Partial<IOfferDocumentData>>(() => {
        return documentData ? formatOfferDocument(documentData) : {};
    }, [documentData]);

    if (!isOpen) return null;

    const handlePreview = async () => {
        if (typeof window !== 'undefined' && documentRef.current) {
            // Create a new window for printing/PDF preview
            const printWindow = window.open('', '_blank');

            if (printWindow) {
                const htmlContent = `
         <!DOCTYPE html>
          <html>
            <head>
              <title>Offer Document - ${offerData.offerNumber}</title>
              <meta charset="UTF-8">
              <style>
                * { box-sizing: border-box; margin: 0; padding: 0; }
                body { 
                  font-family: Arial, sans-serif; 
                  margin: 0; 
                  padding: 20px; 
                  line-height: 1.6; 
                  color: #333;
                  background: white;
                }
                .text-center { text-align: center; }
                .text-left { text-align: left; }
                .text-right { text-align: right; }
                .text-justify { text-align: justify; }
                .mb-2 { margin-bottom: 8px; }
                .mb-3 { margin-bottom: 12px; }
                .mb-4 { margin-bottom: 16px; }
                .mb-6 { margin-bottom: 24px; }
                .mb-8 { margin-bottom: 32px; }
                .mt-4 { margin-top: 16px; }
                .mt-12 { margin-top: 48px; }
                .p-4 { padding: 16px; }
                .p-8 { padding: 32px; }
                .pb-8 { padding-bottom: 32px; }
                .pt-2 { padding-top: 8px; }
                .pl-4 { padding-left: 16px; }
                .space-y-1 > * + * { margin-top: 4px; }
                .space-y-2 > * + * { margin-top: 8px; }
                .grid { display: grid; }
                .grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
                .gap-4 { gap: 16px; }
                .gap-8 { gap: 32px; }
                .col-span-2 { grid-column: span 2 / span 2; }
                .border { border: 1px solid #d1d5db; }
                .border-b { border-bottom: 1px solid #d1d5db; }
                .border-t { border-top: 1px solid #d1d5db; }
                .border-gray-200 { border-color: #e5e7eb; }
                .border-gray-400 { border-color: #9ca3af; }
                .shadow-sm { box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
                .bg-white { background-color: white; }
                .bg-gray-50 { background-color: #f9fafb; }
                .text-2xl { font-size: 24px; line-height: 32px; }
                .text-xl { font-size: 20px; line-height: 28px; }
                .text-lg { font-size: 18px; line-height: 28px; }
                .text-sm { font-size: 14px; line-height: 20px; }
                .font-bold { font-weight: 700; }
                .font-semibold { font-weight: 600; }
                .font-medium { font-weight: 500; }
                .text-gray-600 { color: #4b5563; }
                .text-cyan-600 { color: #0891b2; }
                .text-orange-600 { color: #ea580c; }
                .text-green-600 { color: #16a34a; }
                .rounded { border-radius: 4px; }
                .max-w-3xl { max-width: 768px; }
                .mx-auto { margin-left: auto; margin-right: auto; }
                .flex { display: flex; }
                .justify-between { justify-content: space-between; }
                ol { padding-left: 20px; }
                li { margin-bottom: 4px; }
                @media print { 
                  body { margin: 0; padding: 10px; } 
                  .shadow-sm { box-shadow: none; }
                  .border { border: 1px solid #000; }
                }
              </style>
            </head>
            <body>
              ${documentRef.current.innerHTML}
            </body>
          </html>
        `;

                // Use the modern approach instead of deprecated write()
                const blob = new Blob([htmlContent], { type: 'text/html' });
                const url = URL.createObjectURL(blob);
                printWindow.location.href = url;

                setTimeout(() => {
                    printWindow.print();
                    URL.revokeObjectURL(url);
                }, 500);
            }
        }
    };

    const handleSendOffer = async () => {
        setIsGeneratingPDF(true);

        // Simulate PDF generation and sending
        setTimeout(() => {
            setIsGeneratingPDF(false);

            if (onSend) onSend(offerData);

            //send email to the investor telling him to go check out the form on their dashboard
            toast.success('Offer document has been sent successfully!');
            // alert('Offer document ?has been sent successfully!');
            onClose();
        }, 2000);
    };

    return (
        <div className="fixed inset-0 bg-black/90 bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
                {/* Modal Header */}
                <div className="flex items-center justify-between p-4 border-b">
                    <h2 className="text-lg font-semibold">Offer Document</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                        <X className="h-6 w-6" />
                    </button>
                </div>

                {/* Document Content */}
                <div className="p-6 overflow-y-auto max-h-[70vh]">
                    <div
                        ref={documentRef}
                        className="bg-white border border-gray-200 p-8 max-w-3xl mx-auto shadow-sm"
                        style={{ minHeight: '800px' }}
                    >
                        {/* Company Header */}
                        <div className="border-2 border-gray-800 p-6 mb-6">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <div className="text-blue-600 font-bold">INTENAL USE</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-sm">Subject to Contract</div>
                                </div>
                            </div>

                            <div className="text-sm mb-4">
                                <div className="text-red-600">{offerData.date || new Date().toLocaleDateString('en-GB')}</div>
                            </div>

                            <div className="text-sm space-y-1">
                                <div className="text-red-600">{offerData.investorName || 'N/A'}</div>
                                {offerData.address && <div className="text-red-600">offerData.address</div>}
                            </div>

                            <div className="mt-6 mb-4">
                                <div className="text-sm">
                                    Dear{' '}
                                    <span className="text-red-600">
                                        {(offerData.gender === 'male' || !offerData.gender) ? 'Sir' : 'Madam'}
                                    </span>
                                </div>
                            </div>

                            <div className="font-bold text-sm text-center mb-4 underline">
                                LETTER OF OFFER FOR LAND IN {offerData.district?.toUpperCase()}, LAGOS
                            </div>

                            <div className="text-sm mb-6 text-justify">
                                Further to your recent enquiry, Lagos Lagoon Highway Real Estate Limited (LLHLRE) is
                                pleased to offer you land in the above real estate development (off plan), on the
                                following terms and conditions. Please note that this offer is valid for 14 days from
                                the date of this letter.
                            </div>

                            {/* Property Details Table */}
                            <div className="space-y-4">
                                <div className="grid grid-cols-3 gap-4 text-sm">
                                    <div className="font-bold">PROPERTY SIZE:</div>
                                    <div className="col-span-2">
                                        A plot of land measuring approximately{' '}
                                        <span className="text-red-600">{offerData.totals?.totalSqm?.toLocaleString() || 'N/A'}</span> square meters
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-4 text-sm">
                                    <div className="font-bold">PROPERTY TYPE:</div>
                                    <div className="col-span-2">
                                        <span className="text-red-600">{offerData.landUse || 'N/A'}</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-4 text-sm">
                                    <div className="font-bold">DESCRIPTION OF PROPERTY:</div>
                                    <div className="col-span-2">
                                        A <span className="text-red-600">{offerData.landPreference || 'standard'}</span> view plot,
                                        serviced with power, water, sewage, drainage and telecommunications systems upon
                                        completion of the development.
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-4 text-sm">
                                    <div className="font-bold">ZONING:</div>
                                    <div className="col-span-2">
                                        <span className="text-red-600">{offerData.density || 'N/A'}</span> density
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-4 text-sm">
                                    <div className="font-bold">TITLE:</div>
                                    <div className="col-span-2">Deed of Sublease for 99 years, less one day</div>
                                </div>

                                <div className="grid grid-cols-3 gap-4 text-sm">
                                    <div className="font-bold text-red-600">
                                        {offerData.discount ? `${offerData.discount}%` : '%'} DISCOUNTED LAND PRICE:
                                    </div>
                                    <div className="col-span-2">
                                        <span className="text-red-600">
                                            ₦{offerData.totals?.landPrice?.toLocaleString() || 'N/A'}
                                        </span>{' '}
                                        per square meter, totaling{' '}
                                        <span className="text-red-600">
                                            ₦{offerData.totals?.totalPrice?.toLocaleString() || 'N/A'} (
                                            {offerData.totals?.totalPriceInWords || 'N/A'})
                                        </span>{' '}
                                        Naira Only) for the Property.
                                    </div>
                                </div>

                                {/* <div className="grid grid-cols-3 gap-4 text-sm">
                                    <div></div>
                                    <div className="font-bold">PRICE:</div>
                                    <div></div>
                                </div> */}

                                <div className="grid grid-cols-3 gap-4 text-sm">
                                    <div className="font-bold">FEES:</div>
                                    <div className="col-span-2">
                                        5% of the land price, plus VAT, being{' '}
                                        <span className="text-red-600">
                                            ₦{offerData.totals?.discountAmount?.toLocaleString() || 'N/A'} (
                                            {offerData.totals?.discountAmountInWords || 'N/A'})
                                        </span>{' '}
                                        Naira Only) including VAT.
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-4 text-sm">
                                    <div className="font-bold">TOTAL PURCHASE PRICE:</div>
                                    <div className="col-span-2">
                                        <span className="text-red-600">
                                            ₦{offerData.totals?.totalPrice?.toLocaleString() || 'N/A'} (
                                            {offerData.totals?.totalPriceInWords || 'N/A'})
                                        </span>{' '}
                                        Naira Only)
                                    </div>
                                </div>
                                {/* Payment Terms */}
                                <div className="grid grid-cols-3 gap-4 text-sm">
                                    <div className="font-bold">PAYMENT TERMS:</div>
                                    <div className="col-span-2">
                                        Payment shall be made in several installments as outlined in the attached
                                        payment schedule.
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-4 text-sm">
                                    <div className="font-bold">ACCOUNT DETAILS:</div>
                                    <div className="col-span-2">
                                        <div>ACCOUNT NAME: Lagos Lagoon Highway Real Estate Limited</div>
                                        <div>BANK NAME: Wema Bank</div>
                                        <div>ACCOUNT NUMBER: 0125389950 (Naira)</div>
                                    </div>
                                </div>
                            </div>

                            {/* Checkbox and Terms */}
                            <div className="mt-6">
                                <div className="flex items-start mb-2">
                                    <input type="checkbox" className="mt-1 mr-2" />
                                    <div className="font-bold text-sm">Other Terms and conditions</div>
                                </div>

                                <ol className="text-xs space-y-2 ml-4">
                                    <li>
                                        1. Only payments made into the above account(s) shall be acknowledged or
                                        accepted by LLHLRE as payment towards the Total Purchase Price of the Property.
                                    </li>
                                    <li>
                                        2. In the event of a default of the payment terms at any time, LLHLRE reserves
                                        the right to withdraw the offer or amend the Purchase Price of the Property.
                                    </li>
                                    <li>
                                        3. In the event of a default, or upon receipt of an application for a refund, an
                                        amount not less than 25% of the total amount paid shall be forfeited and shall
                                        be retained by LLHLRE. The balance shall be refunded to you after a SALE of the
                                        plot by LLHLRE.
                                    </li>
                                    <li>
                                        4. The Property is being purchased off plan, pending the completion of the
                                        development, and the actual plot size of the Property may vary marginally
                                        (+/-1%) from the sizes quoted in this Letter of Offer.
                                    </li>
                                    <li>
                                        5. This offer is subject to the availability of the Property at the time of
                                        payment. Upon payment of the first installment of the Total Purchase Price,
                                        LLHLRE shall provide you with a Property Letter of Allocation.
                                    </li>
                                </ol>
                            </div>
                            {/* Signature Section */}
                            <div className="mt-12 grid grid-cols-2 gap-8">
                                <div>
                                    <div className="border-b border-gray-400 mb-2 pb-8"></div>
                                    <div className="text-sm">
                                        <div className="font-semibold">ABC REALESTATE</div>
                                        <div>Authorized Signatory</div>
                                        <div>Date: ________________</div>
                                    </div>
                                </div>
                                <div>
                                    <div className="border-b border-gray-400 mb-2 pb-8"></div>
                                    <div className="text-sm">
                                        <div className="font-semibold">CLIENT ACCEPTANCE</div>
                                        <div>Signature</div>
                                        <div>Date: ________________</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Terms and Conditions */}
                        {/* <div className="mb-6">
                            <div className="font-semibold mb-3">TERMS AND CONDITIONS:</div>
                            <ol className="text-sm space-y-1 pl-4">
                                <li>This offer is valid for 30 days from the date stated above.</li>
                                <li>
                                    This purchase is subject to the final documentation and acknowledgment as accepted
                                    in CLEARLY defined purchase terms.
                                </li>
                                <li>The final payment must be made within the agreed terms stated above.</li>
                                <li>
                                    All documentation fees, stamp duty charges, and legal fees are included in the
                                    purchase price.
                                </li>
                                <li>
                                    Survey plans, Certificate of Occupancy, and other relevant documents will be
                                    processed upon full payment.
                                </li>
                                <li>
                                    The land is sold on a "Where is, As is" basis and the purchaser is deemed to have
                                    inspected the property.
                                </li>
                                <li>This offer is subject to acceptance within the validity period stated above.</li>
                            </ol>
                        </div> */}
                    </div>
                </div>

                {/* Modal Footer */}
                <div className="flex items-center justify-center gap-4 p-4 border-t bg-gray-50">
                    <button
                        onClick={handlePreview}
                        className="flex items-center gap-2 px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                    >
                        <Play className="h-4 w-4" />
                        Preview
                    </button>
                    {!preview && (
                        <div className="flex items-center justify-center gap-4 p-4 border-t bg-gray-50">
                            <button
                                onClick={onEdit}
                                className="flex items-center gap-2 px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                            >
                                <Edit className="h-4 w-4" />
                                Edit Offer
                            </button>

                            <button
                                onClick={handleSendOffer}
                                disabled={isGeneratingPDF}
                                className="flex items-center gap-2 px-6 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 transition-colors disabled:opacity-50"
                            >
                                <Send className="h-4 w-4" />
                                {isGeneratingPDF ? 'Approving...' : 'Approve Offer'}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
