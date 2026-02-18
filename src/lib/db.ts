import Dexie, { type EntityTable } from 'dexie';
import { ClinicLead } from './types';

// Extend Dexie to declare your database tables
const db = new Dexie('LeadDatabase') as Dexie & {
    clinics: EntityTable<
        ClinicLead,
        'id' // primary key "id" (we'll generate this before saving)
    >;
};

// Define the schema
// We index fields we might want to query efficiently later
db.version(1).stores({
    clinics: 'id, title, categoryName, neighborhood, city, status, [website+phone]'
});

export { db };
