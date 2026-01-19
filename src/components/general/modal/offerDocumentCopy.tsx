// src/pdf/OfferPDF.tsx
import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

interface OfferPDFProps {
    offerData: any;
}

// Use "N" instead of naira sign
const NAIRA_SIGN = 'N';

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
                                1. Only payments made into the above account(s) shall be acknowledged or accepted by LLHLRE as payment towards the Total Purchase Price for the Property.
                            </Text>
                            <Text style={styles.li}>
                                2. In the event of a default of the payment terms at any time, LLHLRE reserves the right to withdraw the offer or amend the purchase price and payment terms, at its discretion.
                            </Text>
                            <Text style={styles.li}>
                                3. In the event of a default, or upon receipt of an application for a refund, an amount not less than 25% of the total amount paid at the time of request/default shall be retained by LLHLRE. The balance shall be refunded to you only after a RE-SALE of the plot by LLHLRE.
                            </Text>
                            <Text style={styles.li}>
                                4. The Property is being purchased off plan, pending the completion of the development, and the actual plot size of the Property may vary marginally (+/-1%) from the sizes quoted in this Letter of Offer.
                            </Text>
                            <Text style={styles.li}>
                                5. This offer is subject to availability of the Property at the time of payment. Upon receipt of the first instalment of the Total Purchase Price, LLHLRE shall provide you with a Provisional Letter of Allocation.
                            </Text>
                            <Text style={styles.li}>
                                6. Upon receipt of 100% of the Total Purchase Price, LLHLRE shall forward to you the Contract of Sale, Final Letter of Allocation, Deed of Sublease; Facility Management Agreement, and Development Manual.
                            </Text>
                            <Text style={styles.li}>
                                7. Fees for the Property cover the costs and expenses of legal contracts drafting and engrossment, agency, survey, and other administrative costs, and are exclusive of VAT. The fees shall be paid pro rata with each payment instalment.
                            </Text>
                            <Text style={styles.li}>
                                8. Upon execution of the Deed of Sublease, you shall submit the building designs for LLHLRE&apos;s approval within 12 months, and must commence construction within 24 months from the date of execution of the Deed of Sublease by the Assignor.
                            </Text>
                            <Text style={styles.li}>
                                9. In the event of your default in the agreed payment terms or breach of any material terms, prior to cancellation, a notice of default shall be issued to you and a 21-day grace period allowed to cure the default. Late payment shall attract interest on the amount due at LLHLRE&apos;s bank&apos;s prevailing interest rate until the default is remedied.
                            </Text>
                            <Text style={styles.li}>
                                10. Each payment made shall first be allocated to the discharge of any interest for delays in payment of the Total Purchase Price or of any other payment due under this Agreement, and thereafter towards the payment of the Total Purchase Price or other applicable payment due under this Agreement.
                            </Text>
                            <Text style={styles.li}>
                                11. In the event that there is a conflict between this Letter and the Deed of Sublease, the provisions of the Deed of Sublease shall prevail.
                            </Text>
                            <Text style={styles.li}>
                                12. A KYC Form is attached to this Letter, which must be completed in full, signed and returned along with the signed copy of this Letter. The name stated on the KYC Form shall be noted on the Allocation Letter, Contract of Sale, and Deed of Sublease and cannot be amended without the written consent of LLHLRE.
                            </Text>
                            <Text style={styles.li}>
                                13. Change of use of the land purchased is not permissible except with LLHLRE&apos;s written consent.
                            </Text>
                            <Text style={styles.li}>
                                14. You shall not resell the land within 5 years of the date of acceptance of this offer, which shall be the date of the payment of the first instalment (locked-in period). If the Buyer is a company, LLHLRE should be notified in writing of any change in its majority shareholding during the locked-in period.  Transfers to legally authorized heirs pursuant to a will or grant of probate during the locked-in period are permitted otherwise, the consent of LLHLRE shall be obtained in writing, such consent not to be unreasonably withheld.
                            </Text>
                            <Text style={styles.li}>
                                15. You shall perform and observe the covenants, terms, and conditions in LLHLRE&apos;s Certificate of Occupancy, the Deed of Sublease, Facility Management Agreement, and Development Manual following their respective execution by LLHLRE.
                            </Text>
                            <Text style={styles.li}>
                                16. LLHLRE may be liable to disclose the transaction herein to regulatory authorities pursuant to existing regulations and any governmental, judicial, or administrative order.
                            </Text>
                            <Text style={styles.li}>
                                17. Please note that any payment made by you towards the Total Purchase Price shall be deemed acceptance of the terms and conditions of this Letter.
                            </Text>
                            <Text style={styles.li}>
                                18. The terms and conditions in this Letter supersede all prior oral or written offers, proposals, and communications between you, your Agent, and LLHLRE, and LLHLRE has the right to amend same if not accepted within 7 days from the date of this letter.
                            </Text>
                            <Text style={styles.li}>
                                19. The Buyer warrants that the monies for any payment hereunder (including the receipt of payment of any monies from third parties on behalf of the Buyer), originate from clean funds and are not or could not reasonably be considered to be the subject matter of any criminal conduct, money laundering or proceeds from any terrorism financing.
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
