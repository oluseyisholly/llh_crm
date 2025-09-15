import {
    useCreatePhaseMutation,
    useDeletePhaseMutation,
    useGetAllPhasesQuery,
    useUpdatePhaseMutation
} from '@llh/services';
import { Phase } from '@llh/types/types';
import { Button } from '@packages/button';
import { IconLoader2 } from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import BackButton from '../../backbutton';

import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@packages/ui/dialog';
import { useAppSelector } from '@llh/redux/store';
import { actionKeys, findAction, ModuleKeys } from '@llh/utils/permissions';

// ... keep your imports and mutations as before

const PhaseComponent = () => {
    const { data, isLoading, isError, isFetching, refetch } = useGetAllPhasesQuery({});
    const [createPhase, { isLoading: isLoadingPhase }] = useCreatePhaseMutation();
    const [updatePhase, { isLoading: isLoadingPhaseUpdate }] = useUpdatePhaseMutation();
    const [deletePhase, { isLoading: isLoadingDeleteUpdate }] = useDeletePhaseMutation();

    console.log({ data });
    const [phases, setPhases] = useState<Phase[]>([]);
    const [isAddingPhase, setIsAddingPhase] = useState(false);
    const [newPhaseTitle, setNewPhaseTitle] = useState('');
    const [editingPhaseTitle, setEditingPhaseTitle] = useState('');
    const permissionData = useAppSelector((state) => state.permission);

    // const canCreateAdmin = findAction(ModuleKeys.admin, actionKeys.canCreate, permissionData);
    const canUpdateAdmin = findAction(ModuleKeys.admin, actionKeys.canUpdate, permissionData);
    const canDeleteAdmin = findAction(ModuleKeys.admin, actionKeys.canDelete, permissionData);

    // 🔹 state for modal
    const [phaseToDelete, setPhaseToDelete] = useState<Phase | null>(null);

    useEffect(() => {
        if (!isLoading && data) {
            setPhases(data.data.edges.map((p: any) => ({ ...p, isEditing: false })));
        }
    }, [data, isLoading]);

    const handleAddPhase = () => {
        setIsAddingPhase(true);
        setNewPhaseTitle(`Phase ${phases.length + 1}`);
    };

    const handleSaveNewPhase = async () => {
        if (newPhaseTitle.trim()) {
            try {
                await createPhase({ title: newPhaseTitle.trim() }).unwrap();
                toast.success('Phase successfully created!');
                setIsAddingPhase(false);
                setNewPhaseTitle('');
                refetch();
            } catch (error) {
                toast.error('Error creating phase');
                console.error('Error creating phase:', error);
            }
        }
    };

    // 🔹 Open modal instead of deleting immediately
    const confirmDeletePhase = (phase: Phase) => {
        setPhaseToDelete(phase);
    };

    // 🔹 Proceed with delete after confirm
    const handleConfirmDelete = async () => {
        if (!phaseToDelete) return;
        try {
            await deletePhase({ id: phaseToDelete.id }).unwrap();
            toast.success('Phase successfully deleted!');
            setPhaseToDelete(null);
            refetch();
        } catch (error) {
            toast.error('Error deleting phase');
            console.error('Error deleting phase:', error);
        }
    };

    const handleEditPhase = (id: string) => {
        const phase = phases.find((p) => p.id === id);
        if (phase) {
            setEditingPhaseTitle(phase.title);
            setPhases(phases.map((p) => (p.id === id ? { ...p, isEditing: true } : { ...p, isEditing: false })));
        }
    };

    const handleSaveEdit = async (id: string) => {
        if (editingPhaseTitle.trim()) {
            try {
                await updatePhase({ id, title: editingPhaseTitle.trim() }).unwrap();
                toast.success('Phase successfully updated!');
                setEditingPhaseTitle('');
                setPhases(phases.map((p) => ({ ...p, isEditing: false })));
                refetch();
            } catch (error) {
                toast.error('Error updating phase');
                console.error('Error updating phase:', error);
            }
        }
    };

    const handleDiscardEdit = (id: string) => {
        setPhases(phases.map((p) => (p.id === id ? { ...p, isEditing: false } : p)));
        setEditingPhaseTitle('');
    };

    const handleCancelNewPhase = () => {
        setIsAddingPhase(false);
        setNewPhaseTitle('');
    };

    return (
        <section className="h-screen px-[5px]  lg:px-[40px]">
            <BackButton isArrow={true} title="Manage Phase" isBadge={false} />
            <div className="mt-9 w-full shadow bg-white p-10 rounded-2xl">
                <div className="flex justify-between items-center mb-6">
                    <p className="font-semibold text-2xl">Phases</p>
                    <Button
                        onClick={handleAddPhase}
                        className="bg-[#008080] max-w-[172px] py-7 text-xl hover:bg-[#006666]"
                        disabled={isLoadingPhase}
                    >
                        Add Phase
                    </Button>
                </div>

                <p className="text-sm mb-4 font-medium text-gray-600">Phase Title</p>

                {isLoading || (isFetching && <IconLoader2 className="mr-2 h-10 w-10 animate-spin" />)}
                {isError && <p className="text-red-500">Failed to load phases.</p>}

                <div className="space-y-4">
                    {/* Existing Phases */}
                    {[...phases]
                        .sort((a, b) => {
                            // Extract the number from the title, fallback to 0 if not found
                            const numA = parseInt(a.title.match(/\d+/)?.[0] || '0', 10);
                            const numB = parseInt(b.title.match(/\d+/)?.[0] || '0', 10);
                            return numA - numB;
                        })
                        .map((phase) => (
                            <div
                                key={phase.id}
                                className="flex justify-between items-center py-3 px-4 border rounded-lg hover:bg-gray-50 transition"
                            >
                                {phase.isEditing ? (
                                    <div className="flex items-center gap-4 flex-1">
                                        <input
                                            type="text"
                                            value={editingPhaseTitle}
                                            onChange={(e) => setEditingPhaseTitle(e.target.value)}
                                            className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#008080] focus:border-transparent"
                                            autoFocus
                                        />
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleSaveEdit(phase.id)}
                                                className="text-[#008080] text-sm font-medium hover:text-[#006666]"
                                                disabled={isLoadingPhaseUpdate}
                                            >
                                                {isLoadingPhaseUpdate ? (
                                                    <IconLoader2 className="h-5 w-5 animate-spin" />
                                                ) : (
                                                    'Save'
                                                )}
                                            </button>
                                            <button
                                                onClick={() => handleDiscardEdit(phase.id)}
                                                className="text-red-500 text-sm font-medium hover:text-red-600"
                                            >
                                                Discard
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <span className="text-gray-800 text-sm">{phase.title}</span>
                                        <div className="flex gap-10">
                                            {canUpdateAdmin && (
                                                <button
                                                    onClick={() => handleEditPhase(phase.id)}
                                                    className="text-[#008080] text-sm font-medium hover:text-[#006666]"
                                                >
                                                    Edit
                                                </button>
                                            )}
                                            {canDeleteAdmin && (
                                                <button
                                                    onClick={() => confirmDeletePhase(phase)}
                                                    className="text-red-500 text-sm font-medium hover:text-red-600"
                                                >
                                                    Delete
                                                </button>
                                            )}
                                        </div>
                                    </>
                                )}
                            </div>
                        ))}

                    {/* Add New Phase Input */}
                    {isAddingPhase && (
                        <div className="flex justify-between items-center py-2">
                            <div className="flex items-center gap-4 flex-1">
                                <input
                                    type="text"
                                    value={newPhaseTitle}
                                    onChange={(e) => setNewPhaseTitle(e.target.value)}
                                    className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#008080] focus:border-transparent"
                                    autoFocus
                                />
                                <div className="flex gap-2">
                                    <button
                                        onClick={handleSaveNewPhase}
                                        className="text-[#008080] text-sm font-medium hover:text-[#006666]"
                                        disabled={isLoadingPhase}
                                    >
                                        Add
                                    </button>
                                    <button
                                        onClick={handleCancelNewPhase}
                                        className="text-red-500 text-sm font-medium hover:text-red-600"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* 🔹 Confirmation Modal */}
            <Dialog open={!!phaseToDelete} onOpenChange={() => setPhaseToDelete(null)}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="text-lg font-semibold text-gray-900">Delete Phase</DialogTitle>
                    </DialogHeader>
                    <p className="text-sm text-gray-600">
                        Are you sure you want to delete{' '}
                        <span className="font-medium text-gray-900">{phaseToDelete?.title}</span>? <br />
                        This action cannot be undone.
                    </p>
                    <DialogFooter className="mt-6 flex justify-end gap-3">
                        <Button variant="outline" onClick={() => setPhaseToDelete(null)} className="px-5 py-2 text-sm">
                            Cancel
                        </Button>
                        <Button
                            onClick={handleConfirmDelete}
                            disabled={isLoadingDeleteUpdate}
                            className="bg-red-600 hover:bg-red-700 px-5 py-2 text-sm"
                        >
                            {isLoadingDeleteUpdate ? <IconLoader2 className="h-5 w-5 animate-spin" /> : 'Delete'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </section>
    );
};

export default PhaseComponent;
