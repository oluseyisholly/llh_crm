import { useState } from 'react';
import BackButton from '../../backbutton';
import { Button } from '@packages/button';

interface Phase {
    id: string;
    title: string;
    isEditing: boolean;
}

const PhaseComponent = () => {
    const [phases, setPhases] = useState<Phase[]>([
        // { id: '1', title: 'Phase 1', isEditing: false },
        // { id: '2', title: 'Phase 2', isEditing: false },
        // { id: '3', title: 'Phase 3', isEditing: false }
    ]);

    const [isAddingPhase, setIsAddingPhase] = useState(false);
    const [newPhaseTitle, setNewPhaseTitle] = useState('');
    const [editingPhaseTitle, setEditingPhaseTitle] = useState('');

    const handleAddPhase = () => {
        setIsAddingPhase(true);
        setNewPhaseTitle(`Phase ${phases.length + 1}`);
    };

    const handleSaveNewPhase = () => {
        if (newPhaseTitle.trim()) {
            const newPhase: Phase = {
                id: Date.now().toString(),
                title: newPhaseTitle.trim(),
                isEditing: false
            };
            setPhases([...phases, newPhase]);
        }
        setIsAddingPhase(false);
        setNewPhaseTitle('');
    };

    const handleDiscardNewPhase = () => {
        setIsAddingPhase(false);
        setNewPhaseTitle('');
    };

    const handleEditPhase = (id: string) => {
        const phase = phases.find((p) => p.id === id);
        if (phase) {
            setEditingPhaseTitle(phase.title);
            setPhases(phases.map((p) => (p.id === id ? { ...p, isEditing: true } : { ...p, isEditing: false })));
        }
    };

    const handleSaveEdit = (id: string) => {
        if (editingPhaseTitle.trim()) {
            setPhases(
                phases.map((p) => (p.id === id ? { ...p, title: editingPhaseTitle.trim(), isEditing: false } : p))
            );
        }
        setEditingPhaseTitle('');
    };

    const handleDiscardEdit = (id: string) => {
        setPhases(phases.map((p) => (p.id === id ? { ...p, isEditing: false } : p)));
        setEditingPhaseTitle('');
    };

    const handleDeletePhase = (id: string) => {
        if (phases.length > 1) {
            // Keep at least one phase
            setPhases(phases.filter((p) => p.id !== id));
        }
        setIsAddingPhase(false);
        setNewPhaseTitle('');
    };

    return (
        <section>
            <BackButton isArrow={true} title="Manage Phase" isBadge={false} />
            <div className="mt-9 w-full shadow bg-white p-10">
                <div className="flex justify-between items-center mb-6">
                    <p className="font-semibold text-2xl">Phases</p>
                    <Button
                        onClick={handleAddPhase}
                        className="bg-[#008080] max-w-[172px] py-7 text-xl hover:bg-[#006666]"
                    >
                        Add Phase
                    </Button>
                </div>

                <p className="text-sm mb-4 font-medium text-gray-600">Phase Title</p>

                <div className="space-y-4">
                    {/* Existing Phases */}
                    {phases.map((phase) => (
                        <div key={phase.id} className="flex justify-between items-center py-2">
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
                                        >
                                            Save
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
                                    <button
                                        onClick={() => handleEditPhase(phase.id)}
                                        className="text-[#008080] text-sm font-medium hover:text-[#006666]"
                                    >
                                        Edit
                                    </button>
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
                                    >
                                        Add
                                    </button>
                                    <button
                                        onClick={handleDiscardNewPhase}
                                        className="text-red-500 text-sm font-medium hover:text-red-600"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default PhaseComponent;
