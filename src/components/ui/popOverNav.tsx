import { StepType } from '@reactour/tour';
import { SetStateAction, Dispatch } from 'react';

export const popOverVav = ({
    setCurrentStep,
    currentStep,
    steps,
    setIsOpen
}: {
    setCurrentStep: Dispatch<SetStateAction<number>>;
    currentStep: number;
    steps: StepType[];
    setIsOpen: Dispatch<SetStateAction<boolean>>;
}) => {
    const stepsLength = steps.length;

    return (
        <div className="flex justify-between items-center mt-4 gap-2">
            {/* Previous */}
            <button
                onClick={() => setCurrentStep((prev) => Math.max(prev - 1, 0))}
                disabled={currentStep === 0}
                className={`px-4 py-2 rounded-lg text-white text-sm font-medium ${
                    currentStep === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-gray-900 hover:bg-gray-800'
                }`}
            >
                Previous
            </button>

            <div className="flex gap-2">
                {/* Skip */}
                <button
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-2 rounded-lg text-gray-900 bg-gray-200 text-sm font-medium hover:bg-gray-300"
                >
                    Skip
                </button>

                {/* Next / Finish */}
                <button
                    onClick={() => {
                        if (currentStep === stepsLength - 1) {
                            setIsOpen(false); // Finish closes the tour
                        } else {
                            setCurrentStep((prev) => prev + 1);
                        }
                    }}
                    className={`px-4 py-2 rounded-lg text-white text-sm font-medium ${
                        currentStep === stepsLength - 1
                            ? 'bg-green-600 hover:bg-green-500'
                            : 'bg-[#008080] hover:bg-[#006666]'
                    }`}
                >
                    {currentStep === stepsLength - 1 ? 'Finish' : 'Next'}
                </button>
            </div>
        </div>
    );
};
