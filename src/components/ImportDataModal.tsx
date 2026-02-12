'use client';

import { useState } from 'react';
import { X, Upload, FileJson, AlertCircle, CheckCircle2 } from 'lucide-react';
import { ClinicLead } from '@/lib/types';

interface ImportDataModalProps {
    isOpen: boolean;
    onClose: () => void;
    onImport: (data: ClinicLead[]) => void;
}

export default function ImportDataModal({ isOpen, onClose, onImport }: ImportDataModalProps) {
    const [activeTab, setActiveTab] = useState<'file' | 'paste'>('file');
    const [jsonText, setJsonText] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    if (!isOpen) return null;

    const validateAndImport = (data: any) => {
        setError(null);
        setSuccess(false);

        try {
            // Check if it's an array
            if (!Array.isArray(data)) {
                setError('JSON must be an array of clinic objects');
                return;
            }

            if (data.length === 0) {
                setError('Array is empty. Please provide at least one clinic.');
                return;
            }

            // Validate structure - only require title field
            // Optional fields will be handled gracefully by the app
            for (let i = 0; i < Math.min(data.length, 5); i++) {
                const item = data[i];

                if (!item.hasOwnProperty('title') || !item.title) {
                    setError(`Item ${i + 1} is missing the "title" field. Each clinic must have at least a title.`);
                    return;
                }
            }

            console.log(`✅ Importing ${data.length} clinic records`);

            // All good - import the data
            onImport(data as ClinicLead[]);
            setSuccess(true);

            // Close modal after 1.5 seconds
            setTimeout(() => {
                onClose();
                setSuccess(false);
                setJsonText('');
            }, 1500);
        } catch (err) {
            setError('Failed to validate data. Please check the JSON format.');
        }
    };

    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const jsonData = JSON.parse(e.target?.result as string);
                validateAndImport(jsonData);
            } catch (err) {
                setError('Invalid JSON file. Please check the file format.');
            }
        };
        reader.readAsText(file);
    };

    const handlePasteImport = () => {
        try {
            const jsonData = JSON.parse(jsonText);
            validateAndImport(jsonData);
        } catch (err) {
            setError('Invalid JSON format. Please check your JSON syntax.');
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                            <Upload className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                                Import Clinic Data
                            </h2>
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                Upload a JSON file or paste JSON data from Apify
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-slate-200 dark:border-slate-700">
                    <button
                        onClick={() => setActiveTab('file')}
                        className={`flex-1 px-6 py-3 font-medium transition-colors ${activeTab === 'file'
                            ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400'
                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50'
                            }`}
                    >
                        <div className="flex items-center justify-center gap-2">
                            <FileJson className="w-4 h-4" />
                            Upload File
                        </div>
                    </button>
                    <button
                        onClick={() => setActiveTab('paste')}
                        className={`flex-1 px-6 py-3 font-medium transition-colors ${activeTab === 'paste'
                            ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400'
                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50'
                            }`}
                    >
                        <div className="flex items-center justify-center gap-2">
                            <Upload className="w-4 h-4" />
                            Paste JSON
                        </div>
                    </button>
                </div>

                {/* Content */}
                <div className="p-6">
                    {activeTab === 'file' ? (
                        <div className="space-y-4">
                            <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl p-8 text-center hover:border-indigo-500 dark:hover:border-indigo-400 transition-colors">
                                <Upload className="w-12 h-12 text-slate-400 dark:text-slate-500 mx-auto mb-4" />
                                <label className="cursor-pointer">
                                    <input
                                        type="file"
                                        accept=".json"
                                        onChange={handleFileUpload}
                                        className="hidden"
                                    />
                                    <span className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium inline-block transition-colors">
                                        Choose JSON File
                                    </span>
                                </label>
                                <p className="text-sm text-slate-500 dark:text-slate-400 mt-3">
                                    Select the JSON file exported from Apify
                                </p>
                            </div>
                            <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-4">
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                    <strong>Expected format:</strong> Array of clinic objects from Apify Google Maps scraper
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Paste JSON Data
                                </label>
                                <textarea
                                    value={jsonText}
                                    onChange={(e) => setJsonText(e.target.value)}
                                    placeholder='[{"title": "Clinic Name", "categoryName": "Skin care clinic", ...}]'
                                    className="w-full h-64 px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono text-sm resize-none"
                                />
                            </div>
                            <button
                                onClick={handlePasteImport}
                                disabled={!jsonText.trim()}
                                className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                            >
                                <Upload className="w-5 h-5" />
                                Import Data
                            </button>
                        </div>
                    )}

                    {/* Error Message */}
                    {error && (
                        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                            <div>
                                <h4 className="font-semibold text-red-900 dark:text-red-100">Import Failed</h4>
                                <p className="text-sm text-red-700 dark:text-red-300 mt-1">{error}</p>
                            </div>
                        </div>
                    )}

                    {/* Success Message */}
                    {success && (
                        <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg flex items-center gap-3">
                            <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                            <div>
                                <h4 className="font-semibold text-green-900 dark:text-green-100">Success!</h4>
                                <p className="text-sm text-green-700 dark:text-green-300">Data imported successfully</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-700">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                        💡 <strong>Tip:</strong> Your data will be stored in the browser. Refresh the page to load from the default file again.
                    </p>
                </div>
            </div>
        </div>
    );
}
