'use client';

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-white">
            <div className="max-w-4xl mx-auto px-4 py-12">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold mb-4">Agent Terms of Engagement</h1>
                    <p className="text-[#1B1E21]">
                        These terms govern your registration as a real estate agent on the PRISM Platform, operated by Lagos Lagoon Highway Real Estate Limited (&quot;LLHRE&quot; or the &quot;Company&quot;). By registering on the PRISM platform, you confirm your acceptance of and agree to be bound by the following terms:
                    </p>
                </div>

                <section className="space-y-8 text-[#1B1E21]">
                    {/* Section 1 */}
                    <div>
                        <h2 className="text-2xl font-bold mb-4">1. Appointment and Role</h2>
                        <div className="space-y-4">
                            <p>
                                <strong>a.</strong> You are hereby appointed as a non-exclusive Real Estate Agent for LLHRE to market and introduce prospective buyers to real estate products listed on the PRISM Platform.
                            </p>
                            <div>
                                <p className="mb-2"><strong>b.</strong> You shall:</p>
                                <ul className="list-none pl-6 space-y-2">
                                    <li><strong>i.</strong> Promote and sell the real estate products and other related offerings by LLHRE.</li>
                                    <li><strong>ii.</strong> Coordinate with the LLHRE&apos;s designated team to facilitate inspection of the real estate, where applicable, with potential buyers.</li>
                                    <li><strong>iii.</strong> Provide your unique Agent Code to each buyer you introduce. This code must be input by the buyer at the time of registration.</li>
                                    <li><strong>iv.</strong> Support LLHRE with the collation of valid buyer documentation required to complete a sale, and monitor the process for a smooth legal transfer and handover of the real estate to the buyer(s).</li>
                                </ul>
                            </div>
                            <div>
                                <p className="mb-2"><strong>c.</strong> You shall not:</p>
                                <ul className="list-none pl-6 space-y-2">
                                    <li><strong>i.</strong> Accept any offer for the sale of the real estate (whether or not &quot;Subject to Contract&quot;) without the prior written consent of LLHRE.</li>
                                    <li><strong>ii.</strong> Make any other representations or commitments on behalf of LLHRE.</li>
                                    <li><strong>iii.</strong> Under any circumstances demand or receive payment from any third party on behalf of LLHRE or otherwise with respect to the real estate.</li>
                                    <li><strong>iv.</strong> Present yourself as an employee, partner, or legal representative of LLHRE.</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Section 2 */}
                    <div>
                        <h2 className="text-2xl font-bold mb-4">2. Agent Code & Buyer Registration</h2>
                        <div className="space-y-3">
                            <p><strong>a.</strong> The buyer must input your Agent Code at the time of registration.</p>
                            <p><strong>b.</strong> Once registered, the Agent Code attached to the buyer&apos;s account cannot be changed.</p>
                            <p><strong>c.</strong> If a buyer is already registered with a different Agent Code, the first code entered will prevail.</p>
                            <p><strong>d.</strong> It is the responsibility of the agent to ensure the buyer registers with the correct Agent Code.</p>
                        </div>
                    </div>

                    {/* Section 3 */}
                    <div>
                        <h2 className="text-2xl font-bold mb-4">3. Eligibility and Compliance</h2>
                        <div className="space-y-3">
                            <p><strong>a.</strong> You confirm that you are duly registered with the Lagos State Real Estate Regulatory Authority (LASRERA).</p>
                            <p>
                                <strong>b.</strong> Practising real estate in Lagos without LASRERA registration is illegal. LLHRE reserves the right to:
                            </p>
                            <ul className="list-none pl-6 space-y-1">
                                <li><strong>i.</strong> Remove agents who are not LASRERA-registered.</li>
                                <li><strong>ii.</strong> Withhold and/or recover commissions already paid.</li>
                            </ul>
                            <p><strong>c.</strong> You confirm that your appointment under these terms does not conflict with any other legal obligations or third-party agreements.</p>
                            <p><strong>d.</strong> You must provide accurate and complete KYC and banking details when registering.</p>
                        </div>
                    </div>

                    {/* Section 4 */}
                    <div>
                        <h2 className="text-2xl font-bold mb-4">4. Commission and Payment</h2>
                        <div className="space-y-4">
                            <p>
                                <strong>a.</strong> You shall be entitled to a commission of 3% of the final purchase price of properties sold to buyers introduced by you, payable only upon:
                            </p>
                            <ul className="list-none pl-6 space-y-2">
                                <li><strong>i.</strong> Full and final receipt of payment from the buyer by LLHRE.</li>
                                <li><strong>ii.</strong> Acceptance of the terms and conditions in this agent agreement.</li>
                                <li><strong>iii.</strong> Confirmation that you are the prevailing agent for the buyer based on the Agent Code used during registration.</li>
                            </ul>
                            <p><strong>b.</strong> Commissions will be paid <em>directly</em> into the bank account details submitted on the platform.</p>
                            <p>
                                <strong>c.</strong> If another agent disputes the commission entitlement, LLHRE has the sole discretion to determine which agent was responsible for introducing the buyer. LLHRE&apos;s decision will be final and binding.
                            </p>
                        </div>
                    </div>

                    {/* Section 5 */}
                    <div>
                        <h2 className="text-2xl font-bold mb-4">5. Payment Restrictions</h2>
                        <div className="space-y-3">
                            <p><strong>a.</strong> Buyers must make all payments <em>directly</em> to LLHRE&apos;s designated account.</p>
                            <p><strong>b.</strong> No agent is permitted to receive funds from a buyer on behalf of LLHRE under any circumstances.</p>
                        </div>
                    </div>

                    {/* Section 6 */}
                    <div>
                        <h2 className="text-2xl font-bold mb-4">6. Platform Ownership and Use</h2>
                        <div className="space-y-3">
                            <p>
                                <strong>a.</strong> This PRISM platform is owned and operated by Lagos Lagoon Highway Real Estate Limited (LLHRE), a subsidiary of LLHL Group. All rights are reserved.
                            </p>
                            <p><strong>b.</strong> LLHRE reserves the right to suspend or terminate your access to the platform at its sole discretion.</p>
                            <p>
                                <strong>c.</strong> You are granted a limited, non-transferable, revocable right to use the platform for the sole purpose of introducing buyers to LLHRE&apos;s real estate products.
                            </p>
                            <p><strong>d.</strong> Duplicate registrations are not permitted.</p>
                            <p><strong>e.</strong> Agents and their buyers are responsible for maintaining the confidentiality of their account login details.</p>
                        </div>
                    </div>

                    {/* Section 7 */}
                    <div>
                        <h2 className="text-2xl font-bold mb-4">7. Plot Availability and Accuracy</h2>
                        <div className="space-y-3">
                            <p><strong>a.</strong> All property listings and plot sizes are indicative only.</p>
                            <p><strong>b.</strong> Final sizes and boundaries will be confirmed in the Letter of Allocation issued post-reclamation.</p>
                            <p><strong>c.</strong> Properties are sold subject to availability at the time of offer.</p>
                            <p><strong>d.</strong> LLHRE reserves the right to revise prices at its discretion.</p>
                        </div>
                    </div>

                    {/* Section 8 */}
                    <div>
                        <h2 className="text-2xl font-bold mb-4">8. Term and Termination</h2>
                        <div className="space-y-3">
                            <p>
                                <strong>a.</strong> This engagement takes effect upon completion of the registration and remains valid for a period of 12 months unless:
                            </p>
                            <ul className="list-none pl-6 space-y-2">
                                <li><strong>i.</strong> Terminated earlier by either party with 30 days&apos; written notice.</li>
                                <li>
                                    <strong>ii.</strong> Terminated immediately in the event of:
                                    <ul className="list-disc pl-6 mt-2 space-y-1">
                                        <li>Fraudulent activity</li>
                                        <li>Breach of these terms</li>
                                        <li>Lack of LASRERA registration</li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Section 9 */}
                    <div>
                        <h2 className="text-2xl font-bold mb-4">9. Confidentiality and Data Protection</h2>
                        <p className="mb-4 font-semibold">Your privacy is our priority.</p>
                        <div className="space-y-3">
                            <p>
                                <strong>a.</strong> The personal and identification data you provide will be handled in strict confidence, used solely for the purpose of verifying your identity, fulfilling regulatory obligations, and managing your customer account.
                            </p>
                            <p><strong>b.</strong> Your documents are encrypted, stored securely, and never shared with unauthorized third parties.</p>
                            <p>
                                <strong>c.</strong> LLHRE complies with all applicable data protection and privacy regulations, including the Nigerian Data Protection Regulation (NDPR).
                            </p>
                            <p>
                                <strong>d.</strong> You shall maintain the confidentiality of all buyer data and proprietary company information accessed via the platform.
                            </p>
                            <p>
                                <strong>e.</strong> You may not disclose, misuse or share any individual or corporate buyer information for any purpose other than as authorised in this agreement.
                            </p>
                        </div>
                    </div>

                    {/* Section 10 */}
                    <div>
                        <h2 className="text-2xl font-bold mb-4">10. Conduct & Compliance</h2>
                        <div className="space-y-3">
                            <p><strong>a.</strong> You must comply with all applicable laws and regulations governing real estate practice in Nigeria.</p>
                            <p><strong>b.</strong> You must act honestly, ethically, and in the best interest of both LLHRE and the buyers you introduce.</p>
                            <p>
                                <strong>c.</strong> Misrepresentation, fraud, or any form of malpractice will result in immediate termination of registration, forfeiture of unpaid commissions, and potential legal action.
                            </p>
                        </div>
                    </div>

                    {/* Section 11 */}
                    <div>
                        <h2 className="text-2xl font-bold mb-4">11. Indemnity</h2>
                        <p>
                            <strong>a.</strong> You agree to indemnify and hold LLHRE harmless from any third-party claims, liabilities, or losses arising from:
                        </p>
                        <ul className="list-none pl-6 space-y-1 mt-2">
                            <li><strong>i.</strong> Misrepresentation</li>
                            <li><strong>ii.</strong> Breach of these terms</li>
                            <li><strong>iii.</strong> Any action taken outside your authorised role</li>
                        </ul>
                    </div>

                    {/* Section 12 */}
                    <div>
                        <h2 className="text-2xl font-bold mb-4">12. Dispute Resolution</h2>
                        <div className="space-y-3">
                            <p>
                                <strong>a.</strong> All disputes shall be resolved amicably. Where a dispute is not resolved to each Party&apos;s satisfaction within 14 days of the date of the initial reference (or such longer time as the Parties may jointly agree), either Party may:
                            </p>
                            <ul className="list-none pl-6 space-y-2">
                                <li>
                                    <strong>i.</strong> First give to the other Party to the dispute a notice that a dispute or difference exists, specifying its nature, the point(s) in issue and its intention to refer the dispute to mediation at the Lagos Multi-Door Court House.
                                </li>
                                <li>
                                    <strong>ii.</strong> Then, if still unresolved, the dispute shall be finally resolved by arbitration through a single arbitrator in accordance with the Arbitration and Conciliation Act Cap A18, Laws of the Federation of Nigeria 2004.
                                </li>
                                <li>
                                    <strong>iii.</strong> In the event that the Parties are unable to agree on the appointment of the arbitrator within fourteen (14) days from the date of the referral to arbitration, such appointment shall be made by the President of the Lagos Court of Arbitration at the request of any of the Party and the arbitration shall be administered by the Lagos Court of Arbitration.
                                </li>
                            </ul>
                            <p className="pl-6">The place of arbitration shall be Lagos, Nigeria. Each Party shall bear its costs in relation to the arbitral proceedings.</p>
                        </div>
                    </div>

                    {/* Section 13 */}
                    <div>
                        <h2 className="text-2xl font-bold mb-4">13. Limitation of Liability</h2>
                        <p>
                            While LLHRE endeavors to keep the platform accurate and up to date, we do not guarantee uninterrupted access or error-free operation. LLHRE will not be liable for indirect losses arising from use of the platform, except where caused by gross negligence or willful misconduct.
                        </p>
                    </div>

                    {/* Section 14 */}
                    <div>
                        <h2 className="text-2xl font-bold mb-4">14. Governing Law</h2>
                        <p>These Terms of Engagement shall be governed by the laws of the Federal Republic of Nigeria.</p>
                    </div>

                    {/* Section 15 */}
                    <div>
                        <h2 className="text-2xl font-bold mb-4">15. Acceptance</h2>
                        <p className="mb-4">
                            No other documents or verbal assurance can amend or will purport to amend the terms and contents of this agreement unless specifically detailed in writing and signed by You and an authorized signatory of LLHRE.
                        </p>
                        <p className="mb-3">By registering on the PRISM platform, you confirm:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>You have read and understood these terms.</li>
                            <li>You agree to be bound by them in full.</li>
                            <li>You are authorised to act on behalf of the company or yourself as an individual agent.</li>
                        </ul>
                    </div>
                </section>
            </div>
        </div>
    );
}
