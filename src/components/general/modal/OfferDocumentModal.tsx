import { useAppSelector } from '@llh/redux/store';
import { formatOfferDocument } from '@packages/utils/tableDataTransformer';
import { Edit, Play, Send, X } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { Offer } from '../_component/types/offers';
import { IOfferDocumentData } from '../_component/types/property';
import { uploadToCloudinary } from '@llh/_shared/_utils/upload';
import { blobToFile, downloadfile, generatePDFBlob, sanitizeColors } from '@llh/utils';
import { pdf, PDFDownloadLink } from '@react-pdf/renderer';
import OfferPDF from './offerDocumentCopy';

export interface IOfferDocumentProps {
    isOpen: boolean;
    onClose: () => void;
    onEdit?: () => void;
    onSend?: (uploadurl: any) => void;
    preview?: boolean;
    offerData?: Partial<IOfferDocumentData>;
    localUrl?: string
}

export default function OfferDocumentModal({
    preview,
    isOpen,
    onClose,
    onEdit,
    offerData,
    onSend,
    localUrl
}: IOfferDocumentProps) {
    const documentRef = useRef<HTMLDivElement>(null);
    const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
    // console.log({ documentData });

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
              <title>Offer Document - ${offerData?.offerNumber}</title>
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

        try {
            if (documentRef.current) {
                // sanitizeColors(documentRef.current);

                // console.log(documentRef.current);

                // 1. Generate PDF Blob
                // const pdfBlob = await generatePDFBlob(documentRef.current);

                const blob = await pdf(<OfferPDF offerData={offerData} />).toBlob();

                // console.log(pdfBlob)

                // 2. Convert Blob → File
                // const pdfFile = blobToFile(blob, `OfferDocument_${Date.now()}.pdf`);

                downloadfile(blob, `OfferDocument_${Date.now()}.pdf`);

                // console.log('document', pdfFile);

                // const offerFileUrl = await uploadToCloudinary(pdfFile);

                // console.log(offerFileUrl);

                // if (onSend) onSend(offerFileUrl);

                toast.success('Offer document has been uploaded & sent successfully!');
                // onClose();
            }
        } catch (err) {
            console.error(err);
            toast.error('Failed to generate or upload PDF.');
        } finally {
            setIsGeneratingPDF(false);
        }
    };

    console.log(localUrl)

    return (
        <div className="fixed inset-0 bg-black/90 bg-opacity-50 flex items-center justify-center z-50 p-4 legacy-pdf">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
                {/* Modal Header */}
                <div className="flex items-center justify-between p-4 border-b">
                    <h2 className="text-lg font-semibold">Offer Document</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                        <X className="h-6 w-6" />
                    </button>
                </div>
                {/* Document Content */}
                <div className="p-6 overflow-y-auto">
                    <iframe
                        src={localUrl ? localUrl : "https://res.cloudinary.com/donlini/image/upload/v1755412451/misau/qjn2bwheuulx7rrow0mm.pdf"}
                        width="100%"
                        height={'400vh'}
                        style={{ border: 'none' }}
                    />

                    {/* <Worker workerUrl="https://unpkg.com/pdfjs-dist@5.3.93/build/pdf.worker.mjs">
                        <Viewer
                            fileUrl={
                                'https://res.cloudinary.com/donlini/image/upload/v1755412451/misau/qjn2bwheuulx7rrow0mm.pdf'
                            }
                            plugins={[defaultLayoutPluginInstance]}
                        />
                    </Worker> */}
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
