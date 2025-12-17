import { Label } from '@/packages/label';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/packages/select';
import { useMemo } from 'react';

type PlotQueryParams = {
    phase: string;
    district: string;
    landUse: string;
    density: string;
    sizeSqm: number;
    landPreference: string;
};

type PropertyKey = 'phase' | 'district' | 'landUse' | 'density' | 'landPreference' | 'sizeSqm';

const queryKeyMap: Record<PropertyKey, keyof PlotQueryParams> = {
    phase: 'phase',
    district: 'district',
    landUse: 'landUse',
    density: 'density',
    landPreference: 'landPreference',
    sizeSqm: 'sizeSqm'
};

const prettyLabel: Record<PropertyKey, string> = {
    phase: 'Phase',
    district: 'District',
    landUse: 'Property Type',
    density: 'Density',
    landPreference: 'Amenities',
    sizeSqm: 'Square meter'
};

type DropdownProps = {
    propertyKey: PropertyKey;
    options: Array<string | number>;
    currentPlotData: string | number;
    filters: PlotQueryParams;
    onFiltersChange: (next: PlotQueryParams) => void; // typically parent setFilters
    disabled?: boolean;
};

export default function Dropdown({
    propertyKey,
    options,
    filters,
    onFiltersChange,
    disabled,
    currentPlotData
}: DropdownProps) {
    const qKey = queryKeyMap[propertyKey];
    // console.log({ currentPlotData });
    // Current value as string for shadcn <Select>
    const currentStr = useMemo(() => {
        const v = filters[qKey] as unknown as string | number;
        if (typeof v === 'number') return v === 0 ? '' : String(v);
        return v || '';
    }, [filters, qKey]);

    return (
        <div className="grid gap-2 w-full max-w-[153px] mb-3">
            <Label className="text-[rgba(65,70,81,1)]">{prettyLabel[propertyKey]}</Label>

            <Select
                disabled={disabled}
                value={String(currentPlotData) || currentStr || undefined}
                onValueChange={(value) => {
                    const nextVal = propertyKey === 'sizeSqm' ? Number(value) : value;
                    onFiltersChange({
                        ...filters,
                        [qKey]: nextVal as PlotQueryParams[typeof qKey]
                    });
                }}
            >
                <SelectTrigger className="w-full">
                    <SelectValue placeholder={prettyLabel[propertyKey]} />
                </SelectTrigger>

                <SelectContent className="w-full">
                    {options.map((opt) => {
                        const val = String(opt);
                        return (
                            <SelectItem key={val} value={val}>
                                {val}
                            </SelectItem>
                        );
                    })}
                </SelectContent>
            </Select>
        </div>
    );
}
