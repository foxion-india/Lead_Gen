import { Trash2 } from 'lucide-react';
import { db } from '@/lib/db';

export default function ClearDataButton() {
    const handleClear = async () => {
        if (confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
            await db.clinics.clear();
            // Set a flag so we don't auto-load default data on next load
            if (typeof window !== 'undefined') {
                localStorage.setItem('isDataCleared', 'true');
            }
            window.location.reload();
        }
    };

    return (
        <button
            onClick={handleClear}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium shadow-md transition-colors"
        >
            <Trash2 className="w-4 h-4" />
            Clear Data
        </button>
    );
}
