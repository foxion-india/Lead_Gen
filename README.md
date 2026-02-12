# 🔥 Sortable Lead Dashboard for Cosmetic Clinics

A modern, premium web application for managing cosmetic clinic leads scraped from Google Maps using Apify.

![Lead Dashboard](https://img.shields.io/badge/Next.js-16-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-38bdf8) ![TanStack Table](https://img.shields.io/badge/TanStack%20Table-8-ff4154)

## ✨ Features

### 🎯 Core Functionality
- **Sortable Table View** - Click any column header to sort ascending/descending
- **Beautiful Card View** - Premium card layout with gradient headers
- **Advanced Filters** - Filter by website, phone, claimed status, neighborhood, category
- **Smart Quick Filters** - One-click buttons for common searches:
  - 🔥 No Website
  - 📞 Has Phone but No Website
  - 🚀 Unclaimed Business
  - 🎯 High Priority Leads (No website + has phone)
- **Text Search** - Search across clinic name, address, neighborhood, and city
- **Lead Status Management** - Track lead status (New, Contacted, Not Interested, Follow Up)
- **Export Functionality** - Export filtered data to CSV or JSON
- **Pagination** - 20 results per page with navigation
- **Persistent Storage** - Lead status saved in localStorage

### 🎨 Premium Design
- Modern glassmorphism effects
- Smooth animations and transitions
- Dark mode support (automatic)
- Responsive design (mobile, tablet, desktop)
- Custom scrollbar styling
- Hover effects and micro-interactions
- Gradient text and cards
- Professional color palette

### 📊 Dashboard Stats
Real-time statistics showing:
- Total Leads
- Clinics without website
- Clinics with phone but no website
- Unclaimed businesses
- High priority leads

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- Your Apify Google Maps scraper data

### Installation

1. **Navigate to the project:**
   ```bash
   cd lead-dashboard
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Add your data:**
   Replace the sample data in `src/data/clinics.json` with your actual Apify scraper results. The JSON should follow this structure:
   ```json
   [
     {
       "title": "Clinic Name",
       "categoryName": "Skin care clinic",
       "address": "Full address",
       "neighborhood": "Neighborhood name",
       "street": "Street address",
       "city": "City name",
       "postalCode": "123456",
       "state": "State name",
       "countryCode": "IN",
       "website": "https://example.com" or null,
       "phone": "+91 12345 67890" or null,
       "phoneUnformatted": "+911234567890" or null,
       "claimThisBusiness": true or false,
       "location": {
         "lat": 12.3456,
         "lng": 78.9012
       }
     }
   ]
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
lead-dashboard/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Main dashboard page
│   │   └── globals.css         # Global styles & design system
│   ├── components/
│   │   ├── LeadTable.tsx       # Sortable table with TanStack Table
│   │   ├── LeadCards.tsx       # Card view component
│   │   ├── FilterPanel.tsx     # Advanced filters
│   │   ├── SmartFilters.tsx    # Quick filter buttons
│   │   ├── ExportButtons.tsx   # CSV/JSON export
│   │   └── StatusBadge.tsx     # Lead status selector
│   ├── lib/
│   │   ├── types.ts            # TypeScript interfaces
│   │   ├── utils.ts            # Utility functions
│   │   └── storage.ts          # localStorage handlers
│   └── data/
│       └── clinics.json        # Your clinic data (replace this!)
├── package.json
├── tsconfig.json
└── README.md
```

## 🎯 Usage Guide

### Filtering Leads

1. **Smart Filters** (Top buttons):
   - Click any smart filter button to instantly filter leads
   - Click again to deactivate the filter
   - Only one smart filter can be active at a time

2. **Advanced Filters** (Filter panel):
   - Use dropdowns to filter by website status, phone availability, claim status
   - Select specific neighborhoods or categories
   - Use the search box to find clinics by name or address
   - Combine multiple filters for precise results
   - Click "Clear All" to reset all filters

### Sorting Data

- Click any column header in the table view to sort
- Click again to reverse the sort order
- Sort by: Name, Category, Neighborhood, City, Postal Code, Website, Phone, Claimed status

### Managing Lead Status

- Click on the status badge for any lead
- Select from: New, Contacted, Not Interested, Follow Up
- Status is automatically saved to your browser's localStorage
- Status persists across sessions

### Exporting Data

- Use the "Export CSV" or "Export JSON" buttons in the top right
- Only filtered results will be exported
- Files include lead status information
- Filename includes the current date

### Viewing Options

- Toggle between **Table View** and **Card View** using the buttons
- Table view is best for sorting and detailed comparison
- Card view is more visual and mobile-friendly

## 🛠️ Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **TanStack Table v8** - Powerful table library
- **Lucide React** - Beautiful icon set
- **Inter Font** - Premium typography

## 💡 Tips for Best Results

### Finding High-Quality Leads

1. **Start with Smart Filters:**
   - "High Priority Leads" shows clinics without websites but with phone numbers
   - These are often the easiest to convert

2. **Export Your Results:**
   - Filter to your target audience
   - Export to CSV for use in your CRM or email tool
   - Export to JSON for custom integrations

3. **Track Your Progress:**
   - Mark leads as "Contacted" when you reach out
   - Use "Follow Up" for warm leads
   - "Not Interested" to filter out dead ends

4. **Combine Filters:**
   - Example: Filter by specific neighborhood + no website
   - Example: Unclaimed businesses in a particular city

### Data Management

- **Refresh Your Data:** Simply replace `src/data/clinics.json` with new Apify results
- **Backup Status:** Your lead status is in localStorage - export it before clearing browser data
- **Multiple Locations:** Create separate instances for different cities/regions

## 🎨 Customization

### Change Colors

Edit `src/app/globals.css` to customize the color scheme:
```css
:root {
  --primary: #6366f1;  /* Change primary color */
  --accent: #8b5cf6;   /* Change accent color */
  /* ... other colors ... */
}
```

### Modify Page Size

In `src/components/LeadTable.tsx`, change the pagination page size:
```typescript
initialState: {
  pagination: {
    pageSize: 20,  // Change to your preferred page size
  },
},
```

### Add Custom Filters

1. Add filter state in `src/lib/types.ts`
2. Add UI in `src/components/FilterPanel.tsx`
3. Add logic in `src/app/page.tsx` in the `filteredClinics` useMemo

## 📝 License

MIT License - feel free to use this for your business!

## 🤝 Contributing

This is a standalone project for lead management. Feel free to fork and customize for your needs!

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy

### Build for Production

```bash
npm run build
npm run start
```

## 📧 Support

If you encounter issues:
1. Make sure your JSON data matches the required format
2. Check browser console for errors
3. Ensure Node.js 18+ is installed
4. Clear browser cache and localStorage if needed

---

**Made with ❤️ for Lead Generation Professionals**
