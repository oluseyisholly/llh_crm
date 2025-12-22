"use client";
import { Label } from "@packages/ui";
import { useAppSelector } from "@llh/redux/store";
import { formatDateTime } from "@packages/utils/dateFormater";
import { CustomButton } from "../general/_component/CustomButton";
import { AlertDialog } from "@radix-ui/react-alert-dialog";
import { AlertDialogTrigger } from "@packages/alert-dialog";
import CustomAlert from "../general/_component/CustomAlert";
import useCreateUpdateDeleteAdmin from "@llh/hooks/admin/useCreateUpdateDeleteAdmin";
import { actionKeys, findAction, ModuleKeys } from "@llh/utils/permissions";
import { useQuery } from "react-query";
import { getAgentOnboarding } from "@llh/queries/agentOnboarding";
import { useState } from "react";
import { toast } from "sonner";

export default function ViewEmployeeDetails() {
  const { admin: adminData, permission: permissionData, auth } = useAppSelector(
    (state) => state
  );
  const [copied, setCopied] = useState(false);

  // Check if we're viewing own profile or another employee's profile
  // If adminData.id matches current user's id, or if adminData is empty, show current user
  const currentUser = auth.authData;
  const isViewingOwnProfile = !adminData?.id || adminData?.id === currentUser?.id;
  const data = isViewingOwnProfile ? currentUser : adminData;

  const canDeleteAdmin = findAction(
    ModuleKeys.admin,
    actionKeys.canDelete,
    permissionData
  );

  // Extract data properties with safe defaults (needed for hooks)
  const {
    id,
    firstName,
    lastName,
    email,
    roleId,
    phoneNumber,
    countryCode,
    gender,
    password,
    roleData,
    createdAt,
    isActive,
    agentCode,
  } = data || {};

  // Check roles for both current user and viewed profile (needed for hooks)
  const userRoleName = roleData?.name || '';
  const isAgent = userRoleName.toLowerCase().includes('agent');
  const viewedRoleName = (data?.roleData?.name || '').toLowerCase();
  const isViewingAnAgent = viewedRoleName.includes('agent');

  // All hooks must be called before any early returns
  const {
    handleDeleteAdmin,
    isDeleteLoading,
    handleDeActivateAdmin,
    isDeActivateLoading,
    openDelete,
    openDeActivate,
    setOpenDeActivate,
    setOpenDelete,
  } = useCreateUpdateDeleteAdmin({
    formData: data || {},
  });

  // Fetch agent onboarding data for self (agent viewing own profile)
  const { data: selfOnboardingData, isLoading: selfOnboardingLoading } = useQuery(
    ['agentOnboardingSelf', id],
    getAgentOnboarding,
    {
      enabled: !!data && !!id && isAgent && isViewingOwnProfile,
    }
  );

  // Fetch agent onboarding data for the viewed agent when current user is admin viewing an agent
  const { data: viewedOnboardingData, isLoading: viewedOnboardingLoading } = useQuery(
    ['agentOnboardingViewed', data?.id],
    async () => {
      if (!data?.id) return null;
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/agent-onboarding?agentId=${data.id}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('llh-tk')}`,
        },
      });
      const result = await response.json();
      return result?.data;
    },
    {
      enabled: !!data && !!data?.id && !isViewingOwnProfile && isViewingAnAgent,
    }
  );

  // Handle loading state when data is not yet available (after all hooks)
  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-gray-500">Loading employee details...</p>
        </div>
      </div>
    );
  }

  const onboardingLoading = selfOnboardingLoading || viewedOnboardingLoading;
  const onboardingData = isViewingOwnProfile ? selfOnboardingData : viewedOnboardingData;
  const companyName = onboardingData?.companyName || null;
  const lasreraFromMeta = (data && data.meta && data.meta.lasreraCertificateNumber) || null;

  console.log(openDeActivate);

  // Generate referral link with agent code
  const referralLink = agentCode 
    ? `https://monkfish-app-27ebq.ondigitalocean.app/auth/signup?ref=${agentCode}`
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

  const getDocumentLabel = (doc) => {
    if (doc?.name) {
      try {
        return String(doc.name).replace(/LASS?ERA/gi, 'LASRERA');
      } catch {
        return doc.name;
      }
    }
    const type = (doc?.type || '').toLowerCase();
    if (type === 'proof-of-lassera') return 'Proof of LASRERA Registration';
    if (type === 'cac-status-report') return 'CAC Status Report';
    if (type === 'passport-data-page-director1') return 'Passport data page (Director 1)';
    if (type === 'passport-data-page-director2') return 'Passport data page (Director 2)';
    return doc?.type || 'Document';
  };

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <div>
          <div className="mb-4 md:mb-6">
            <Label className="text-black/50 text-sm md:text-base">
              {isViewingAnAgent ? 'Company Name' : 'Full Name'}
            </Label>
            <p className="text-base md:text-lg lg:text-xl font-[500] mt-1">
              {isViewingAnAgent
                ? companyName || `${firstName || 'N/A'} ${lastName || ''}`.trim()
                : `${firstName || 'N/A'} ${lastName || ''}`}
            </p>
          </div>

          {isViewingAnAgent && (
            <div className="mb-4 md:mb-6">
              <Label className="text-black/50 text-sm md:text-base">Agent Name</Label>
              <p className="text-base md:text-lg lg:text-xl font-[500] mt-1">
                {`${firstName || 'N/A'} ${lastName || ''}`}
              </p>
            </div>
          )}

          <div className="mb-4 md:mb-6">
            <Label className="text-black/50 text-sm md:text-base">Phone Number</Label>
            <p className="text-base md:text-lg lg:text-xl font-[500] mt-1 break-all">{phoneNumber || 'N/A'}</p>
          </div>

          <div className="mb-4 md:mb-6">
            <Label className="text-black/50 text-sm md:text-base">Email Address</Label>
            <p className="text-base md:text-lg lg:text-xl font-[500] mt-1 break-all">{email || 'N/A'}</p>
          </div>

          <div className="mb-4 md:mb-6">
            <Label className="text-black/50 text-sm md:text-base">Date Added</Label>
            <p className="text-base md:text-lg lg:text-xl font-[500] mt-1">
              {formatDateTime(createdAt)}
            </p>
          </div>

          <div className="mb-4 md:mb-6">
            <Label className="text-black/50 text-sm md:text-base">Last Interaction</Label>
            <p className="text-base md:text-lg lg:text-xl font-[500] mt-1">
              {formatDateTime(createdAt)}
            </p>
          </div>
        </div>

        <div>
          <div className="mb-4 md:mb-6">
            <Label className="text-black/50 text-sm md:text-base">Role</Label>
            <p className="text-base md:text-lg lg:text-xl font-[500] mt-1">{roleData?.name || 'N/A'}</p>
          </div>

          {agentCode && (
            <div className="mb-4 md:mb-6">
              <Label className="text-black/50 text-sm md:text-base">Agent Code</Label>
              <p className="text-base md:text-lg lg:text-xl font-[500] mt-1">{agentCode}</p>
            </div>
          )}

          <div className="mb-4 md:mb-6">
            <Label className="text-black/50 text-sm md:text-base">Gender</Label>
            <p className="text-base md:text-lg lg:text-xl font-[500] capitalize mt-1">{gender || 'Not Specified'}</p>
          </div>

          <div className="mb-4 md:mb-6">
            <Label className="text-black/50 text-sm md:text-base">Password</Label>
            <p className="text-base md:text-lg lg:text-xl font-[500] mt-1">{"***************"}</p>
          </div>
        </div>
      </div>

      {/* Referral Link Section - Only show for agents viewing their own profile */}
      {isAgent && isViewingOwnProfile && referralLink && (
        <div className="mb-6 md:mb-8 mt-6 md:mt-8 border-t pt-6 md:pt-8">
          <Label className="text-black/50 mb-2 text-sm md:text-base">Referral Link</Label>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-2 mt-2">
            <div className="flex-1 bg-gray-50 border border-gray-200 rounded-lg p-2 sm:p-3 min-w-0">
              <p className="text-xs sm:text-sm text-gray-700 break-all">{referralLink}</p>
            </div>
            <button
              onClick={handleCopyReferralLink}
              className="px-3 sm:px-4 py-2 sm:py-3 bg-[#008080] hover:bg-[#006666] text-white rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap text-sm sm:text-base"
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
          <p className="text-xs sm:text-sm text-gray-500 mt-2">
            Share this link with investors. When they sign up using this link, they'll be automatically assigned to you.
          </p>
        </div>
      )}


      {canDeleteAdmin && (
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 sm:pt-5 md:pt-6">
          <AlertDialog open={openDelete} onOpenChange={setOpenDelete}>
            <AlertDialogTrigger>
              <CustomButton className="w-full sm:w-[170px]" variant={"danger"}>
                Delete
              </CustomButton>
            </AlertDialogTrigger>
            <CustomAlert
              action="Delete"
              title={"Are you sure you want to delete this Admin record?"}
              handleAction={handleDeleteAdmin}
              isLoading={isDeleteLoading}
            />
          </AlertDialog>

          <AlertDialog open={openDeActivate} onOpenChange={setOpenDeActivate}>
            {isActive ? (
              <AlertDialogTrigger>
                <CustomButton className="w-full sm:w-[170px]" variant={"ordinary"}>
                  Deactivate
                </CustomButton>
              </AlertDialogTrigger>
            ) : (
              <CustomButton
                onClick={handleDeActivateAdmin}
                className="w-full sm:w-[170px]"
                variant={"outline"}
              >
                Activate
              </CustomButton>
            )}
            <CustomAlert
              title={"Are you sure you want to deactivate this Admin record?"}
              handleAction={handleDeActivateAdmin}
              isLoading={isDeActivateLoading}
            />
          </AlertDialog>
        </div>
      )}

      {/* Agent Onboarding Details - show for agents viewing own profile or admins viewing an agent */}
      {(isViewingAnAgent || (isAgent && isViewingOwnProfile)) && (
        <div className="mt-8 md:mt-12 border-t pt-6 md:pt-8">
          <h3 className="text-xl sm:text-2xl font-semibold mb-4 md:mb-6 text-[#1B1E21]">Agent Onboarding Details</h3>
          
          {onboardingLoading ? (
            <div className="text-center py-8">
              <p className="text-gray-500">Loading onboarding details...</p>
            </div>
          ) : onboardingData ? (
            <div className="space-y-8">
              {/* Company Information */}
              {(
                onboardingData.companyName ||
                onboardingData.address ||
                onboardingData.tin ||
                onboardingData.lasreraCertificateNumber !== undefined ||
                lasreraFromMeta !== null
              ) && (
                <div className="bg-gray-50 p-4 md:p-6 rounded-lg">
                  <h4 className="font-semibold mb-3 md:mb-4 text-base md:text-lg text-blue-600">Company Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                    {onboardingData.companyName && (
                      <div>
                        <Label className="text-black/50 text-sm md:text-base">Company Name</Label>
                        <p className="text-sm md:text-base lg:text-lg font-[500] mt-1">{onboardingData.companyName}</p>
                      </div>
                    )}
                    {onboardingData.address && (
                      <div>
                        <Label className="text-black/50 text-sm md:text-base">Address</Label>
                        <p className="text-sm md:text-base lg:text-lg font-[500] mt-1 break-words">{onboardingData.address}</p>
                      </div>
                    )}
                    {onboardingData.tin && (
                      <div>
                        <Label className="text-black/50 text-sm md:text-base">TIN</Label>
                        <p className="text-sm md:text-base lg:text-lg font-[500] mt-1">{onboardingData.tin}</p>
                      </div>
                    )}
                    <div>
                      <Label className="text-black/50 text-sm md:text-base">LASRERA Certificate Number</Label>
                      <p className="text-sm md:text-base lg:text-lg font-[500] mt-1 break-words">{onboardingData.lasreraCertificateNumber || lasreraFromMeta || 'N/A'}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Company Bank Details (single set) */}
              {onboardingData?.meta?.companyBank && (
                <div className="bg-gray-50 p-4 md:p-6 rounded-lg">
                  <h4 className="font-semibold mb-3 md:mb-4 text-base md:text-lg text-blue-600">Company Bank Details</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                    {onboardingData.meta.companyBank.bankName && (
                      <div>
                        <Label className="text-black/50 text-sm md:text-base">Bank Name</Label>
                        <p className="text-sm md:text-base lg:text-lg font-[500] mt-1">{onboardingData.meta.companyBank.bankName}</p>
                      </div>
                    )}
                    {onboardingData.meta.companyBank.accountNumber && (
                      <div>
                        <Label className="text-black/50 text-sm md:text-base">Account Number</Label>
                        <p className="text-sm md:text-base lg:text-lg font-[500] mt-1">{onboardingData.meta.companyBank.accountNumber}</p>
                      </div>
                    )}
                    {onboardingData.meta.companyBank.accountHolderName && (
                      <div>
                        <Label className="text-black/50 text-sm md:text-base">Account Holder Name</Label>
                        <p className="text-sm md:text-base lg:text-lg font-[500] mt-1">{onboardingData.meta.companyBank.accountHolderName}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Director 1 Details */}
              {onboardingData.director1FullName && (
                <div className="bg-gray-50 p-4 md:p-6 rounded-lg">
                  <h4 className="font-semibold mb-3 md:mb-4 text-base md:text-lg text-blue-600">Director 1</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                    <div>
                      <Label className="text-black/50 text-sm md:text-base">Full Name</Label>
                      <p className="text-sm md:text-base lg:text-lg font-[500] mt-1">{onboardingData.director1FullName}</p>
                    </div>
                    {onboardingData.director1Bvn && (
                      <div>
                        <Label className="text-black/50 text-sm md:text-base">BVN</Label>
                        <p className="text-sm md:text-base lg:text-lg font-[500] mt-1">
                          {'*'.repeat(Math.max(0, String(onboardingData.director1Bvn).length - 4))}{String(onboardingData.director1Bvn).slice(-4)}
                        </p>
                      </div>
                    )}
                    {onboardingData.director1ResidentialAddress && (
                      <div>
                        <Label className="text-black/50 text-sm md:text-base">Residential Address</Label>
                        <p className="text-sm md:text-base lg:text-lg font-[500] mt-1 break-words">{onboardingData.director1ResidentialAddress}</p>
                      </div>
                    )}
                    {onboardingData.director1CorrespondenceAddress && (
                      <div>
                        <Label className="text-black/50 text-sm md:text-base">Correspondence Address</Label>
                        <p className="text-sm md:text-base lg:text-lg font-[500] mt-1 break-words">{onboardingData.director1CorrespondenceAddress}</p>
                      </div>
                    )}
                  </div>
                  {onboardingData.director1Documents && onboardingData.director1Documents.length > 0 && (
                    <div className="mt-4">
                      <Label className="text-black/50">Documents</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {onboardingData.director1Documents.map((doc, idx) => (
                          <a
                            key={idx}
                            href={doc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1 bg-blue-100 text-blue-600 rounded-md text-sm hover:bg-blue-200"
                          >
                            {getDocumentLabel(doc)}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Director 2 Details */}
              {onboardingData.director2FullName && (
                <div className="bg-gray-50 p-4 md:p-6 rounded-lg">
                  <h4 className="font-semibold mb-3 md:mb-4 text-base md:text-lg text-blue-600">Director 2</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                    <div>
                      <Label className="text-black/50 text-sm md:text-base">Full Name</Label>
                      <p className="text-sm md:text-base lg:text-lg font-[500] mt-1">{onboardingData.director2FullName}</p>
                    </div>
                    {onboardingData.director2Bvn && (
                      <div>
                        <Label className="text-black/50 text-sm md:text-base">BVN</Label>
                        <p className="text-sm md:text-base lg:text-lg font-[500] mt-1">
                          {'*'.repeat(Math.max(0, String(onboardingData.director2Bvn).length - 4))}{String(onboardingData.director2Bvn).slice(-4)}
                        </p>
                      </div>
                    )}
                    {onboardingData.director2ResidentialAddress && (
                      <div>
                        <Label className="text-black/50 text-sm md:text-base">Residential Address</Label>
                        <p className="text-sm md:text-base lg:text-lg font-[500] mt-1 break-words">{onboardingData.director2ResidentialAddress}</p>
                      </div>
                    )}
                    {onboardingData.director2CorrespondenceAddress && (
                      <div>
                        <Label className="text-black/50 text-sm md:text-base">Correspondence Address</Label>
                        <p className="text-sm md:text-base lg:text-lg font-[500] mt-1 break-words">{onboardingData.director2CorrespondenceAddress}</p>
                      </div>
                    )}
                  </div>
                  {onboardingData.director2Documents && onboardingData.director2Documents.length > 0 && (
                    <div className="mt-4">
                      <Label className="text-black/50">Documents</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {onboardingData.director2Documents.map((doc, idx) => (
                          <a
                            key={idx}
                            href={doc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1 bg-blue-100 text-blue-600 rounded-md text-sm hover:bg-blue-200"
                          >
                            {getDocumentLabel(doc)}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* General Documents (CAC, LASSERA, Passports) */}
              {Array.isArray(onboardingData?.documents) && onboardingData.documents.length > 0 && (
                <div className="bg-gray-50 p-4 md:p-6 rounded-lg">
                  <h4 className="font-semibold mb-3 md:mb-4 text-base md:text-lg text-blue-600">Documents</h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {onboardingData.documents.map((doc, idx) => (
                      <a
                        key={idx}
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 bg-blue-100 text-blue-600 rounded-md text-sm hover:bg-blue-200"
                      >
                        {getDocumentLabel(doc)}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Onboarding Status */}
              <div className="bg-gray-50 p-4 md:p-6 rounded-lg">
                <h4 className="font-semibold mb-3 md:mb-4 text-base md:text-lg text-blue-600">Onboarding Status</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                  <div>
                    <Label className="text-black/50 text-sm md:text-base">Status</Label>
                    <p className="text-sm md:text-base lg:text-lg font-[500] capitalize mt-1">
                      <span className={`px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm ${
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
                      <Label className="text-black/50 text-sm md:text-base">Started On</Label>
                      <p className="text-sm md:text-base lg:text-lg font-[500] mt-1">{formatDateTime(onboardingData.createdAt)}</p>
                    </div>
                  )}
                  {onboardingData.updatedAt && (
                    <div>
                      <Label className="text-black/50 text-sm md:text-base">Last Updated</Label>
                      <p className="text-sm md:text-base lg:text-lg font-[500] mt-1">{formatDateTime(onboardingData.updatedAt)}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 bg-gray-50 rounded-lg">
              <p className="text-gray-500">No onboarding details found.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
