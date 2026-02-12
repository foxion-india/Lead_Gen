export interface ClinicLead {
    title: string; // Required - must have a name
    price?: string | null;
    categoryName?: string;
    address?: string;
    neighborhood?: string;
    street?: string;
    city?: string;
    postalCode?: string;
    state?: string;
    countryCode?: string;
    website?: string | null;
    phone?: string | null;
    phoneUnformatted?: string | null;
    claimThisBusiness?: boolean;
    location?: {
        lat: number;
        lng: number;
    };
    // Added for lead management
    id?: string;
    status?: LeadStatus;
}

export type LeadStatus = 'new' | 'contacted' | 'not-interested' | 'follow-up';

export interface FilterState {
    hasWebsite: 'all' | 'yes' | 'no';
    hasPhone: 'all' | 'yes' | 'no';
    claimed: 'all' | 'yes' | 'no';
    neighborhood: string;
    category: string;
    searchText: string;
}

export type ViewMode = 'table' | 'cards';

export interface LeadStatusData {
    [key: string]: LeadStatus;
}
