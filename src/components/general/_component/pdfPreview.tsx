import React, { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// This line ensures PDF.js worker is loaded
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface PDFPreviewProps {
    file: string; // URL or file path
}

const PDFPreview: React.FC<PDFPreviewProps> = ({ file }) => {
    const [error, setError] = useState<string | null>(null);

    return (
        <div style={{ overflow: 'hidden', width: '120px', height: '130px' }}>
            <Document
                file={file}
                onLoadError={(err) => setError(err.message)}
                onSourceError={(err) => setError(err.message)}
            >
                {/* Render ONLY first page */}
                <Page
                    pageNumber={1}
                    scale={0.8}
                    width={150} // Control width
                    renderTextLayer={false} // Hide text selection layer
                    renderAnnotationLayer={false} // Hide annotations
                />
            </Document>

            {error && <div style={{ color: 'red' }}>Error: {error}</div>}
        </div>
    );
};

export default PDFPreview;
