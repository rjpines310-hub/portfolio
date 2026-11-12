import type { SkillGroup } from '../types'

// Industries covered by the projects in data/projects (completed systems and business prototypes).
// Shaped like skill groups so the zero-gravity box can show them.
export const industries: SkillGroup[] = [
  {
    title: 'Public sector & education', icon: 'briefcase',
    description: 'Universities, government offices and local communities: internships, attendance and case reporting.',
    featured: ['Education', 'Government'],
    items: ['Education', 'Government', 'Community services', 'Internships & OJT'],
  },
  {
    title: 'Retail & commerce', icon: 'shopping-cart',
    description: 'Online and in-store selling, stock and fulfilment: cosmetics, apparel and warehousing.',
    featured: ['E-commerce'],
    items: ['E-commerce', 'Beauty & cosmetics', 'Fashion & apparel', 'Warehousing', 'Logistics'],
  },
  {
    title: 'Food & hospitality', icon: 'globe',
    description: 'Menus, orders, reservations and bookings for cafés, bars, hotels and travel agencies.',
    featured: ['Hotels & resorts'],
    items: ['Coffee shops', 'Restaurants', 'Bars & nightlife', 'Hotels & resorts', 'Travel & tours'],
  },
  {
    title: 'Fitness & lifestyle', icon: 'smartphone',
    description: 'Memberships, class schedules and personal training bookings for gyms.',
    items: ['Gyms & fitness', 'Personal training'],
  },
]
