import { LeadStatus, LeadStatusData } from './types';

const STORAGE_KEY = 'clinic-lead-status';

export function getLeadStatus(clinicId: string): LeadStatus {
    if (typeof window === 'undefined') return 'new';

    try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (!data) return 'new';
        const parsed: LeadStatusData = JSON.parse(data);
        return parsed[clinicId] || 'new';
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return 'new';
    }
}

export function setLeadStatus(clinicId: string, status: LeadStatus): void {
    if (typeof window === 'undefined') return;

    try {
        const data = localStorage.getItem(STORAGE_KEY);
        const parsed: LeadStatusData = data ? JSON.parse(data) : {};
        parsed[clinicId] = status;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    } catch (error) {
        console.error('Error writing to localStorage:', error);
    }
}

export function getAllLeadStatuses(): LeadStatusData {
    if (typeof window === 'undefined') return {};

    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : {};
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return {};
    }
}
