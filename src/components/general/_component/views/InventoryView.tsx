'use client';

import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { setIDs } from '@llh/redux/slices/plot';
import { useAppDispatch } from '@llh/redux/store';
import { useDeleteDistrictMutation, useGetAllDistrictsQuery, useGetAllPhasesQuery } from '@llh/services/plot';
import { useRouter } from 'next/navigation';
import DistrictCard from '../cards/DistrictCard';
import FilterDropdown from '../FilterDropdown';
import { Filters } from '../types/property';
import { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@packages/ui/dialog';
import { Button } from '@packages/button';
import { IconLoader2 } from '@tabler/icons-react';
import { Phase } from '@llh/types/types';
import { useGetAllPhases } from '@llh/hooks/phases';
import { handlePhaseSelectMapping } from '@llh/utils';

interface InventoryViewProps {
    filters: Filters;
    onFilterChange: (key: keyof Filters, value: string, tab: string) => void;
}

export default function InventoryView({ filters, onFilterChange }: InventoryViewProps) {
    const [deleteDistrict, { isLoading: deleteLoading }] = useDeleteDistrictMutation({});
    const { _data: phasesData } = useGetAllPhases();

    const [phases, setPhases] = useState<Phase[]>([]);
    const [districtToDelete, setDistrictToDelete] = useState<PlotNameSpace.IDistrict | null>(null);

    // console.log({ phases });

    const dispatch = useAppDispatch();
    const {
        data: districtData,
        isLoading: isLoadingDistricts,
        isError: isErrorDistricts,
        isFetching: isFetchDistricts
    } = useGetAllDistrictsQuery({
        phase: filters.phase && filters.phase !== 'All' ? filters.phase : undefined
    });

    const router = useRouter();

    const onDistrictClick = (district: PlotNameSpace.IDistrict) => {
        dispatch(setIDs({ districtId: district.id }));
        router.push(`/plots/${district.name.split(' ').join('-')}`);
    };

    const confirmDelete = async () => {
        if (!districtToDelete) return;
        try {
            await deleteDistrict({ id: districtToDelete.id }).unwrap();
            setDistrictToDelete(null);
        } catch (err) {
            console.error('Failed to delete district', err);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">Districts</h2>
                <div className="w-[200px]">
                    <FilterDropdown
                        value={filters.phase}
                        options={handlePhaseSelectMapping(phasesData)}
                        placeholder="All"
                        onChange={(value) => onFilterChange('phase', value, 'Inventory')}
                        isFilterOptionsString={false}
                    />
                </div>
            </div>

            <div className="">
                <div className="text-4xl font-bold w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {isLoadingDistricts || isFetchDistricts ? (
                        Array.from({ length: 6 }).map((_, index) => (
                            <div key={index} className="animate-pulse bg-gray-200 h-64 rounded-lg"></div>
                        ))
                    ) : isErrorDistricts ? (
                        <div>Error loading districts</div>
                    ) : (
                        districtData?.data?.edges?.map((district) => (
                            <DistrictCard
                                key={district.id}
                                district={district}
                                onClick={() => onDistrictClick(district)}
                                onDelete={() => setDistrictToDelete(district)}
                            />
                        ))
                    )}
                </div>
            </div>

            {/* ✅ Dialog Confirmation for Delete */}
            <Dialog open={!!districtToDelete} onOpenChange={() => setDistrictToDelete(null)}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="text-3xl  font-bold text-center text-gray-900">
                            Delete District
                        </DialogTitle>
                    </DialogHeader>
                    <p className="text-base text-center text-gray-600">
                        Are you sure you want to delete{' '}
                        <span className="font-bold text-xl text-red-600">{districtToDelete?.name}</span>? <br />
                        This action cannot be undone.
                    </p>
                    <DialogFooter className="mt-6 flex justify-end gap-3">
                        <Button
                            variant="outline"
                            onClick={() => setDistrictToDelete(null)}
                            className="px-5 py-2 text-sm"
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={confirmDelete}
                            disabled={deleteLoading}
                            className="bg-red-600 hover:bg-red-700 px-5 py-2 text-sm"
                        >
                            {deleteLoading ? <IconLoader2 className="h-5 w-5 animate-spin" /> : 'Delete'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
