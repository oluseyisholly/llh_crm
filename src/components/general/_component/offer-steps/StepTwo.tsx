'use client';

import { useState } from 'react';
import { ChevronDown, Plus } from 'lucide-react';
import { ILandCost } from '../types/property';
import BackButton from '../../backbutton';
import { useRouter } from 'next/navigation';

export default function OfferStepTwo({ approval }: { approval: string | undefined }) {
    const router = useRouter();
    const [plots, setPlots] = useState<ILandCost[]>([
        { id: 1, landSize: '625sqm', plotQty: 2 },
        { id: 2, landSize: '1000sqm', plotQty: 1 }
    ]);

    const [discount, setDiscount] = useState(0);

    // Price per sqm (you can adjust this based on your pricing)
    const pricePerSqm = 1900;
    const feeRate = 0.05; // 5% fees

    const landSizeOptions = [
        { value: '', label: 'Land Size' },
        { value: '625sqm', label: '625sqm' },
        { value: '1000sqm', label: '1000sqm' },
        { value: '1500sqm', label: '1500sqm' },
        { value: '2000sqm', label: '2000sqm' }
    ];

    const addPlot = () => {
        setPlots([
            ...plots,
            {
                id: Date.now(), // Use timestamp for unique id
                landSize: '',
                plotQty: ''
            }
        ]);
    };

    const updatePlot = (id, field, value) => {
        setPlots(plots.map((plot) => (plot.id === id ? { ...plot, [field]: value } : plot)));
    };

    const calculateTotals = () => {
        const totalSqm = plots.reduce((sum, plot) => {
            if (!plot.landSize || !plot.plotQty) return sum;
            const sqm = parseInt(plot.landSize.replace('sqm', ''));
            return sum + sqm * parseInt(plot.plotQty as string);
        }, 0);

        const landPrice = totalSqm * pricePerSqm;
        const fees = landPrice * feeRate;
        const discountAmount = landPrice * (discount / 100);
        const totalPrice = landPrice + fees - discountAmount;

        return {
            totalSqm,
            landPrice,
            fees,
            discountAmount,
            totalPrice
        };
    };

    const totals = calculateTotals();

    const formatPrice = (price) => {
        return new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN',
            minimumFractionDigits: 0
        })
            .format(price)
            .replace('NGN', 'N');
    };

    const handleSubmit = () => {
        console.log({ totals });
        // dispatch(updateFormData(formValue));
        const url = approval ? `/plots/create-offer/step-2?approval=1` : `/plots/create-offer/step-3`;
        router.push(url);
    };

    return (
        <div className="px-10">
            <BackButton isArrow={true} title="Offer Details" isBadge={false} />

            {/* Header */}
            <div className="mt-9  pb-2 mb-6">
                <h2 className="text-lg font-medium text-gray-800">{`${
                    approval ? '1 / 2 : Offer Details' : '2 / 3 : Offer Details'
                }`}</h2>
            </div>

            {/* Plot Selection */}
            <div className="space-y-4 mb-6 w-full max-w-[800px]">
                {plots.map((plot, index) => (
                    <div key={plot.id} className="grid grid-cols-2 gap-4">
                        {/* Land Size Dropdown */}
                        <div className="relative">
                            <select
                                value={plot.landSize}
                                onChange={(e) => updatePlot(plot.id, 'landSize', e.target.value)}
                                className="w-full h-14 px-4 pt-6 pb-2 border border-gray-300 rounded-md bg-white appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent peer"
                            >
                                {landSizeOptions.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.value ? option.label : ''}
                                    </option>
                                ))}
                            </select>
                            <label
                                className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                    plot.landSize
                                        ? 'top-2 text-xs text-gray-600'
                                        : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gray-600'
                                }`}
                            >
                                Land Size
                            </label>
                            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                        </div>

                        {/* Plot Quantity */}
                        <div className="relative">
                            <input
                                type="number"
                                min="1"
                                value={plot.plotQty}
                                onChange={(e) => updatePlot(plot.id, 'plotQty', e.target.value)}
                                className="w-full h-14 px-4 pt-6 pb-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent peer"
                                placeholder=""
                            />
                            <label
                                className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                    plot.plotQty
                                        ? 'top-2 text-xs text-gray-600'
                                        : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gray-600'
                                }`}
                            >
                                Plot plotQty
                            </label>
                        </div>
                    </div>
                ))}

                {/* Add Plot Button */}
                <button
                    onClick={addPlot}
                    className="flex items-center gap-2 text-cyan-600 font-medium hover:text-cyan-700 transition-colors mt-8 mb-10"
                >
                    <Plus className="h-4 w-4" />
                    Add Plot
                </button>
            </div>

            {/* Discount Field */}
            <div className="border-t border-b">
                <div className="relative my-10 w-full max-w-[400px]">
                    <input
                        type="number"
                        min="0"
                        max="100"
                        value={discount || ''}
                        onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
                        className="w-full h-14 px-4 pt-6 pb-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent peer"
                        placeholder=""
                    />
                    <label
                        className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                            discount
                                ? 'top-2 text-xs text-gray-600'
                                : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gray-600'
                        }`}
                    >
                        Discount
                    </label>
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">%</span>
                </div>
            </div>

            {/* Summary Section */}
            <div className="bg-white rounded-lg p-4 space-y-4 mb-8 shadow-sm w-full max-w-[400px]">
                <div className="flex justify-between py-2">
                    <span className="text-gray-600">Total sqm</span>
                    <span className="font-medium">{totals.totalSqm}sqm</span>
                </div>

                <div className="flex justify-between py-2">
                    <span className="text-gray-600">Land Price</span>
                    <span className="font-medium">{formatPrice(totals.landPrice)}</span>
                </div>

                <div className="flex justify-between py-2">
                    <span className="text-gray-600">Fees (5% Including VAT)</span>
                    <span className="font-medium">{formatPrice(totals.fees)}</span>
                </div>

                <div className="flex justify-between py-2">
                    <span className="text-gray-600">Discount</span>
                    <span className="font-medium">
                        {discount > 0 ? `-${formatPrice(totals.discountAmount)}` : 'N0'}
                    </span>
                </div>

                <div className="border-t pt-4">
                    <div className="flex justify-between">
                        <span className="text-gray-800 font-medium">Total Purchase Price:</span>
                        <span className="font-bold text-lg">{formatPrice(totals.totalPrice)}</span>
                    </div>
                </div>
            </div>

            {/* Continue Button */}
            <button
                onClick={handleSubmit}
                className="hover:opacity-80 cursor-pointer w-40 bg-Green_primary text-[18px] py-2 mt-20 rounded-[5px] text-white"
            >
                Continue
            </button>
        </div>
    );
}
