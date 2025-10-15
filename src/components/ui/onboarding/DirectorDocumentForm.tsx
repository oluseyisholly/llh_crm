'use client';
import React, { useState, useRef } from 'react';
import { Button } from '@packages/ui';
import { useMutation } from 'react-query';
import { toast } from 'sonner';
import { IconLoader2 } from '@tabler/icons-react';
import { createOrUpdateAgentOnboarding } from '@llh/queries/agentOnboarding';
import { uploadToCloudinary } from '@llh/utils/upload';

interface DirectorDocumentFormProps {
    setStep: React.Dispatch<React.SetStateAction<number>>;
}

export const DirectorDocumentForm: React.FC<DirectorDocumentFormProps> = ({ setStep }) => {
    const [cacStatusReport, setCacStatusReport] = useState<File | null>(null);
    const [proofOfLassera, setProofOfLassera] = useState<File | null>(null);
    const [passportDataPageDirector1, setPassportDataPageDirector1] = useState<File | null>(null);
    const [passportDataPageDirector2, setPassportDataPageDirector2] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);

    const cacRef = useRef<HTMLInputElement>(null);
    const lasseraRef = useRef<HTMLInputElement>(null);
    const passportRef1 = useRef<HTMLInputElement>(null);
    const passportRef2 = useRef<HTMLInputElement>(null);

    const cacPreview = cacStatusReport ? URL.createObjectURL(cacStatusReport) : undefined;
    const lasseraPreview = proofOfLassera ? URL.createObjectURL(proofOfLassera) : undefined;
    const passportPreview1 = passportDataPageDirector1 ? URL.createObjectURL(passportDataPageDirector1) : undefined;
    const passportPreview2 = passportDataPageDirector2 ? URL.createObjectURL(passportDataPageDirector2) : undefined;

    const handleFile = (setter: React.Dispatch<React.SetStateAction<File | null>>, files: FileList | null) => {
        const file = files?.item(0) ?? null;
        setter(file);
    };

    const openFilePicker = (ref: React.RefObject<HTMLInputElement | null>) => {
        if (ref.current) {
            ref.current.click();
        }
    };

    const isValid = !!cacStatusReport && !!proofOfLassera && !!passportDataPageDirector1 && !!passportDataPageDirector2;

    const mutation = useMutation(
        async (documents: { url: string; type: string; name: string }[]) => {
            const payload = {
                documents
            };
            return await createOrUpdateAgentOnboarding(payload);
        },
        {
            onSuccess: async () => {
                setLoading(false);
                try {
                    // Call completion endpoint then force re-login
                    const token = typeof window !== 'undefined' ? localStorage.getItem('llh-tk') : null;
                    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
                    if (token && apiBaseUrl) {
                        await fetch(`${apiBaseUrl}/agent-onboarding/complete`, {
                            method: 'POST',
                            headers: {
                                'Authorization': `Bearer ${token}`,
                                'Content-Type': 'application/json',
                            },
                        }).catch(() => {});
                    }
                } catch {}
                try { localStorage.removeItem('llh-tk'); } catch {}
                toast.success('Onboarding completed! Please login again.');
                setTimeout(() => { window.location.href = '/auth/login'; }, 1200);
            },
            onError: (error: Error) => {
                setLoading(false);
                toast.error(error.message);
            }
        }
    );

    const submit = async () => {
        if (!isValid) return;
        setLoading(true);
        try {
            // Upload all files to Cloudinary
            const [cacUrl, lasseraUrl, passportUrl1, passportUrl2] = await Promise.all([
                uploadToCloudinary(cacStatusReport!),
                uploadToCloudinary(proofOfLassera!),
                uploadToCloudinary(passportDataPageDirector1!),
                uploadToCloudinary(passportDataPageDirector2!)
            ]);

            // Submit to backend
            mutation.mutate([
                {
                    url: cacUrl,
                    type: 'cac-status-report',
                    name: 'CAC Status Report'
                },
                {
                    url: lasseraUrl,
                    type: 'proof-of-lassera',
                    name: 'Proof of LASSERA registration'
                },
                {
                    url: passportUrl1,
                    type: 'passport-data-page-director1',
                    name: 'Passport data page (Director 1)'
                },
                {
                    url: passportUrl2,
                    type: 'passport-data-page-director2',
                    name: 'Passport data page (Director 2)'
                }
            ]);
        } catch (error) {
            setLoading(false);
            toast.error('An error occurred while uploading documents. Please try again.');
        }
    };

    return (
        <form
            className="space-y-4"
            onSubmit={(e) => {
                e.preventDefault();
                submit();
            }}
        >
            <div className="bg-[#E4ECFF] p-4 rounded-lg mb-6 flex items-center gap-2">
                <img src="/images/security-safe.svg" width={50} height={50} alt="Security Safe" />
                <p className="text-[14px] text-[#1B1E21]">
                    Your documents are encrypted and kept strictly confidential. They will only be used to verify your identity in line with regulatory requirements.
                </p>
            </div>

            {/* Hidden file inputs */}
            <input
                type="file"
                ref={cacRef}
                accept="image/*,.pdf"
                onChange={(e) => handleFile(setCacStatusReport, e.target.files)}
                className="hidden"
            />
            <input
                type="file"
                ref={lasseraRef}
                accept="image/*,.pdf"
                onChange={(e) => handleFile(setProofOfLassera, e.target.files)}
                className="hidden"
            />
            <input
                type="file"
                ref={passportRef1}
                accept="image/*,.pdf"
                onChange={(e) => handleFile(setPassportDataPageDirector1, e.target.files)}
                className="hidden"
            />
            <input
                type="file"
                ref={passportRef2}
                accept="image/*,.pdf"
                onChange={(e) => handleFile(setPassportDataPageDirector2, e.target.files)}
                className="hidden"
            />

            {/* CAC Status Report */}
            <div>
                <label className="block text-[16px] font-[500] text-[#6D7786] mb-2">CAC Status Report</label>
                <div
                    onClick={() => openFilePicker(cacRef)}
                    className={`w-full border border-dashed border-[#799EFF] rounded-md p-2 cursor-pointer hover:bg-gray-50 transition-all duration-300 flex items-center justify-center relative ${
                        cacStatusReport ? 'h-[250px]' : 'h-[64px]'
                    }`}
                >
                    {cacPreview ? (
                        <>
                            <img src={cacPreview} alt="CAC Status Report" className="w-full h-full object-cover rounded" />
                            <div className="absolute top-1 right-1 flex gap-1">
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setCacStatusReport(null);
                                    }}
                                    className="w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50"
                                >
                                    <svg className="w-3 h-3 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                </button>
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        openFilePicker(cacRef);
                                    }}
                                    className="w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50"
                                >
                                    <svg className="w-3 h-3 text-[#799EFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                    </svg>
                                </button>
                            </div>
                        </>
                    ) : (
                        <span className="text-[#799EFF] font-[500]">Upload CAC Status Report</span>
                    )}
                </div>
            </div>

            {/* Proof of LASSERA registration */}
            <div>
                <label className="block text-[16px] font-[500] text-[#6D7786] mb-2">Proof of LASSERA registration</label>
                <div
                    onClick={() => openFilePicker(lasseraRef)}
                    className={`w-full border border-dashed border-[#799EFF] rounded-md p-2 cursor-pointer hover:bg-gray-50 transition-all duration-300 flex items-center justify-center relative ${
                        proofOfLassera ? 'h-[250px]' : 'h-[64px]'
                    }`}
                >
                    {lasseraPreview ? (
                        <>
                            <img src={lasseraPreview} alt="Proof of LASSERA registration" className="w-full h-full object-cover rounded" />
                            <div className="absolute top-1 right-1 flex gap-1">
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setProofOfLassera(null);
                                    }}
                                    className="w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50"
                                >
                                    <svg className="w-3 h-3 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                </button>
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        openFilePicker(lasseraRef);
                                    }}
                                    className="w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50"
                                >
                                    <svg className="w-3 h-3 text-[#799EFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                    </svg>
                                </button>
                            </div>
                        </>
                    ) : (
                        <span className="text-[#799EFF] font-[500]">Upload Proof of LASSERA registration</span>
                    )}
                </div>
            </div>

            {/* Passport data page (Director 1) */}
            <div>
                <label className="block text-[16px] font-[500] text-[#6D7786] mb-2">Passport data page (Director 1)</label>
                <div
                    onClick={() => openFilePicker(passportRef1)}
                    className={`w-full border border-dashed border-[#799EFF] rounded-md p-2 cursor-pointer hover:bg-gray-50 transition-all duration-300 flex items-center justify-center relative ${
                        passportDataPageDirector1 ? 'h-[250px]' : 'h-[64px]'
                    }`}
                >
                    {passportPreview1 ? (
                        <>
                            <img src={passportPreview1} alt="Passport data page (Director 1)" className="w-full h-full object-cover rounded" />
                            <div className="absolute top-1 right-1 flex gap-1">
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setPassportDataPageDirector1(null);
                                    }}
                                    className="w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50"
                                >
                                    <svg className="w-3 h-3 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                </button>
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        openFilePicker(passportRef1);
                                    }}
                                    className="w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50"
                                >
                                    <svg className="w-3 h-3 text-[#799EFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                    </svg>
                                </button>
                            </div>
                        </>
                    ) : (
                        <span className="text-[#799EFF] font-[500]">Upload Passport data page (Director 1)</span>
                    )}
                </div>
            </div>

            {/* Passport data page (Director 2) */}
            <div>
                <label className="block text-[16px] font-[500] text-[#6D7786] mb-2">Passport data page (Director 2)</label>
                <div
                    onClick={() => openFilePicker(passportRef2)}
                    className={`w-full border border-dashed border-[#799EFF] rounded-md p-2 cursor-pointer hover:bg-gray-50 transition-all duration-300 flex items-center justify-center relative ${
                        passportDataPageDirector2 ? 'h-[250px]' : 'h-[64px]'
                    }`}
                >
                    {passportPreview2 ? (
                        <>
                            <img src={passportPreview2} alt="Passport data page (Director 2)" className="w-full h-full object-cover rounded" />
                            <div className="absolute top-1 right-1 flex gap-1">
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setPassportDataPageDirector2(null);
                                    }}
                                    className="w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50"
                                >
                                    <svg className="w-3 h-3 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                </button>
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        openFilePicker(passportRef2);
                                    }}
                                    className="w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50"
                                >
                                    <svg className="w-3 h-3 text-[#799EFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                    </svg>
                                </button>
                            </div>
                        </>
                    ) : (
                        <span className="text-[#799EFF] font-[500]">Upload Passport data page (Director 2)</span>
                    )}
                </div>
            </div>

            <Button type="submit" disabled={loading || !isValid} className="w-full bg-[#008080] hover:bg-[#006666]">
                {loading ? (
                    <>
                        <IconLoader2 className="mr-2 h-4 w-4 animate-spin" />
                        Uploading...
                    </>
                ) : (
                    'Submit'
                )}
            </Button>

            <div className="text-center pt-2">
                <a href="/dashboard" className="text-[#008080] font-medium hover:underline">
                    {/* Skip to Dashboard */}
                </a>
            </div>
        </form>
    );
};

