'use client';
import StatusBar from '@packages/statusBar';
import { Label } from '@packages/ui';
import { AgentTypes } from '@llh/_shared/namespace/agents';
import { useState } from 'react';
import { useAppSelector } from '@llh/redux/store';
import { useQuery } from 'react-query';
import { toast } from 'sonner';

interface AgentProfileProps {
    agent?: AgentTypes;
}

export default function AgentProfile({ agent }: AgentProfileProps) {
    const [copied, setCopied] = useState(false);
    const { auth } = useAppSelector((state) => state);
    const roleName = (auth?.authData?.roleData?.name || '').toLowerCase();
    const isAgent = roleName.includes('agent');
    const lasreraFromMeta = (agent as any)?.meta?.lasreraCertificateNumber || null;
    

    // When viewed by a super admin, fetch the agent's onboarding to show documents on profile
    const { data: onboardingData } = useQuery(
        ['agentOnboardingProfile', agent?.id],
        async () => {
            if (!agent?.id) return null;
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/agent-onboarding?agentId=${agent.id}`, {
                headers: {
                    'Authorization': `Bearer ${typeof window !== 'undefined' ? localStorage.getItem('llh-tk') : ''}`,
                },
            });
            const result = await response.json();
            return result?.data;
        },
        {
            enabled: !!agent?.id,
        }
    );

    if (!agent) {
        return (
            <div className="flex items-center justify-center py-8">
                <p>No agent data available</p>
            </div>
        );
    }

    // Generate referral link with agent code
    const referralLink = agent.agentCode 
        ? `https://monkfish-app-27ebq.ondigitalocean.app/auth/signup?ref=${agent.agentCode}`
        : null;

    const handleCopyReferralLink = () => {
        if (referralLink) {
            navigator.clipboard.writeText(referralLink).then(() => {
                setCopied(true);
                toast.success('Referral link copied to clipboard!');
                setTimeout(() => setCopied(false), 2000);
            }).catch(() => {
                toast.error('Failed to copy link');
            });
        }
    };

    return (
        <div>
            <div className="grid grid-cols-2 mt-6">
                <div>
                    <div className="mb-8">
                        <p className="text-[24px] font-[600]">{agent.firstName} {agent.lastName}</p>
                    </div>

                    <div className="mb-8">
                        <Label className="text-black/50">Email Address</Label>
                        <p className="text-[20px] font-[500]">{agent.email || 'N/A'}</p>
                    </div>

                    <div className="mb-8">
                        <Label className="text-black/50">Phone Number</Label>
                        <p className="text-[20px] font-[500]">{agent.phoneNumber || 'N/A'}</p>
                    </div>

                    <div className="mb-8">
                        <Label className="text-black/50">Agent Code</Label>
                        <p className="text-[20px] font-[500]">{agent.agentCode || 'N/A'}</p>
                    </div>

                    {(onboardingData?.lasreraCertificateNumber || lasreraFromMeta) && (
                        <div className="mb-8">
                            <Label className="text-black/50">LASRERA Certificate Number</Label>
                            <p className="text-[20px] font-[500]">{onboardingData?.lasreraCertificateNumber || lasreraFromMeta}</p>
                        </div>
                    )}

                    <div className="mb-8 flex flex-col gap-2">
                        <Label className="text-black/50">Status</Label>
                        <StatusBar variant={agent.isActive ? "verified" : "pending"} />
                    </div>

                    {/* Referral Link Section */}
                    {referralLink && (
                        <div className="mb-8">
                            <Label className="text-black/50 mb-2">Referral Link</Label>
                            <div className="flex items-center gap-2 mt-2">
                                <div className="flex-1 bg-gray-50 border border-gray-200 rounded-lg p-3">
                                    <p className="text-sm text-gray-700 break-all">{referralLink}</p>
                                </div>
                                <button
                                    onClick={handleCopyReferralLink}
                                    className="px-4 py-3 bg-[#008080] hover:bg-[#006666] text-white rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
                                >
                                    {copied ? (
                                        <>
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            Copied!
                                        </>
                                    ) : (
                                        <>
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                            </svg>
                                            Copy
                                        </>
                                    )}
                                </button>
                            </div>
                            <p className="text-sm text-gray-500 mt-2">
                                Share this link with investors. When they sign up using this link, they&apos;ll be automatically assigned to you.
                            </p>
                        </div>
                    )}

            {/* Onboarding Documents (visible when available) - hidden for agents viewing self */}
            {(!isAgent) && Array.isArray(onboardingData?.documents) && onboardingData.documents.length > 0 && (
                <div className="mb-8">
                    <Label className="text-black/50 mb-2">Onboarding Documents</Label>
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
                </div>
            </div>
        </div>
    );
}
