'use client';

import { useMemo, useState } from 'react';
import {
    useReactTable,
    getCoreRowModel,
    getSortedRowModel,
    getPaginationRowModel,
    flexRender,
    createColumnHelper,
    SortingState,
} from '@tanstack/react-table';
import { ArrowUpDown, ArrowUp, ArrowDown, ExternalLink, Phone, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { ClinicLead, LeadStatus } from '@/lib/types';
import { hasWebsite, hasPhone } from '@/lib/utils';
import StatusBadge from './StatusBadge';

interface LeadTableProps {
    data: ClinicLead[];
    onStatusChange: (clinicId: string, status: LeadStatus) => void;
}

const columnHelper = createColumnHelper<ClinicLead>();

export default function LeadTable({ data, onStatusChange }: LeadTableProps) {
    const [sorting, setSorting] = useState<SortingState>([]);

    const columns = useMemo(
        () => [
            columnHelper.accessor('title', {
                header: ({ column }) => {
                    return (
                        <button
                            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                            className="flex items-center gap-2 font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                        >
                            Clinic Name
                            {column.getIsSorted() === 'asc' ? (
                                <ArrowUp className="w-4 h-4" />
                            ) : column.getIsSorted() === 'desc' ? (
                                <ArrowDown className="w-4 h-4" />
                            ) : (
                                <ArrowUpDown className="w-4 h-4 opacity-40" />
                            )}
                        </button>
                    );
                },
                cell: info => (
                    <div className="font-medium text-slate-900 dark:text-slate-100">
                        {info.getValue()}
                    </div>
                ),
            }),
            columnHelper.accessor('categoryName', {
                header: ({ column }) => {
                    return (
                        <button
                            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                            className="flex items-center gap-2 font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                        >
                            Category
                            {column.getIsSorted() === 'asc' ? (
                                <ArrowUp className="w-4 h-4" />
                            ) : column.getIsSorted() === 'desc' ? (
                                <ArrowDown className="w-4 h-4" />
                            ) : (
                                <ArrowUpDown className="w-4 h-4 opacity-40" />
                            )}
                        </button>
                    );
                },
                cell: info => (
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                        {info.getValue()}
                    </span>
                ),
            }),
            columnHelper.accessor('neighborhood', {
                header: ({ column }) => {
                    return (
                        <button
                            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                            className="flex items-center gap-2 font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                        >
                            Neighborhood
                            {column.getIsSorted() === 'asc' ? (
                                <ArrowUp className="w-4 h-4" />
                            ) : column.getIsSorted() === 'desc' ? (
                                <ArrowDown className="w-4 h-4" />
                            ) : (
                                <ArrowUpDown className="w-4 h-4 opacity-40" />
                            )}
                        </button>
                    );
                },
                cell: info => (
                    <div className="flex items-center gap-1 text-sm text-slate-600 dark:text-slate-400">
                        <MapPin className="w-3 h-3" />
                        {info.getValue()}
                    </div>
                ),
            }),
            columnHelper.accessor('city', {
                header: ({ column }) => {
                    return (
                        <button
                            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                            className="flex items-center gap-2 font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                        >
                            City
                            {column.getIsSorted() === 'asc' ? (
                                <ArrowUp className="w-4 h-4" />
                            ) : column.getIsSorted() === 'desc' ? (
                                <ArrowDown className="w-4 h-4" />
                            ) : (
                                <ArrowUpDown className="w-4 h-4 opacity-40" />
                            )}
                        </button>
                    );
                },
                cell: info => (
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                        {info.getValue()}
                    </span>
                ),
            }),
            columnHelper.accessor('postalCode', {
                header: ({ column }) => {
                    return (
                        <button
                            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                            className="flex items-center gap-2 font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                        >
                            Postal Code
                            {column.getIsSorted() === 'asc' ? (
                                <ArrowUp className="w-4 h-4" />
                            ) : column.getIsSorted() === 'desc' ? (
                                <ArrowDown className="w-4 h-4" />
                            ) : (
                                <ArrowUpDown className="w-4 h-4 opacity-40" />
                            )}
                        </button>
                    );
                },
                cell: info => (
                    <span className="text-sm font-mono text-slate-600 dark:text-slate-400">
                        {info.getValue()}
                    </span>
                ),
            }),
            columnHelper.accessor(
                (row) => hasWebsite(row),
                {
                    id: 'hasWebsite',
                    header: ({ column }) => {
                        return (
                            <button
                                onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                                className="flex items-center gap-2 font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                            >
                                Website
                                {column.getIsSorted() === 'asc' ? (
                                    <ArrowUp className="w-4 h-4" />
                                ) : column.getIsSorted() === 'desc' ? (
                                    <ArrowDown className="w-4 h-4" />
                                ) : (
                                    <ArrowUpDown className="w-4 h-4 opacity-40" />
                                )}
                            </button>
                        );
                    },
                    cell: ({ row }) => {
                        const clinic = row.original;
                        return hasWebsite(clinic) ? (
                            <a
                                href={clinic.website!}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 transition-colors"
                            >
                                <ExternalLink className="w-4 h-4" />
                                <span className="text-xs font-medium">Yes</span>
                            </a>
                        ) : (
                            <span className="text-xs font-medium text-red-600 dark:text-red-400">No</span>
                        );
                    },
                }
            ),
            columnHelper.accessor(
                (row) => hasPhone(row),
                {
                    id: 'hasPhone',
                    header: ({ column }) => {
                        return (
                            <button
                                onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                                className="flex items-center gap-2 font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                            >
                                Phone
                                {column.getIsSorted() === 'asc' ? (
                                    <ArrowUp className="w-4 h-4" />
                                ) : column.getIsSorted() === 'desc' ? (
                                    <ArrowDown className="w-4 h-4" />
                                ) : (
                                    <ArrowUpDown className="w-4 h-4 opacity-40" />
                                )}
                            </button>
                        );
                    },
                    cell: ({ row }) => {
                        const clinic = row.original;
                        return hasPhone(clinic) ? (
                            <a
                                href={`tel:${clinic.phoneUnformatted}`}
                                className="flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                            >
                                <Phone className="w-4 h-4" />
                                <span className="text-xs font-medium">{clinic.phone}</span>
                            </a>
                        ) : (
                            <span className="text-xs font-medium text-slate-400 dark:text-slate-600">N/A</span>
                        );
                    },
                }
            ),
            columnHelper.accessor('claimThisBusiness', {
                header: ({ column }) => {
                    return (
                        <button
                            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                            className="flex items-center gap-2 font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                        >
                            Claimed
                            {column.getIsSorted() === 'asc' ? (
                                <ArrowUp className="w-4 h-4" />
                            ) : column.getIsSorted() === 'desc' ? (
                                <ArrowDown className="w-4 h-4" />
                            ) : (
                                <ArrowUpDown className="w-4 h-4 opacity-40" />
                            )}
                        </button>
                    );
                },
                cell: info => (
                    <span className={`text-xs font-medium ${info.getValue() ? 'text-green-600 dark:text-green-400' : 'text-orange-600 dark:text-orange-400'}`}>
                        {info.getValue() ? 'Yes' : 'No'}
                    </span>
                ),
            }),
            columnHelper.accessor('status', {
                header: 'Status',
                cell: ({ row }) => {
                    const clinic = row.original;
                    return (
                        <StatusBadge
                            status={clinic.status || 'new'}
                            onChange={(status) => onStatusChange(clinic.id!, status)}
                        />
                    );
                },
            }),
        ],
        [onStatusChange]
    );

    const table = useReactTable({
        data,
        columns,
        state: {
            sorting,
        },
        onSortingChange: setSorting,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        initialState: {
            pagination: {
                pageSize: 20,
            },
        },
    });

    return (
        <div className="space-y-4">
            {/* Table */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden border border-slate-200 dark:border-slate-700">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700">
                            {table.getHeaderGroups().map(headerGroup => (
                                <tr key={headerGroup.id}>
                                    {headerGroup.headers.map(header => (
                                        <th
                                            key={header.id}
                                            className="px-6 py-4 text-left text-xs text-slate-700 dark:text-slate-300 uppercase tracking-wider"
                                        >
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                        </th>
                                    ))}
                                </tr>
                            ))}
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                            {table.getRowModel().rows.map(row => (
                                <tr
                                    key={row.id}
                                    className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                                >
                                    {row.getVisibleCells().map(cell => (
                                        <td
                                            key={cell.id}
                                            className="px-6 py-4 whitespace-nowrap"
                                        >
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between px-6 py-4 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
                <div className="text-sm text-slate-600 dark:text-slate-400">
                    Showing <span className="font-medium text-slate-900 dark:text-slate-100">{table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1}</span> to{' '}
                    <span className="font-medium text-slate-900 dark:text-slate-100">{Math.min((table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize, data.length)}</span> of{' '}
                    <span className="font-medium text-slate-900 dark:text-slate-100">{data.length}</span> results
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                        className="px-4 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors flex items-center gap-2"
                    >
                        <ChevronLeft className="w-4 h-4" />
                        Previous
                    </button>
                    <span className="px-4 py-2 text-sm text-slate-700 dark:text-slate-300">
                        Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
                    </span>
                    <button
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                        className="px-4 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors flex items-center gap-2"
                    >
                        Next
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
