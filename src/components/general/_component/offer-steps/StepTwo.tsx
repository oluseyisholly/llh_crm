'use client';

import { updateOffer } from '@llh/redux/slices/plot';
import { useAppDispatch, useAppSelector } from '@llh/redux/store';
import { Input } from '@packages/input';
import { ChevronDown, Plus, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import BackButton from '../../backbutton';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { map } from 'lodash';
import { formatNumber } from '@llh/utils';

// interface PlotEntry {
//     id: string;
//     landSize: string;
//     plotQuantity: number;
// }

export default function OfferStepTwo({ approval }: { approval: string | undefined }) {
    const router = useRouter();
    const offerData = useAppSelector((state) => state.plot.offerResponse);
    const lastResponse = useAppSelector((state) => state.plot.lastResponse) as PlotNameSpace.ISubDistrict | undefined;
    const pricePerSqm = lastResponse?.pricePerSqm;
    const plotType = lastResponse?.plotType;
    const [discount, setDiscount] = useState(Number(offerData?.discountAdded) || 0);
    const dispatch = useAppDispatch();

    console.log(offerData?.plotDetails);

    const landSizeOptions = (plotType || []).map((item) => ({ value: item, label: item }));
    const initialPlots: plotDetailsWithId[] = [
        {
            id: Date.now().toString(),
            sqmType: Array.isArray(plotType) && plotType.length > 0 ? String(plotType[0]) : '',
            numberOfPlots: 1
        }
    ];

    const existingPlots = (offerData?.plotDetails || []).map(({ numberOfPlots, sqmType }, index) => ({
        id: String(index),
        sqmType,
        numberOfPlots
    }));

    // console.log('steppppppppppp: ', offerData);
    type plotDetailsWithId = { numberOfPlots: number | undefined; sqmType: string } & { id: number | string };
    // Initialize plots with unique IDs
    const [plots, setPlots] = useState<plotDetailsWithId[]>(existingPlots.length > 0 ? existingPlots : initialPlots);

    const feeRate = 0.05; // 5% fees

    const addPlot = () => {
        setPlots([
            ...plots,
            {
                id: Date.now() + Math.random(), // Unique ID using timestamp + random
                numberOfPlots: undefined,
                sqmType: ''
            }
        ]);
    };

    // Fixed update function to use the correct field names
    const updatePlot = (id: number, field: string, value: any) => {
        setPlots(plots.map((plot) => (plot.id === id ? { ...plot, [field]: value } : plot)));
    };

    // Function to remove a plot
    const removePlot = (id: number) => {
        if (plots.length <= 1) return; // Don't remove the last plot
        setPlots(plots.filter((plot) => plot.id !== id));
    };

    const calculateTotals = () => {
        console.log(plots);

        const totalSqm = plots.reduce((sum, plot) => {
            if (!plot.sqmType || !plot.numberOfPlots) return sum;
            const sqm = parseInt(plot.sqmType.replace('sqm', ''));
            return sum + sqm * plot.numberOfPlots;
        }, 0);

        const landPrice = totalSqm * ((offerData?.pricePerSqm as number) || (pricePerSqm as number));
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

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN',
            minimumFractionDigits: 0
        })
            .format(price)
            .replace('NGN', 'N');
    };

    const getPlotDetailsWithoutId = (): { numberOfPlots: number | undefined; sqmType: string }[] => {
        return plots.map(({ id, ...rest }) => rest);
    };

    const handleSubmit = () => {
        // console.log({ totals });
        const plotDetails = getPlotDetailsWithoutId();
        const totalSqm = plots.reduce((sum, plot) => {
            if (!plot.sqmType || !plot.numberOfPlots) return sum;
            const sqm = parseInt(plot.sqmType.replace('sqm', ''));
            return sum + sqm * plot.numberOfPlots;
        }, 0);

        const numberOfPlots = plotDetails.reduce((acc, details) => acc + (details.numberOfPlots as number), 0);
        // console.log({ numberOfPlots });
        dispatch(
            updateOffer({
                plotDetails: plotDetails,
                totalSizeSqm: totalSqm,
                discountAdded: discount,
                totalPurchasedPrice: totals.totalPrice,
                numberOfPlots
            })
        );
        toast.success('Your offer details have been saved!');
        console.log(approval);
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
                {plots.map((plot, i) => (
                    <div key={plot.id} className="grid grid-cols-3 gap-4 items-center">
                        {/* Land Size Dropdown */}
                        <div className="relative col-span-1">
                            <select
                                value={plot.sqmType}
                                onChange={(e) => updatePlot(plot.id as number, 'sqmType', e.target.value)}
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
                                    plot.sqmType
                                        ? 'top-2 text-xs text-gray-600'
                                        : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gray-600'
                                }`}
                            >
                                Plot Size
                            </label>
                            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                        </div>

                        {/* Plot Quantity */}
                        <div className="relative col-span-1">
                            {/* <input
                                type="number"
                                min="1"
                                value={plot.numberOfPlots as number}
                                onChange={(e) =>
                                    updatePlot(plot.id as number, 'numberOfPlots', parseInt(e.target.value) || 0)
                                }
                                className="w-full h-14 px-4 pt-6 pb-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent peer"
                                placeholder=""
                            />
                            <label
                                className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                    plot.numberOfPlots
                                        ? 'top-2 text-xs text-gray-600'
                                        : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gray-600'
                                }`}
                            >
                                Number of Plots
                            </label> */}
                            <div className=" relative">
                                <Input
                                    value={plot.numberOfPlots?.toLocaleString() || ''}
                                    onChange={(e) => {
                                        // Remove commas and other non-digit characters
                                        const cleanValue = e.target.value.replace(/[^\d]/g, '');

                                        // Only update if it's a valid number or empty string
                                        if (cleanValue === '' || !isNaN(Number(cleanValue))) {
                                            updatePlot(
                                                plot.id as number,
                                                'numberOfPlots',
                                                cleanValue === '' ? undefined : parseInt(cleanValue)
                                            );
                                            // setFormValue({
                                            //     ...formValue,
                                            //     pricePerSqm: cleanValue === '' ? undefined : parseInt(cleanValue, 10)
                                            // });
                                        }
                                    }}
                                    className="w-full py-[23px] placeholder:text-[#979da6]"
                                    type="text"
                                />
                                <label
                                    className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                        plot.numberOfPlots
                                            ? 'top-1 text-xs text-gray-400'
                                            : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gray-600'
                                    }`}
                                >
                                    Number of Plots
                                </label>
                            </div>
                        </div>

                        {/* Delete Button (only show if more than one plot exists) */}
                        {plots.length > 1 && (
                            <div className="col-span-1 flex justify-center">
                                <button
                                    onClick={() => removePlot(plot.id as number)}
                                    className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-100 transition-colors"
                                    title="Remove plot"
                                >
                                    <Trash2 className="h-5 w-5" />
                                </button>
                            </div>
                        )}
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

            {/* Rest of the component remains the same */}
            {/* Discount Field */}
            <div className="border-t border-b">
                <div className="relative my-10 w-full max-w-[400px]">
                    <input
                        type="number"
                        min="0"
                        max="100"
                        value={discount || ''}
                        onChange={(e) => {
                            let value = Number(e.target.value);

                            if (Number.isNaN(value)) return;

                            // Clamp value between 0 and 100
                            if (value < 0) value = 0;
                            if (value > 100) value = 100;

                            setDiscount(value);
                        }}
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
                    <span className="font-medium">{formatNumber(totals.totalSqm)} sqm</span>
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
                        {discount > 0 ? `- ${formatPrice(totals.discountAmount)}` : '₦0'}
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
                CONTINUE
            </button>
        </div>
    );
}
