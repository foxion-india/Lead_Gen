'use client';

import { ExternalLink, Phone, MapPin, Building2, Mail, CheckCircle, XCircle } from 'lucide-react';
import { ClinicLead, LeadStatus } from '@/lib/types';
import { hasWebsite, hasPhone } from '@/lib/utils';
import StatusBadge from './StatusBadge';

interface LeadCardsProps {
    data: ClinicLead[];
    onStatusChange: (clinicId: string, status: LeadStatus) => void;
}

export default function LeadCards({ data, onStatusChange }: LeadCardsProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {data.map((clinic) => (
                <div
                    key={clinic.id}
                    className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden card-hover"
                >
                    {/* Header with gradient */}
                    <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-4 text-white">
                        <h3 className="font-bold text-lg mb-1">{clinic.title}</h3>
                        <p className="text-sm opacity-90 flex items-center gap-1">
                            <Building2 className="w-3 h-3" />
                            {clinic.categoryName}
                        </p>
                    </div>

                    {/* Content */}
                    <div className="p-4 space-y-3">
                        {/* Location */}
                        <div className="flex items-start gap-2 text-sm">
                            <MapPin className="w-4 h-4 text-slate-400 dark:text-slate-500 mt-0.5 flex-shrink-0" />
                            <div className="text-slate-600 dark:text-slate-400">
                                <div>{clinic.neighborhood}</div>
                                <div className="text-xs">{clinic.city}, {clinic.state} {clinic.postalCode}</div>
                            </div>
                        </div>

                        {/* Phone */}
                        {hasPhone(clinic) ? (
                            <a
                                href={`tel:${clinic.phoneUnformatted}`}
                                className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                            >
                                <Phone className="w-4 h-4" />
                                <span>{clinic.phone}</span>
                            </a>
                        ) : (
                            <div className="flex items-center gap-2 text-sm text-slate-400 dark:text-slate-600">
                                <Phone className="w-4 h-4" />
                                <span>No phone available</span>
                            </div>
                        )}

                        {/* Website */}
                        {hasWebsite(clinic) ? (
                            <a
                                href={clinic.website!}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 transition-colors"
                            >
                                <ExternalLink className="w-4 h-4" />
                                <span className="truncate">Visit Website</span>
                            </a>
                        ) : (
                            <div className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
                                <XCircle className="w-4 h-4" />
                                <span>No website</span>
                            </div>
                        )}

                        {/* Claimed Status */}
                        <div className="flex items-center gap-2 text-sm">
                            {clinic.claimThisBusiness ? (
                                <>
                                    <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                                    <span className="text-green-600 dark:text-green-400 font-medium">Business Claimed</span>
                                </>
                            ) : (
                                <>
                                    <XCircle className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                                    <span className="text-orange-600 dark:text-orange-400 font-medium">Unclaimed</span>
                                </>
                            )}
                        </div>

                        {/* Divider */}
                        <div className="border-t border-slate-200 dark:border-slate-700 pt-3">
                            <StatusBadge
                                status={clinic.status || 'new'}
                                onChange={(status) => onStatusChange(clinic.id!, status)}
                            />
                        </div>
                    </div>

                    {/* Footer - Lead Priority Badge */}
                    {!hasWebsite(clinic) && hasPhone(clinic) && (
                        <div className="bg-gradient-to-r from-pink-500 to-rose-500 px-4 py-2">
                            <div className="flex items-center gap-2 text-white text-xs font-semibold">
                                <span>🔥</span>
                                <span>HIGH PRIORITY LEAD</span>
                            </div>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
