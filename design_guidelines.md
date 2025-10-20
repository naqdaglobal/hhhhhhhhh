# Personal Accounting App - Design Guidelines

## Design Approach

**Selected Approach:** Hybrid (Design System + Fintech Reference)
- **Primary System:** Material Design principles for data-heavy interfaces
- **Reference Inspiration:** Mint, YNAB, Stripe Dashboard
- **Justification:** Utility-focused finance application requiring clarity, trust, and efficient data processing

## Core Design Principles

1. **Clarity First:** Financial data must be immediately scannable
2. **Trust & Security:** Professional aesthetic that instills confidence
3. **Data Hierarchy:** Visual weight guides attention to critical information
4. **Responsive Precision:** Perfect alignment across all viewport sizes

---

## Color Palette

### Light Mode
- **Primary:** 220 90% 56% (Trust blue - financial credibility)
- **Success/Income:** 142 71% 45% (Wealth green)
- **Danger/Expense:** 0 84% 60% (Alert red)
- **Warning:** 38 92% 50% (Attention amber)
- **Background:** 0 0% 100% (Pure white)
- **Surface:** 220 14% 96% (Subtle gray cards)
- **Text Primary:** 220 9% 15% (Near black)
- **Text Secondary:** 220 9% 46% (Muted gray)

### Dark Mode
- **Primary:** 220 90% 65% (Brighter blue for contrast)
- **Success/Income:** 142 71% 55% (Lifted green)
- **Danger/Expense:** 0 84% 65% (Softer red)
- **Warning:** 38 92% 60%
- **Background:** 220 13% 8% (Deep navy-black)
- **Surface:** 220 12% 12% (Elevated cards)
- **Text Primary:** 0 0% 98% (Almost white)
- **Text Secondary:** 220 9% 70% (Light gray)

---

## Typography

**Font Families:**
- **Primary:** Inter (Google Fonts) - clean, highly legible for data
- **Monospace:** JetBrains Mono - for currency values and account numbers

**Hierarchy:**
- **H1 (Page Titles):** 2.25rem (36px), font-semibold, tracking-tight
- **H2 (Section Headers):** 1.875rem (30px), font-semibold
- **H3 (Card Titles):** 1.25rem (20px), font-medium
- **Body:** 1rem (16px), font-normal
- **Small/Meta:** 0.875rem (14px), font-normal
- **Currency Values:** Monospace, font-bold, 1.5rem-2rem depending on context

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- **Card Padding:** p-6 (desktop), p-4 (mobile)
- **Section Spacing:** mb-8 between major sections
- **Component Gaps:** gap-4 for grids, gap-2 for inline elements
- **Page Margins:** px-4 md:px-6 lg:px-8

**Grid System:**
- **Dashboard:** 3-column stat cards on lg+, 1-column on mobile
- **Transaction Table:** Full-width with responsive horizontal scroll
- **Charts:** 2-column on lg+ (income/expense breakdown), stacked on mobile

---

## Component Library

### Navigation
- **Top Bar:** Fixed header with app logo, balance summary, user menu
- **Sidebar (Desktop):** Collapsible navigation (Dashboard, Transactions, Categories, Reports)
- **Mobile:** Bottom navigation bar with 4 primary actions

### Dashboard Cards
- **Stat Cards:** Elevated surface with icon, label, large numeric value, trend indicator
- **Quick Add Button:** Prominent FAB (Floating Action Button) in primary color
- **Chart Cards:** White/dark surface with title, legend, and responsive chart area

### Transaction Entry Form
- **Modal Overlay:** Centered, max-w-md, with backdrop blur
- **Fields:** Type toggle (Income/Expense), amount input (large, monospace), date picker, category dropdown, description textarea
- **Buttons:** Primary save (full-width on mobile), secondary cancel

### Transaction History
- **Table Layout:** Sticky header, alternating row colors for scannability
- **Columns:** Date, Description, Category (badge), Amount (color-coded: green for income, red for expense)
- **Row Actions:** Icon buttons for edit/delete on hover (desktop), swipe actions (mobile)
- **Filters:** Sticky filter bar above table (date range, category, type)

### Category Management
- **Grid Cards:** Color-coded category badges with icon, name, transaction count
- **Quick Actions:** Inline add/edit without modal for efficiency

### Data Visualization
- **Line Chart:** Monthly income vs expenses trend over 12 months
- **Donut Chart:** Expense breakdown by category
- **Bar Chart:** Monthly comparison (current vs previous period)
- **Library:** Chart.js or Recharts with custom color tokens

### Buttons & Actions
- **Primary:** Solid background, white text, hover lift
- **Secondary:** Outline style with primary border
- **Danger:** Red background for destructive actions
- **Icon Buttons:** 40x40px touch targets, subtle hover state

### Forms & Inputs
- **Text Fields:** Border on all states, focus ring in primary color
- **Currency Input:** $ prefix, right-aligned numeric value, monospace
- **Dark Mode:** Maintain consistent input backgrounds (not transparent)
- **Validation:** Inline error messages in danger color below field

---

## Animations

**Minimal & Purposeful:**
- **Stat Changes:** Number counter animation when values update (0.5s ease)
- **Card Entrance:** Subtle fade-in on dashboard load (stagger 50ms)
- **No scroll animations** - keep interface snappy

---

## Images

**No Hero Section** - This is a utility app, not marketing
**Icon Usage:**
- **Library:** Heroicons (outline for navigation, solid for states)
- **Custom Icons:** Use CDN or placeholder comments for specialized financial icons

---

## Key Layout Specifications

### Dashboard Page
1. Top stat cards row (Total Balance, Monthly Income, Monthly Expenses)
2. Two-column chart section (Income/Expense Trend + Category Breakdown)
3. Recent transactions preview (last 10 with "View All" link)

### Transactions Page
1. Filter/search bar
2. Quick add transaction button
3. Full transaction table with pagination
4. Empty state illustration when no transactions exist

### Responsive Behavior
- **Desktop (1024px+):** Sidebar + main content
- **Tablet (768-1023px):** Collapsible sidebar
- **Mobile (<768px):** Bottom nav, single column, swipe gestures

---

**Design Priority:** Clarity, trust, and efficiency over visual flair. Every pixel serves the user's financial decision-making.