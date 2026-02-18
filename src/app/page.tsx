'use client';

import { useState, useMemo, useEffect } from 'react';
import { LayoutGrid, Table as TableIcon, Sparkles, Upload } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';
import { ClinicLead, FilterState, ViewMode, LeadStatus } from '@/lib/types';
import { generateClinicId, hasWebsite, hasPhone } from '@/lib/utils';
import { getLeadStatus } from '@/lib/storage'; // Keep for migration if needed
import LeadTable from '@/components/LeadTable';
import LeadCards from '@/components/LeadCards';
import FilterPanel from '@/components/FilterPanel';
import SmartFilters from '@/components/SmartFilters';
import ExportButtons from '@/components/ExportButtons';
import ImportDataModal from '@/components/ImportDataModal';
import ClearDataButton from '@/components/ClearDataButton';

// Import default data
import defaultClinicsData from '@/data/clinics.json';

export default function Home() {
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [activeSmartFilter, setActiveSmartFilter] = useState<string | null>(null);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);
  const [filters, setFilters] = useState<FilterState>({
    hasWebsite: 'all',
    hasPhone: 'all',
    claimed: 'all',
    neighborhood: '',
    category: '',
    searchText: '',
  });

  // Fetch data from Dexie
  const allClinics = useLiveQuery(() => db.clinics.toArray()) || [];

  // Initialize DB with default data if empty
  useEffect(() => {
    const initDB = async () => {
      try {
        const count = await db.clinics.count();
        const isDataCleared = typeof window !== 'undefined' ? localStorage.getItem('isDataCleared') === 'true' : false;

        // Only load default data if DB is empty AND user hasn't explicitly cleared it
        if (count === 0 && defaultClinicsData.length > 0 && !isDataCleared) {
          console.log('Initializing database with default data...');
          // Transform and add IDs/Status
          const formatted = defaultClinicsData.map((c: any) => {
            const tempId = generateClinicId(c);
            // Try to recover status from localStorage if it exists (migration)
            const savedStatus = getLeadStatus(tempId);
            return {
              ...c,
              id: tempId,
              status: savedStatus || 'new',
            } as ClinicLead;
          });
          await db.clinics.bulkAdd(formatted);
        }
      } catch (err) {
        console.error('Failed to initialize database:', err);
      } finally {
        setIsInitializing(false);
      }
    };

    initDB();
  }, []);

  // Handle data import
  const handleImportData = async (newData: ClinicLead[]) => {
    try {
      const formatted = newData.map((c) => ({
        ...c,
        id: c.id || generateClinicId(c),
        status: c.status || 'new',
      }));
      // Use bulkPut to update existing records or add new ones
      await db.clinics.bulkPut(formatted);

      // Remove "cleared" flag since user just imported data
      if (typeof window !== 'undefined') {
        localStorage.removeItem('isDataCleared');
      }

      // Close modal is handled by the modal component calling this
    } catch (err) {
      console.error('Failed to import data:', err);
      alert('Failed to save data. Please try again.');
    }
  };

  // Get unique neighborhoods and categories from DB data
  const neighborhoods = useMemo(() => {
    return Array.from(new Set(allClinics.map((c) => c.neighborhood).filter(Boolean))).sort();
  }, [allClinics]);

  const categories = useMemo(() => {
    return Array.from(new Set(allClinics.map((c) => c.categoryName).filter(Boolean))).sort();
  }, [allClinics]);

  // Filter logic
  const filteredClinics = useMemo(() => {
    return allClinics.filter((clinic) => {
      // Smart Filter logic (if active)
      if (activeSmartFilter) {
        // This logic is typically handled by setting filters, but if it was separate:
        // For now, adhere to existing filter state which is updated by SmartFilters component
        // Actually, SmartFilters component updates `filters`. 
        // Wait, the previous implementation had logic inside SmartFilters to update `filters`.
        // Let's assume SmartFilters updates `filters` state directly via `onFilterChange`.
      }

      // Website filter
      if (filters.hasWebsite === 'yes' && !hasWebsite(clinic)) return false;
      if (filters.hasWebsite === 'no' && hasWebsite(clinic)) return false;

      // Phone filter
      if (filters.hasPhone === 'yes' && !hasPhone(clinic)) return false;
      if (filters.hasPhone === 'no' && hasPhone(clinic)) return false;

      // Claimed filter
      if (filters.claimed === 'yes' && !clinic.claimThisBusiness) return false;
      if (filters.claimed === 'no' && clinic.claimThisBusiness) return false;

      // Neighborhood filter
      if (filters.neighborhood && clinic.neighborhood !== filters.neighborhood) return false;

      // Category filter
      if (filters.category && clinic.categoryName !== filters.category) return false;

      // Search filter
      if (filters.searchText) {
        const searchLower = filters.searchText.toLowerCase();
        const matchesSearch =
          clinic.title.toLowerCase().includes(searchLower) ||
          (clinic.address?.toLowerCase().includes(searchLower) ?? false) ||
          (clinic.neighborhood?.toLowerCase().includes(searchLower) ?? false) ||
          (clinic.city?.toLowerCase().includes(searchLower) ?? false);
        if (!matchesSearch) return false;
      }

      return true;
    });
  }, [allClinics, filters, activeSmartFilter]);

  const handleFilterChange = (newFilters: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleStatusChange = async (clinicId: string, status: LeadStatus) => {
    try {
      await db.transaction('rw', db.clinics, async () => {
        // We update the DB directly
        await db.clinics.update(clinicId, { status });
      });
      // No need to set local state, useLiveQuery will update automatically
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  // Stats
  const stats = useMemo(() => {
    return {
      total: allClinics.length,
      noWebsite: allClinics.filter((c) => !hasWebsite(c)).length,
      phoneNoWebsite: allClinics.filter(
        (c) => hasPhone(c) && !hasWebsite(c)
      ).length,
      unclaimed: allClinics.filter((c) => !c.claimThisBusiness).length,
      highPriority: allClinics.filter(
        (c) => !hasWebsite(c) && hasPhone(c)
      ).length,
    };
  }, [allClinics]);

  if (isInitializing && allClinics.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Sparkles className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                  Lead Dashboard
                </h1>
              </div>
              <p className="text-slate-600 dark:text-slate-400">
                Cosmetic Clinics in Kochi - Smart Lead Management System
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setIsImportModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-md transition-colors"
              >
                <Upload className="w-4 h-4" />
                Import Data
              </button>
              <ExportButtons data={filteredClinics} />
              <ClearDataButton />
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-md border border-slate-200 dark:border-slate-700">
              <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                {stats.total}
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Total Leads</div>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-md border border-slate-200 dark:border-slate-700">
              <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                {stats.noWebsite}
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-400">No Website</div>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-md border border-slate-200 dark:border-slate-700">
              <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                {stats.phoneNoWebsite}
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Phone + No Web</div>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-md border border-slate-200 dark:border-slate-700">
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {stats.unclaimed}
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Unclaimed</div>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-md border border-slate-200 dark:border-slate-700">
              <div className="text-2xl font-bold text-pink-600 dark:text-pink-400">
                {stats.highPriority}
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-400">High Priority</div>
            </div>
          </div>
        </div>

        {/* Smart Filters */}
        <div className="mb-6 animate-fade-in">
          <SmartFilters
            onFilterChange={handleFilterChange}
            activeFilter={activeSmartFilter}
            setActiveFilter={setActiveSmartFilter}
          />
        </div>

        {/* Filter Panel */}
        <div className="mb-6 animate-fade-in">
          <FilterPanel
            filters={filters}
            onFilterChange={handleFilterChange}
            neighborhoods={neighborhoods}
            categories={categories}
          />
        </div>

        {/* View Toggle & Results Count */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-lg font-semibold text-slate-700 dark:text-slate-300">
            Showing {filteredClinics.length} lead{filteredClinics.length !== 1 ? 's' : ''}
          </div>
          <div className="flex items-center gap-2 bg-white dark:bg-slate-800 rounded-lg p-1 shadow-md border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${viewMode === 'table'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
            >
              <TableIcon className="w-4 h-4" />
              Table
            </button>
            <button
              onClick={() => setViewMode('cards')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${viewMode === 'cards'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
            >
              <LayoutGrid className="w-4 h-4" />
              Cards
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="animate-fade-in">
          {viewMode === 'table' ? (
            <LeadTable data={filteredClinics} onStatusChange={handleStatusChange} />
          ) : (
            <LeadCards data={filteredClinics} onStatusChange={handleStatusChange} />
          )}
        </div>

        {/* Empty State */}
        {filteredClinics.length === 0 && (
          <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-300 mb-2">
              No leads found
            </h3>
            <p className="text-slate-500 dark:text-slate-400">
              Try adjusting your filters or import new data
            </p>
          </div>
        )}

        {/* Import Data Modal */}
        <ImportDataModal
          isOpen={isImportModalOpen}
          onClose={() => setIsImportModalOpen(false)}
          onImport={handleImportData}
        />
      </div>
    </div>
  );
}
