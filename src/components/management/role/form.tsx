'use client';

import { Input, Textarea } from '@packages/ui';
import { LLHSelect } from '@packages/ui/select-new';
import React, { useEffect, useState } from 'react';
import { useGetAllPermissions } from '@llh/hooks/role/api';
import PermissionComponent, { Permissions } from './permissionElement';
import { CustomButton } from '@llh/components/general/_component/CustomButton';
import useFormData from '@llh/hooks/useFormData';
import useCreateUpdateRole from '@llh/hooks/role/api/useCreateUpdateRole';
import { RoleRequest } from '@llh/_shared/namespace/role';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const DEFAULT_DEPARTMENTS = [
    { value: 'Sales', label: 'Sales' },
    { value: 'Projects', label: 'Projects' },
    { value: 'Finance', label: 'Finance' },
    { value: 'HR', label: 'HR' },
    { value: 'Legal', label: 'Legal' },
    { value: 'Executive', label: 'Executive' }
];

const Form = ({ _data }) => {
    console.log(_data);

    const initialState = {
        description: '',
        name: '',
        department: '',
        permission: []
    };

    // Load custom departments from localStorage or use defaults
    const [departments, setDepartments] = useState(() => {
        if (typeof window !== 'undefined') {
            const stored = localStorage.getItem('llh-custom-departments');
            if (stored) {
                try {
                    const custom = JSON.parse(stored);
                    return [...DEFAULT_DEPARTMENTS, ...custom];
                } catch {
                    return DEFAULT_DEPARTMENTS;
                }
            }
        }
        return DEFAULT_DEPARTMENTS;
    });

    const [newDepartmentName, setNewDepartmentName] = useState('');

    const { data, isLoading } = useGetAllPermissions();
    const { handleChange, formData, setFormData } = useFormData<RoleRequest>({
        initialState: _data ? _data : initialState
    });
    const { handleCreateRole, isCreateLoading } = useCreateUpdateRole({ formData, isUpdate: !!_data });

    useEffect(() => {
        const result = (_data ? _data.permission : data) || [];
        setFormData({ ...formData, permission: result });
    }, [isLoading]);

    const handleCheckChange = (key: string, value: boolean, index: number) => {
        setFormData((initial) => {
            const newInitial = [...initial.permission];

            // clone the object at index
            const updatedItem = { ...newInitial[index] };

            // clone the permissions object
            updatedItem.permissions = { ...updatedItem.permissions };

            // toggle the value
            updatedItem.permissions[key] = !value;

            // put the updated item back
            newInitial[index] = updatedItem;

            return { ...initial, permission: newInitial };
        });
    };

    const handleDepartmentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setFormData({ ...formData, department: e.target.value });
    };

    const handleAddNewDepartment = () => {
        if (newDepartmentName.trim()) {
            // Check if department already exists
            if (departments.some(d => d.value.toLowerCase() === newDepartmentName.trim().toLowerCase())) {
                toast.error('Department already exists');
                return;
            }

            const newDept = { value: newDepartmentName.trim(), label: newDepartmentName.trim() };
            const updatedDepartments = [...departments, newDept];
            setDepartments(updatedDepartments);
            
            // Save custom departments to localStorage
            const customDepts = updatedDepartments.filter(
                dept => !DEFAULT_DEPARTMENTS.some(d => d.value === dept.value)
            );
            if (typeof window !== 'undefined') {
                localStorage.setItem('llh-custom-departments', JSON.stringify(customDepts));
            }
            
            // Set the new department as selected
            setFormData({ ...formData, department: newDepartmentName.trim() });
            setNewDepartmentName('');
            toast.success('Department added successfully');
        }
    };

    const handleDeleteDepartment = () => {
        if (!formData.department) {
            toast.error('No department selected');
            return;
        }

        // Check if it's a default department
        const isDefault = DEFAULT_DEPARTMENTS.some(d => d.value === formData.department);
        if (isDefault) {
            toast.error('Cannot delete default departments');
            return;
        }

        // Remove the department
        const updatedDepartments = departments.filter(d => d.value !== formData.department);
        setDepartments(updatedDepartments);
        
        // Update localStorage
        const customDepts = updatedDepartments.filter(
            dept => !DEFAULT_DEPARTMENTS.some(d => d.value === dept.value)
        );
        if (typeof window !== 'undefined') {
            localStorage.setItem('llh-custom-departments', JSON.stringify(customDepts));
        }
        
        // Clear the selected department
        setFormData({ ...formData, department: '' });
        toast.success('Department deleted successfully');
    };

    const isCustomDepartment = formData.department && !DEFAULT_DEPARTMENTS.some(d => d.value === formData.department);

    return (
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-[16px] pb-[10px]`}>
            <div className="flex flex-col gap-[24px] justify-between h-full w-full md:max-w-[400px]">
                <div className="flex flex-col gap-[24px]">
                    <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder=" Name"
                        label="Name"
                        className="space-y-2 w-full"
                    />
                    <div className="space-y-2 w-full">
                        <div className="flex flex-col sm:flex-row gap-2 items-end">
                            <div className="flex-1 w-full">
                                <LLHSelect
                                    label="Department"
                                    name="department"
                                    onChange={handleDepartmentChange}
                                    value={formData.department || ''}
                                    className="space-y-2 w-full"
                                    options={departments}
                                />
                            </div>
                            {isCustomDepartment && (
                                <CustomButton
                                    variant="outline"
                                    onClick={handleDeleteDepartment}
                                    className="mb-0 w-full sm:w-auto"
                                    title="Delete selected department"
                                >
                                    <Trash2 className="w-4 h-4 text-red-500" />
                                </CustomButton>
                            )}
                        </div>
                        <div className="flex flex-col sm:flex-row gap-2 items-end">
                            <Input
                                type="text"
                                name="newDepartment"
                                value={newDepartmentName}
                                onChange={(e) => setNewDepartmentName(e.target.value)}
                                placeholder="Enter new department name"
                                label="Add New Department"
                                className="flex-1 w-full"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        handleAddNewDepartment();
                                    }
                                }}
                            />
                            <CustomButton
                                variant="primary"
                                onClick={handleAddNewDepartment}
                                disabled={!newDepartmentName.trim()}
                                className="mb-0 w-full sm:w-auto"
                            >
                                Add
                            </CustomButton>
                        </div>
                    </div>
                    <Textarea
                        label="Description"
                        value={formData.description}
                        onChange={handleChange}
                        className="space-y-2 w-full"
                        name="description"
                    />
                </div>
                <CustomButton
                    disabled={isCreateLoading || isLoading}
                    className=""
                    variant={'primary'}
                    onClick={() => handleCreateRole()}
                >
                    {_data ? 'Update Role' : 'Add Role'}
                </CustomButton>
            </div>
            <PermissionComponent
                data={formData.permission}
                handleCheckChange={handleCheckChange}
                isLoading={isLoading}
            />
            <div></div>
        </div>
    );
};

export default Form;
