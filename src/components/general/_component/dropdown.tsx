import { PropertyOption } from '@llh/app/(app)/(dashboard)/plots/page';
import { Label } from '@packages/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@packages/select';
import { useState } from 'react';

export default function Dropdown({ property }: { property: PropertyOption }) {
    const defaultValue = {
        phase: '',
        district: '',
        landuse: '',
        density: '',
        preference: '',
        squaremeter: ''
    };
    // console.log({ property });
    const [formValue, setFormValue] = useState(defaultValue);

    return (
        <>
            {Object.keys(property).map((prop, i) => (
                <div className="grid gap-2 w-full max-w-[153px] mb-3 " key={i}>
                    <Label className="text-[rgba(65,70,81,1)]">
                        {prop === 'phase'
                            ? 'Phase 1'
                            : prop === 'district'
                            ? 'District'
                            : prop === 'landuse'
                            ? 'Land Use'
                            : prop === 'density'
                            ? 'Density'
                            : prop === 'preference'
                            ? 'Preference'
                            : 'Square meter'}
                    </Label>
                    <Select
                        onValueChange={(value) => {
                            setFormValue({ ...formValue, [prop]: value });
                        }}
                    >
                        <SelectTrigger className="w-full">
                            <SelectValue
                                placeholder={
                                    prop === 'phase'
                                        ? 'Phase 1'
                                        : prop === 'district'
                                        ? 'District'
                                        : prop === 'landuse'
                                        ? 'Land Use'
                                        : prop === 'density'
                                        ? 'Density'
                                        : prop === 'preference'
                                        ? 'Preference'
                                        : 'Square meter'
                                }
                            />
                        </SelectTrigger>
                        <SelectContent className="w-full">
                            {property[prop].map((data, index) => (
                                <SelectItem key={index} value={data}>
                                    {data}
                                </SelectItem>
                            ))}{' '}
                        </SelectContent>
                    </Select>
                </div>
            ))}
        </>
    );
}
