'use client';

import { Search, X } from 'lucide-react';
import { FilterState } from '@/lib/types';

interface FilterPanelProps {
    filters: FilterState;
    onFilterChange: (filters: Partial<FilterState>) => void;
    neighborhoods: string[];
    categories: string[];
}

export default function FilterPanel({
    filters,
    onFilterChange,
    neighborhoods,
    categories
}: FilterPanelProps) {
    const hasActiveFilters =
        filters.hasWebsite !== 'all' ||
        filters.hasPhone !== 'all' ||
        filters.claimed !== 'all' ||
        filters.neighborhood !== '' ||
        filters.category !== '' ||
        filters.searchText !== '';

    const clearAllFilters = () => {
        onFilterChange({
            hasWebsite: 'all',
            hasPhone: 'all',
            claimed: 'all',
            neighborhood: '',
            category: '',
            searchText: ''
        });
    };

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 space-y-4 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Advanced Filters</h3>
                {hasActiveFilters && (
                    <button
                        onClick={clearAllFilters}
                        className="flex items-center gap-1 px-3 py-1.5 text-sm text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 font-medium rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    >
                        <X className="w-4 h-4" />
                        Clear All
                    </button>
                )}
            </div>

            {/* Search */}
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                    type="text"
                    placeholder="Search by clinic name or address..."
                    value={filters.searchText}
                    onChange={(e) => onFilterChange({ searchText: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
            </div>

            {/* Filter Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {/* Has Website */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Website Status
                    </label>
                    <select
                        value={filters.hasWebsite}
                        onChange={(e) => onFilterChange({ hasWebsite: e.target.value as any })}
                        className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    >
                        <option value="all">All</option>
                        <option value="yes">Has Website</option>
                        <option value="no">No Website</option>
                    </select>
                </div>

                {/* Has Phone */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Phone Status
                    </label>
                    <select
                        value={filters.hasPhone}
                        onChange={(e) => onFilterChange({ hasPhone: e.target.value as any })}
                        className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    >
                        <option value="all">All</option>
                        <option value="yes">Has Phone</option>
                        <option value="no">No Phone</option>
                    </select>
                </div>

                {/* Claimed Status */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Claim Status
                    </label>
                    <select
                        value={filters.claimed}
                        onChange={(e) => onFilterChange({ claimed: e.target.value as any })}
                        className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    >
                        <option value="all">All</option>
                        <option value="yes">Claimed</option>
                        <option value="no">Unclaimed</option>
                    </select>
                </div>

                {/* Neighborhood */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Neighborhood
                    </label>
                    <select
                        value={filters.neighborhood}
                        onChange={(e) => onFilterChange({ neighborhood: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    >
                        <option value="">All Neighborhoods</option>
                        {neighborhoods.map((neighborhood) => (
                            <option key={neighborhood} value={neighborhood}>
                                {neighborhood}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Category */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Category
                    </label>
                    <select
                        value={filters.category}
                        onChange={(e) => onFilterChange({ category: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    >
                        <option value="">All Categories</option>
                        {categories.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
}
