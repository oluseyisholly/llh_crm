// src/pdf/OfferPDF.tsx
import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

interface OfferPDFProps {
    offerData: any;
}

// Unicode for Naira sign: \u20A6
const NAIRA_SIGN = '\u20A6';

const styles = StyleSheet.create({
    page: { backgroundColor: '#ffffff', padding: 40, fontSize: 11, fontFamily: 'Helvetica', color: '#000000' },
    box: { border: '2pt solid #1f2937', padding: 20, marginBottom: 20 },
    headerRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
    bold: { fontWeight: 'bold', color: '#000000' },
    red: { color: '#000000' }, // Changed from red to black
    blue: { color: '#000000', fontWeight: 'bold' }, // Changed from blue to black
    section: { marginBottom: 8, color: '#000000' },
    gridRow: { flexDirection: 'row', marginBottom: 6 },
    gridLabel: { width: '35%', fontWeight: 'bold', color: '#000000' },
    gridValue: { width: '65%', color: '#000000' },
    underline: { textDecoration: 'underline', color: '#000000' },
    justify: { textAlign: 'justify', color: '#000000' },
    ol: { marginTop: 10, marginLeft: 10 },
    li: { marginBottom: 4, color: '#000000' },
    signatureRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 40 },
    signatureBlock: { width: '45%' },
    signatureLine: { borderBottom: '1pt solid #9ca3af', marginBottom: 6, height: 40 }
});

const OfferPDF: React.FC<OfferPDFProps> = ({ offerData }) => {
    const today = new Date().toLocaleDateString('en-GB');

    return (
        <Document>
            <Page size="A4" style={styles.page}>
                <View style={styles.box}>
                    <View style={styles.headerRow}>
                        <Text style={styles.blue}>INTERNAL USE</Text>
                        <Text style={{ color: '#000000' }}>Subject to Contract</Text>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.red}>{offerData.date || today}</Text>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.red}>{offerData.investorName || 'N/A'}</Text>
                        {offerData.address && <Text style={styles.red}>{offerData.address}</Text>}
                    </View>

                    <View style={styles.section}>
                        <Text style={{ color: '#000000' }}>
                            Dear{' '}
                            <Text style={styles.red}>
                                {offerData.gender === 'male' || !offerData.gender ? 'Sir' : 'Madam'}
                            </Text>
                        </Text>
                    </View>

                    <View style={[styles.section, { textAlign: 'center' }]}>
                        <Text style={[styles.bold, styles.underline]}>
                            LETTER OF OFFER FOR LAND IN {offerData.district?.toUpperCase()}, LAGOS
                        </Text>
                    </View>

                    <View style={[styles.section, styles.justify]}>
                        <Text>
                            Further to your recent enquiry, Lagos Lagoon Highway Real Estate Limited (LLHLRE) is pleased
                            to offer you land in the above real estate development (off plan), on the following terms
                            and conditions. Please note that this offer is valid for 14 days from the date of this
                            letter.
                        </Text>
                    </View>

                    {/* GRID SECTIONS */}
                    <View style={styles.gridRow}>
                        <Text style={styles.gridLabel}>PROPERTY SIZE:</Text>
                        <Text style={styles.gridValue}>
                            A plot of land measuring approximately{' '}
                            <Text style={styles.red}>{offerData.totals?.totalSqm?.toLocaleString() || 'N/A'}</Text>{' '}
                            square meters
                        </Text>
                    </View>

                    <View style={styles.gridRow}>
                        <Text style={styles.gridLabel}>PROPERTY TYPE:</Text>
                        <Text style={[styles.gridValue, styles.red]}>{offerData.landUse || 'N/A'}</Text>
                    </View>

                    <View style={styles.gridRow}>
                        <Text style={styles.gridLabel}>DESCRIPTION:</Text>
                        <Text style={styles.gridValue}>
                            A <Text style={styles.red}>{offerData.landPreference || 'standard'}</Text> view plot,
                            serviced with power, water, sewage, drainage and telecommunications systems upon completion
                            of the development.
                        </Text>
                    </View>

                    <View style={styles.gridRow}>
                        <Text style={styles.gridLabel}>ZONING:</Text>
                        <Text style={styles.gridValue}>
                            <Text style={styles.red}>{offerData.density || 'N/A'}</Text> density
                        </Text>
                    </View>

                    <View style={styles.gridRow}>
                        <Text style={styles.gridLabel}>TITLE:</Text>
                        <Text style={[styles.gridValue, { color: '#000000' }]}>Deed of Sublease for 99 years, less one day</Text>
                    </View>

                    <View style={styles.gridRow}>
                        <Text style={[styles.gridLabel, styles.red]}>
                            {offerData.discount ? `${offerData.discount}%` : '%'} DISCOUNTED LAND PRICE:
                        </Text>
                        <Text style={styles.gridValue}>
                            <Text style={styles.red}>{NAIRA_SIGN}{offerData.totals?.landPrice?.toLocaleString() || 'N/A'}</Text>{' '}
                            per square meter, totaling{' '}
                            <Text style={styles.red}>
                                {NAIRA_SIGN}{offerData.totals?.actualPrice?.toLocaleString() || 'N/A'} (
                                {offerData.totals?.actualAmountInWords || 'N/A'})
                            </Text>{' '}
                            Naira Only
                        </Text>
                    </View>

                    <View style={styles.gridRow}>
                        <Text style={styles.gridLabel}>FEES:</Text>
                        <Text style={styles.gridValue}>
                            5% of the land price, plus VAT, being{' '}
                            <Text style={styles.red}>
                                {NAIRA_SIGN}{offerData.totals?.vatPrice?.toLocaleString() || 'N/A'} (
                                {offerData.totals?.vatAmountInWords || 'N/A'})
                            </Text>{' '}
                            Naira Only including VAT.
                        </Text>
                    </View>

                    <View style={styles.gridRow}>
                        <Text style={styles.gridLabel}>TOTAL PURCHASE PRICE:</Text>
                        <Text style={styles.gridValue}>
                            <Text style={styles.red}>
                                {NAIRA_SIGN}{offerData.totals?.totalPrice?.toLocaleString() || 'N/A'} (
                                {offerData.totals?.totalPriceInWords || 'N/A'})
                            </Text>{' '}
                            Naira Only
                        </Text>
                    </View>

                    <View style={styles.gridRow}>
                        <Text style={styles.gridLabel}>PAYMENT TERMS:</Text>
                        <Text style={[styles.gridValue, { color: '#000000' }]}>
                            Payment shall be made in several installments as outlined in the attached payment schedule.
                        </Text>
                    </View>

                    <View style={styles.gridRow}>
                        <Text style={styles.gridLabel}>ACCOUNT DETAILS:</Text>
                        <View style={styles.gridValue}>
                            <Text style={{ color: '#000000' }}>ACCOUNT NAME: Lagos Lagoon Highway Real Estate Limited</Text>
                            <Text style={{ color: '#000000' }}>BANK NAME: Wema Bank</Text>
                            <Text style={{ color: '#000000' }}>ACCOUNT NUMBER: 0125389950 (Naira)</Text>
                        </View>
                    </View>

                    {/* TERMS */}
                    <View style={styles.section}>
                        <Text style={[styles.bold, { marginBottom: 6 }]}>Other Terms and Conditions:</Text>
                        <View style={styles.ol}>
                            <Text style={styles.li}>
                                1. Only payments made into the above account(s) shall be acknowledged or accepted by
                                LLHLRE.
                            </Text>
                            <Text style={styles.li}>
                                2. In case of default of the payment terms, LLHLRE reserves the right to withdraw or
                                amend the Purchase Price.
                            </Text>
                            <Text style={styles.li}>
                                3. In case of default/refund, 25% of the amount paid shall be forfeited. Balance
                                refunded only after resale.
                            </Text>
                            <Text style={styles.li}>
                                4. The Property is off-plan. Actual plot size may vary (+/-1%).
                            </Text>
                            <Text style={styles.li}>
                                5. Offer is subject to availability at payment time. Allocation issued after first
                                installment.
                            </Text>
                            <Text style={styles.li}>
                                6. All property listings and plot sizes are indicative only. Final sizes and boundaries will be confirmed in the Letter of Allocation issued post-reclamation.
                            </Text>
                            <Text style={styles.li}>
                                7. Properties are sold subject to availability at the time of offer. LLHLRE reserves the right to revise prices at its discretion.
                            </Text>
                            <Text style={styles.li}>
                                8. The buyer shall be responsible for all costs associated with the transfer of title, including but not limited to stamp duties, registration fees, and legal fees.
                            </Text>
                            <Text style={styles.li}>
                                9. The buyer acknowledges that the property is subject to all applicable laws, regulations, and planning permissions. LLHLRE makes no warranty as to the suitability of the property for any particular use.
                            </Text>
                            <Text style={styles.li}>
                                10. This offer is valid for 14 days from the date of this letter. Acceptance must be communicated in writing to LLHLRE within this period.
                            </Text>
                            <Text style={styles.li}>
                                11. The buyer shall not assign, transfer, or otherwise dispose of their interest in this offer without the prior written consent of LLHLRE.
                            </Text>
                            <Text style={styles.li}>
                                12. LLHLRE shall not be liable for any indirect or consequential losses arising from delays in completion, force majeure, or any other circumstances beyond its reasonable control.
                            </Text>
                            <Text style={styles.li}>
                                13. Any disputes arising from this offer shall be resolved in accordance with the laws of the Federal Republic of Nigeria, and the parties agree to submit to the jurisdiction of the courts of Lagos State.
                            </Text>
                            <Text style={styles.li}>
                                14. This offer, together with any attachments, constitutes the entire agreement between the parties and supersedes all prior negotiations, representations, or agreements relating to the subject matter.
                            </Text>
                            <Text style={styles.li}>
                                15. No variation or amendment to this offer shall be valid unless made in writing and signed by both parties.
                            </Text>
                        </View>
                    </View>

                    {/* SIGNATURES */}
                    <View style={styles.signatureRow}>
                        <View style={styles.signatureBlock}>
                            <View style={styles.signatureLine}></View>
                            <Text style={styles.bold}>ABC REALESTATE</Text>
                            <Text style={{ color: '#000000' }}>Authorized Signatory</Text>
                            <Text style={{ color: '#000000' }}>Date: ________________</Text>
                        </View>
                        <View style={styles.signatureBlock}>
                            <View style={styles.signatureLine}></View>
                            <Text style={styles.bold}>CLIENT ACCEPTANCE</Text>
                            <Text style={{ color: '#000000' }}>Signature</Text>
                            <Text style={{ color: '#000000' }}>Date: ________________</Text>
                        </View>
                    </View>
                </View>
            </Page>
        </Document>
    );
};

export default OfferPDF;
