'use client';

import { LeadStatus } from '@/lib/types';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
    status: LeadStatus;
    onChange: (status: LeadStatus) => void;
}

const statusConfig = {
    new: {
        label: 'New',
        className: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
        icon: '🆕'
    },
    contacted: {
        label: 'Contacted',
        className: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
        icon: '✅'
    },
    'not-interested': {
        label: 'Not Interested',
        className: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
        icon: '❌'
    },
    'follow-up': {
        label: 'Follow Up',
        className: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300',
        icon: '📌'
    }
};

export default function StatusBadge({ status, onChange }: StatusBadgeProps) {
    const config = statusConfig[status];

    return (
        <div className="relative inline-block">
            <select
                value={status}
                onChange={(e) => onChange(e.target.value as LeadStatus)}
                className={cn(
                    'px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer appearance-none pr-8',
                    'border-none outline-none transition-all duration-200',
                    'hover:shadow-md focus:ring-2 focus:ring-offset-2',
                    config.className
                )}
                style={{ paddingLeft: '2rem' }}
            >
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="not-interested">Not Interested</option>
                <option value="follow-up">Follow Up</option>
            </select>
            <span className="absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none text-xs">
                {config.icon}
            </span>
        </div>
    );
}
