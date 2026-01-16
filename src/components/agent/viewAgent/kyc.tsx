'use client';

import { Label } from "@packages/ui";
import { useQuery } from "react-query";
import { getAgentOnboarding, getAgentOnboardingByAgentId } from "@llh/queries/agentOnboarding";
import { AgentTypes } from '@llh/_shared/namespace/agents';

interface AgentKYCProps {
    agent?: AgentTypes;
}

export default function AgentKYC({ agent }: AgentKYCProps) {
    // If viewing own profile as agent, use existing onboarding endpoint
    // If super admin viewing an agent, use explicit agentId param endpoint
    const { data: onboardingData, isLoading: onboardingLoading } = useQuery(
        ['agentOnboarding', agent?.id],
        async () => {
            if (!agent?.id) return null;
            // Try param-based first to support admin viewing agents
            const byId = await getAgentOnboardingByAgentId(agent.id);
            if (byId) return byId;
            // Fallback to self endpoint (for agent viewing own profile)
            return await getAgentOnboarding();
        },
        {
            enabled: !!agent?.id,
        }
    );

    const formatDateTime = (date: string | Date) => {
        if (!date) return 'N/A';
        return new Date(date).toLocaleString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (onboardingLoading) {
        return (
            <div className="text-center py-8">
                <p className="text-gray-500">Loading KYC details...</p>
            </div>
        );
    }

    if (!onboardingData) {
        return (
            <div className="text-center py-8 bg-gray-50 rounded-lg">
                <p className="text-gray-500">No KYC details found for this agent.</p>
            </div>
        );
    }

    return (
        <div className="space-y-8 mt-8">
            {/* Company Information */}
            {(onboardingData.companyName || onboardingData.address || onboardingData.tin || onboardingData.lasreraCertificateNumber) && (
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <h4 className="font-semibold mb-4 text-lg text-blue-600">Company Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {onboardingData.companyName && (
                            <div>
                                <Label className="text-black/50">Company Name</Label>
                                <p className="text-[18px] font-[500]">{onboardingData.companyName}</p>
                            </div>
                        )}
                        {onboardingData.address && (
                            <div>
                                <Label className="text-black/50">Address</Label>
                                <p className="text-[18px] font-[500]">{onboardingData.address}</p>
                            </div>
                        )}
                        {onboardingData.tin && (
                            <div>
                                <Label className="text-black/50">TIN</Label>
                                <p className="text-[18px] font-[500]">{onboardingData.tin}</p>
                            </div>
                        )}
                        {onboardingData.lasreraCertificateNumber && (
                            <div>
                                <Label className="text-black/50">LASRERA Practitioner&apos;s ID</Label>
                                <p className="text-[18px] font-[500]">{onboardingData.lasreraCertificateNumber}</p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Company Bank Details */}
            {onboardingData.meta?.companyBank && (
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <h4 className="font-semibold mb-4 text-lg text-blue-600">Company Bank Details</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {onboardingData.meta.companyBank.bankName && (
                            <div>
                                <Label className="text-black/50">Bank Name</Label>
                                <p className="text-[18px] font-[500]">{onboardingData.meta.companyBank.bankName}</p>
                            </div>
                        )}
                        {onboardingData.meta.companyBank.accountNumber && (
                            <div>
                                <Label className="text-black/50">Account Number</Label>
                                <p className="text-[18px] font-[500]">{onboardingData.meta.companyBank.accountNumber}</p>
                            </div>
                        )}
                        {onboardingData.meta.companyBank.accountHolderName && (
                            <div>
                                <Label className="text-black/50">Account Holder Name</Label>
                                <p className="text-[18px] font-[500]">{onboardingData.meta.companyBank.accountHolderName}</p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Director 1 Details */}
            {onboardingData.director1FullName && (
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <h4 className="font-semibold mb-4 text-lg text-blue-600">Director 1</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label className="text-black/50">Full Name</Label>
                            <p className="text-[18px] font-[500]">{onboardingData.director1FullName}</p>
                        </div>
                        {onboardingData.director1Bvn && (
                            <div>
                                <Label className="text-black/50">BVN</Label>
                                <p className="text-[18px] font-[500]">
                                    {'*'.repeat(Math.max(0, String(onboardingData.director1Bvn).length - 4))}{String(onboardingData.director1Bvn).slice(-4)}
                                </p>
                            </div>
                        )}
                        {onboardingData.director1ResidentialAddress && (
                            <div>
                                <Label className="text-black/50">Residential Address</Label>
                                <p className="text-[18px] font-[500]">{onboardingData.director1ResidentialAddress}</p>
                            </div>
                        )}
                        {onboardingData.director1CorrespondenceAddress && (
                            <div>
                                <Label className="text-black/50">Correspondence Address</Label>
                                <p className="text-[18px] font-[500]">{onboardingData.director1CorrespondenceAddress}</p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Director 2 Details */}
            {onboardingData.director2FullName && (
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <h4 className="font-semibold mb-4 text-lg text-blue-600">Director 2</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label className="text-black/50">Full Name</Label>
                            <p className="text-[18px] font-[500]">{onboardingData.director2FullName}</p>
                        </div>
                        {onboardingData.director2Bvn && (
                            <div>
                                <Label className="text-black/50">BVN</Label>
                                <p className="text-[18px] font-[500]">
                                    {'*'.repeat(Math.max(0, String(onboardingData.director2Bvn).length - 4))}{String(onboardingData.director2Bvn).slice(-4)}
                                </p>
                            </div>
                        )}
                        {onboardingData.director2ResidentialAddress && (
                            <div>
                                <Label className="text-black/50">Residential Address</Label>
                                <p className="text-[18px] font-[500]">{onboardingData.director2ResidentialAddress}</p>
                            </div>
                        )}
                        {onboardingData.director2CorrespondenceAddress && (
                            <div>
                                <Label className="text-black/50">Correspondence Address</Label>
                                <p className="text-[18px] font-[500]">{onboardingData.director2CorrespondenceAddress}</p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Documents */}
            {Array.isArray(onboardingData.documents) && onboardingData.documents.length > 0 && (
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <h4 className="font-semibold mb-4 text-lg text-blue-600">Documents</h4>
                    <div className="flex flex-wrap gap-2 mt-2">
                        {onboardingData.documents.map((doc: any, idx: number) => (
                            <a
                                key={idx}
                                href={doc.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 py-1 bg-blue-100 text-blue-600 rounded-md text-sm hover:bg-blue-200"
                            >
                                {doc.name || doc.type || `Document ${idx + 1}`}
                            </a>
                        ))}
                    </div>
                </div>
            )}

            {/* Onboarding Status */}
            <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h4 className="font-semibold mb-4 text-lg text-blue-600">Onboarding Status</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <Label className="text-black/50">Status</Label>
                        <p className="text-[18px] font-[500] capitalize">
                            <span className={`px-3 py-1 rounded-full text-sm ${
                                onboardingData.status === 'completed' 
                                    ? 'bg-green-100 text-green-700' 
                                    : onboardingData.status === 'pending'
                                    ? 'bg-yellow-100 text-yellow-700'
                                    : 'bg-gray-100 text-gray-700'
                            }`}>
                                {onboardingData.status || 'N/A'}
                            </span>
                        </p>
                    </div>
                    {onboardingData.createdAt && (
                        <div>
                            <Label className="text-black/50">Started On</Label>
                            <p className="text-[18px] font-[500]">{formatDateTime(onboardingData.createdAt)}</p>
                        </div>
                    )}
                    {onboardingData.updatedAt && (
                        <div>
                            <Label className="text-black/50">Last Updated</Label>
                            <p className="text-[18px] font-[500]">{formatDateTime(onboardingData.updatedAt)}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}



