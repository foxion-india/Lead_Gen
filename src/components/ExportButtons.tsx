'use client';

import { Download, FileJson } from 'lucide-react';
import { exportToCSV, exportToJSON } from '@/lib/utils';
import { ClinicLead } from '@/lib/types';

interface ExportButtonsProps {
    data: ClinicLead[];
}

export default function ExportButtons({ data }: ExportButtonsProps) {
    return (
        <div className="flex gap-2">
            <button
                onClick={() => exportToCSV(data, `leads-export-${new Date().toISOString().split('T')[0]}.csv`)}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium shadow-md"
            >
                <Download className="w-4 h-4" />
                Export CSV ({data.length})
            </button>
            <button
                onClick={() => exportToJSON(data, `leads-export-${new Date().toISOString().split('T')[0]}.json`)}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium shadow-md"
            >
                <FileJson className="w-4 h-4" />
                Export JSON ({data.length})
            </button>
        </div>
    );
}
