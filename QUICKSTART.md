# 🚀 Quick Start Guide

## Step 1: Replace Sample Data

Open `src/data/clinics.json` and replace the sample data with your Apify Google Maps scraper results.

Your JSON should look like this:

```json
[
  {
    "title": "Clinic Name Here",
    "categoryName": "Skin care clinic",
    "address": "Full address",
    "neighborhood": "Neighborhood",
    "street": "Street address",
    "city": "City name",
    "postalCode": "123456",
    "state": "State",
    "countryCode": "IN",
    "website": "https://example.com",
    "phone": "+91 12345 67890",
    "phoneUnformatted": "+911234567890",
    "claimThisBusiness": false,
    "location": {
      "lat": 12.3456,
      "lng": 78.9012
    }
  }
]
```

## Step 2: Run the Dashboard

```bash
cd lead-dashboard
npm run dev
```

Open http://localhost:3000

## Step 3: Start Finding Leads!

### Find High-Priority Leads
1. Click the **"High Priority Leads"** smart filter button (pink)
2. This shows clinics with phone numbers but no website - easy targets!

### Export Your List
1. Apply any filters you want
2. Click **"Export CSV"** button in the top right
3. Open in Excel or Google Sheets
4. Start calling!

### Track Your Progress
1. Click on any lead's status badge
2. Mark as "Contacted", "Follow Up", or "Not Interested"
3. Status automatically saves in your browser

## Tips for Maximum Results

**Best Filters for Lead Generation:**
- "No Website" → General prospects
- "Has Phone but No Website" → Call-ready leads
- "Unclaimed Business" → Low competition
- "High Priority Leads" → Best ROI

**Export Workflows:**
1. Filter by neighborhood → Export CSV → Target specific areas
2. Filter by category → Export CSV → Niche targeting
3. Search by keyword → Export CSV → Competitor research

**Status Management:**
- **New** (Blue) → Fresh leads
- **Contacted** (Green) → Already reached out
- **Follow Up** (Yellow) → Warm leads
- **Not Interested** (Red) → Skip these

## Keyboard Shortcuts

- Click column headers to sort
- Use search box for quick filtering
- Toggle Table/Card views for different perspectives

## Need More Data?

Simply replace `src/data/clinics.json` with new Apify results anytime!

---

**Pro Tip:** Export "High Priority Leads" first - these convert best! 🔥
