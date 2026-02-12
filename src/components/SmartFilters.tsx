'use client';

import { Flame, Phone, TrendingUp, XCircle } from 'lucide-react';
import { FilterState } from '@/lib/types';

interface SmartFiltersProps {
    onFilterChange: (filters: Partial<FilterState>) => void;
    activeFilter: string | null;
    setActiveFilter: (filter: string | null) => void;
}

const smartFilters = [
    {
        id: 'no-website',
        label: 'No Website',
        icon: XCircle,
        color: 'bg-red-500 hover:bg-red-600',
        filters: { hasWebsite: 'no' as const }
    },
    {
        id: 'phone-no-website',
        label: 'Has Phone but No Website',
        icon: Phone,
        color: 'bg-orange-500 hover:bg-orange-600',
        filters: { hasPhone: 'yes' as const, hasWebsite: 'no' as const }
    },
    {
        id: 'unclaimed',
        label: 'Unclaimed Business',
        icon: TrendingUp,
        color: 'bg-purple-500 hover:bg-purple-600',
        filters: { claimed: 'no' as const }
    },
    {
        id: 'high-priority',
        label: 'High Priority Leads',
        icon: Flame,
        color: 'bg-pink-500 hover:bg-pink-600',
        filters: { hasWebsite: 'no' as const, hasPhone: 'yes' as const }
    }
];

export default function SmartFilters({ onFilterChange, activeFilter, setActiveFilter }: SmartFiltersProps) {
    const handleFilterClick = (filterId: string, filters: Partial<FilterState>) => {
        if (activeFilter === filterId) {
            // Deactivate if already active
            setActiveFilter(null);
            onFilterChange({
                hasWebsite: 'all',
                hasPhone: 'all',
                claimed: 'all'
            });
        } else {
            setActiveFilter(filterId);
            onFilterChange(filters);
        }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {smartFilters.map((filter) => {
                const Icon = filter.icon;
                const isActive = activeFilter === filter.id;

                return (
                    <button
                        key={filter.id}
                        onClick={() => handleFilterClick(filter.id, filter.filters)}
                        className={`
              flex items-center gap-3 p-4 rounded-xl text-white font-medium
              transition-all duration-300 shadow-lg
              ${isActive ? `${filter.color} ring-4 ring-white/50 scale-105` : `${filter.color} opacity-90`}
            `}
                    >
                        <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                            <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-sm">{filter.label}</span>
                    </button>
                );
            })}
        </div>
    );
}
