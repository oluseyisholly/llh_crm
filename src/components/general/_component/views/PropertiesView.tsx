'use client';
import React from 'react';
import { Property, Filters } from '../types/property';
import FilterDropdown from '../FilterDropdown';
import PropertyCard from '../cards/PropertyCard';
import Pagination from '../Pagination';
import { useAppSelector } from '@llh/redux/store';
import { useGetAllSubDistrictsQuery } from '@llh/services';

interface PropertiesViewProps {
    properties: Property[];
    filters: Filters;
    currentPage: number;
    itemsPerPage: number;
    onFilterChange: (key: keyof Filters, value: string, tab: string) => void;
    onPageChange: (page: number) => void;
}

export default function PropertiesView({
    properties,
    filters,
    currentPage,
    itemsPerPage,
    onFilterChange,
    onPageChange
}: PropertiesViewProps) {
    const getFilteredProperties = () => {
        let filtered = properties;

        if (filters.district) {
            filtered = filtered.filter((p) => p.district === filters.district);
        }
        if (filters.landUse) {
            filtered = filtered.filter((p) => p.landUse === filters.landUse);
        }
        if (filters.density) {
            filtered = filtered.filter((p) => p.density === filters.density);
        }
        if (filters.preference) {
            filtered = filtered.filter((p) => p.preference === filters.preference);
        }

        return filtered;
    };

    const filteredProperties = getFilteredProperties();
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedProperties = filteredProperties.slice(startIndex, startIndex + itemsPerPage);
    const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);

    return (
        <div className="space-y-6">
            {/* Filters */}
            <div className="flex gap-4 items-center">
                <FilterDropdown
                    value={filters.phase}
                    options={['Phase 1', 'Phase 2', 'Phase 3']}
                    placeholder="All"
                    onChange={(value) => onFilterChange('phase', value, 'Properties')}
                />
                <FilterDropdown
                    value={filters.district as string}
                    options={['Ikoyi Central', 'Community Hub', 'Town Greens', 'Marina Creek']}
                    placeholder="All"
                    onChange={(value) => onFilterChange('district', value, 'Properties')}
                />
                <FilterDropdown
                    value={filters.landUse}
                    options={['Office', 'Residential', 'Hotel', 'Retail', 'Townhouses']}
                    placeholder="All"
                    onChange={(value) => onFilterChange('landUse', value, 'Properties')}
                />
                <FilterDropdown
                    value={filters.density}
                    options={['High', 'Medium', 'Low']}
                    placeholder="All"
                    onChange={(value) => onFilterChange('density', value, 'Properties')}
                />
                <FilterDropdown
                    value={filters.preference}
                    options={['Standard', 'Lagoon View', 'Park View', 'Waterfront']}
                    placeholder="All"
                    onChange={(value) => onFilterChange('preference', value, 'Properties')}
                />
            </div>

            {/* Properties Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {paginatedProperties.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                ))}
            </div>

            {/* Results Info */}
            <div className="text-sm text-gray-600">
                Showing {startIndex + 1} of {filteredProperties.length} result
                {filteredProperties.length !== 1 ? 's' : ''}
            </div>

            {/* Pagination */}
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={onPageChange} />
        </div>
    );
}
