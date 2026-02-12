import { type ClassValue, clsx } from "clsx";
import { ClinicLead } from "./types";

export function cn(...inputs: ClassValue[]) {
    return clsx(inputs);
}

// Generate unique ID for each clinic
export function generateClinicId(clinic: ClinicLead): string {
    return `${clinic.phoneUnformatted || clinic.title.replace(/\s+/g, '-').toLowerCase()}-${clinic.postalCode || 'unknown'}`;
}

// Export to CSV
export function exportToCSV(data: ClinicLead[], filename: string = 'leads.csv') {
    const headers = [
        'Clinic Name',
        'Category',
        'Neighborhood',
        'City',
        'State',
        'Postal Code',
        'Phone',
        'Website',
        'Claimed',
        'Address',
        'Status'
    ];

    const rows = data.map(clinic => [
        clinic.title || 'N/A',
        clinic.categoryName || 'N/A',
        clinic.neighborhood || 'N/A',
        clinic.city || 'N/A',
        clinic.state || 'N/A',
        clinic.postalCode || 'N/A',
        clinic.phone || 'N/A',
        clinic.website || 'N/A',
        clinic.claimThisBusiness ? 'Yes' : 'No',
        clinic.address || 'N/A',
        clinic.status || 'new'
    ]);

    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Export to JSON
export function exportToJSON(data: ClinicLead[], filename: string = 'leads.json') {
    const jsonContent = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Format phone number
export function formatPhone(phone: string | null | undefined): string {
    if (!phone) return 'N/A';
    return phone;
}

// Check if clinic has website
export function hasWebsite(clinic: ClinicLead): boolean {
    return !!clinic.website && clinic.website.trim() !== '';
}

// Check if clinic has phone
export function hasPhone(clinic: ClinicLead): boolean {
    return !!clinic.phone && clinic.phone.trim() !== '';
}
