'use client';
import React, { useState, useRef } from 'react';
import { Button } from '@packages/ui';
import { useMutation } from 'react-query';
import { toast } from 'sonner';
import { IconLoader2 } from '@tabler/icons-react';
import { createOrUpdateAgentOnboarding } from '@llh/queries/agentOnboarding';
import { uploadToCloudinary } from '@llh/utils/upload';

interface Director2DocumentFormProps {
    setStep: React.Dispatch<React.SetStateAction<number>>;
}

export const Director2DocumentForm: React.FC<Director2DocumentFormProps> = ({ setStep }) => {
    const [cacStatusReport, setCacStatusReport] = useState<File | null>(null);
    const [proofOfLassera, setProofOfLassera] = useState<File | null>(null);
    const [passportDataPage, setPassportDataPage] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);

    const cacRef = useRef<HTMLInputElement>(null);
    const lasseraRef = useRef<HTMLInputElement>(null);
    const passportRef = useRef<HTMLInputElement>(null);

    const cacPreview = cacStatusReport ? URL.createObjectURL(cacStatusReport) : undefined;
    const lasseraPreview = proofOfLassera ? URL.createObjectURL(proofOfLassera) : undefined;
    const passportPreview = passportDataPage ? URL.createObjectURL(passportDataPage) : undefined;

    const handleFile = (setter: React.Dispatch<React.SetStateAction<File | null>>, files: FileList | null) => {
        const file = files?.item(0) ?? null;
        setter(file);
    };

    const openFilePicker = (ref: React.RefObject<HTMLInputElement | null>) => {
        if (ref.current) {
            ref.current.click();
        }
    };

    const isValid = !!cacStatusReport && !!proofOfLassera && !!passportDataPage;

    const mutation = useMutation(
        async (documents: { url: string; type: string; name: string }[]) => {
            const payload = {
                director2Documents: documents
            };
            return await createOrUpdateAgentOnboarding(payload);
        },
        {
            onSuccess: () => {
                setLoading(false);
                toast.success('Director 2 documents uploaded successfully');
                // Call agent onboarding completion endpoint if user is an agent
                try {
                    const token = localStorage.getItem('llh-tk');
                    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
                    if (token && apiBaseUrl) {
                        fetch(`${apiBaseUrl}/agent-onboarding/complete`, {
                            method: 'POST',
                            headers: {
                                'Authorization': `Bearer ${token}`,
                                'Content-Type': 'application/json',
                            },
                        }).then(() => {
                            // Clear token and redirect to login
                            localStorage.removeItem('llh-tk');
                            toast.success('Onboarding completed! Please login again.');
                            setTimeout(() => {
                                window.location.href = '/auth/login';
                            }, 1500);
                        }).catch((error) => {
                            console.log('Agent onboarding completion call failed:', error);
                            // Still redirect to login even if completion call fails
                            localStorage.removeItem('llh-tk');
                            setTimeout(() => {
                                window.location.href = '/auth/login';
                            }, 1500);
                        });
                    } else {
                        // No token, redirect to login
                        localStorage.removeItem('llh-tk');
                        setTimeout(() => {
                            window.location.href = '/auth/login';
                        }, 1500);
                    }
                } catch (error) {
                    console.log('Agent onboarding completion call failed:', error);
                    // Redirect to login on error
                    localStorage.removeItem('llh-tk');
                    setTimeout(() => {
                        window.location.href = '/auth/login';
                    }, 1500);
                }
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
            const [cacUrl, lasseraUrl, passportUrl] = await Promise.all([
                uploadToCloudinary(cacStatusReport!),
                uploadToCloudinary(proofOfLassera!),
                uploadToCloudinary(passportDataPage!)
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
                    url: passportUrl,
                    type: 'passport-data-page',
                    name: 'Passport data page'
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
                    Your data is safe with us — protected by advanced security measures and strict privacy standards.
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
                ref={passportRef}
                accept="image/*,.pdf"
                onChange={(e) => handleFile(setPassportDataPage, e.target.files)}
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

            {/* Passport data page */}
            <div>
                <label className="block text-[16px] font-[500] text-[#6D7786] mb-2">Passport data page</label>
                <div
                    onClick={() => openFilePicker(passportRef)}
                    className={`w-full border border-dashed border-[#799EFF] rounded-md p-2 cursor-pointer hover:bg-gray-50 transition-all duration-300 flex items-center justify-center relative ${
                        passportDataPage ? 'h-[250px]' : 'h-[64px]'
                    }`}
                >
                    {passportPreview ? (
                        <>
                            <img src={passportPreview} alt="Passport data page" className="w-full h-full object-cover rounded" />
                            <div className="absolute top-1 right-1 flex gap-1">
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setPassportDataPage(null);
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
                                        openFilePicker(passportRef);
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
                        <span className="text-[#799EFF] font-[500]">Upload Passport data page</span>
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
                    'Complete Onboarding'
                )}
            </Button>
        </form>
    );
};
