// Long-form write-ups for completed projects; each one gets its own page at #project/<id>.
// Drop real screenshots in public/projects/ and list them in `screens` to replace the cover placeholder.
export interface CaseStudy {
  /** who it was built for */
  client: string
  platform: 'Web' | 'Mobile'
  /** title of the matching entry in data/disciplines */
  service: string
  challenge: string
  approach: string
  result: string
  /** how the system earns or saves the client money */
  impact: string[]
  /** framed device mockup shown whole at the top of the page (instead of the cropped cover photo) */
  mockup?: string
  screens?: { src: string, kind: 'desktop' | 'mobile' }[]
}

export const caseStudies: Record<string, CaseStudy> = {
  ojt: {
    client: 'A university',
    platform: 'Web',
    service: 'Full-Stack Web Development',
    challenge: 'Running internships means coordinating students, faculty and partner companies at once: attendance, tasks, evaluations and paperwork like DTRs, MOAs and LOAs, spread across many people and channels.',
    approach: 'One platform with separate portals for students, faculty, company HR, supervisors and admins. Attendance is geofenced with selfie verification, and job postings, tasks, evaluations, documents, messaging and announcements all live in one place behind role-based dashboards. Built with PHP, MySQL and JavaScript.',
    result: 'Completed: the whole internship program runs from one centralized system, and every role sees only what it needs.',
    impact: ["Paperwork replaced by one system", "Faked attendance gets caught", "Every intern's status at a glance"],
    mockup: '/projects/ojt/cover.webp',
    screens: [
      { src: '/projects/ojt/dashboard.webp', kind: 'desktop' },
      { src: '/projects/ojt/mobile.webp', kind: 'mobile' },
    ],
  },
  attendance: {
    client: 'A government office',
    platform: 'Web',
    service: 'Full-Stack Web Development',
    challenge: 'The office needed employee attendance that is reliable and hard to fake, with logs and schedules that admins can manage without manual record-keeping.',
    approach: 'Facial recognition attendance, with employee registration and face capture built in. An ASP.NET Core MVC application runs the admin and employee portals, a Python FastAPI service works alongside it, and MySQL holds attendance logs and schedules — all deployed with a responsive dashboard.',
    result: 'Completed: attendance is logged by face, and admins manage employees, schedules and logs from one dashboard.',
    impact: ["No more buddy punching", "Payroll-ready logs, no encoding", "Schedules managed in minutes"],
    mockup: '/projects/attendance/cover.webp',
    screens: [
      { src: '/projects/attendance/dashboard.webp', kind: 'desktop' },
      { src: '/projects/attendance/mobile.webp', kind: 'mobile' },
    ],
  },
  'case-reporting': {
    client: 'A local government unit',
    platform: 'Web',
    service: 'Business Systems & Automation',
    challenge: 'VAWC case reports are highly sensitive. They have to reach the right community, barangay and agency users — and nobody else — while still giving officials a clear picture of what is happening in the area.',
    approach: 'Secure case reporting and management with role-based access, generated case references, evidence management and audit trails. Interactive Leaflet maps and heatmaps show where cases cluster without exposing personal data. Built in PHP 8.2 on an MVC structure with MySQL.',
    result: 'Completed: a secure reporting and monitoring platform for the community. Everything shown in this portfolio uses fictional demo data.',
    impact: ["Faster reports, less paperwork", "Audit trails protect every record", "Maps show where to focus"],
    mockup: '/projects/case-reporting/cover.webp',
    screens: [
      { src: '/projects/case-reporting/dashboard.webp', kind: 'desktop' },
      { src: '/projects/case-reporting/mobile.webp', kind: 'mobile' },
    ],
  },
  cosmetic: {
    client: 'A cosmetics business',
    platform: 'Mobile',
    service: 'Mobile Apps',
    challenge: 'The business sells both online and in store, and needed one system that keeps products, inventory, orders and staff access in sync across both.',
    approach: 'A React Native and TypeScript app gives customers a catalog with variants, cart, checkout, messaging and order tracking. Behind it, a Node.js and Express API with Prisma and PostgreSQL powers inventory and order management, a POS for walk-in customers, and employee accounts with configurable permissions.',
    result: 'Completed: online orders, walk-in sales, inventory and staff all run from one shared backend.',
    impact: ["Sells 24/7, not just store hours", "One stock count, no overselling", "Only the right staff change prices"],
    mockup: '/projects/cosmetic/cover.webp',
    screens: [
      { src: '/projects/cosmetic/dashboard.webp', kind: 'desktop' },
      { src: '/projects/cosmetic/mobile.webp', kind: 'mobile' },
    ],
  },
  gym: {
    client: 'A fitness center',
    platform: 'Web',
    service: 'Business Systems & Automation',
    challenge: 'A gym juggles memberships, payments, check-ins, classes, trainers and a shop counter, and usually also needs a website that keeps up with all of it. Spread across notebooks and spreadsheets, that becomes slow and error-prone.',
    approach: 'A public website for plans, classes, trainers, the shop and the gallery, connected to an admin panel that runs the gym: QR check-in, members and payments, class and PT scheduling, point of sale with inventory and low-stock alerts, revenue and visit reports, messaging and announcements. Staff roles limit who can do what, an audit log records every change, and the website content is edited from the same panel.',
    result: 'One system runs the front desk, the shop and the website, and the dashboard shows members, revenue and check-ins at a glance.',
    impact: ["Members renew and book online", "Low-stock alerts save sales", "Audit log stops cash leaks"],
    mockup: '/projects/gym/cover.webp',
    screens: [
      { src: '/projects/gym/dashboard.webp', kind: 'desktop' },
      { src: '/projects/gym/mobile.webp', kind: 'mobile' },
    ],
  },
  clothing: {
    client: 'A fashion brand',
    platform: 'Web',
    service: 'Full-Stack Web Development',
    challenge: 'A clothing brand sells the same pieces online and in store, and every item comes in sizes, colours and variants. The storefront has to feel as premium as the clothes, while stock, orders and returns stay accurate behind it.',
    approach: 'An editorial storefront with a bold hero, collections, search, and women and men filters over a catalog of sizes, colours and variants, plus a wishlist, cart and checkout. Behind it, inventory, order tracking, returns and exchanges, a POS with employee permissions, and sales analytics share one React, Node.js and PostgreSQL backend.',
    result: 'A storefront that looks like a fashion label on desktop and phone, with online and in-store sales running on the same stock.',
    impact: ["A premium look for premium prices", "Accurate stock, fewer lost sales", "Returns tracked, not on paper"],
    mockup: '/projects/clothing/cover.webp',
    screens: [
      { src: '/projects/clothing/dashboard.webp', kind: 'desktop' },
      { src: '/projects/clothing/mobile.webp', kind: 'mobile' },
    ],
  },
  coffee: {
    client: 'A coffee shop',
    platform: 'Web',
    service: 'Full-Stack Web Development',
    challenge: 'A café competes on atmosphere as much as on coffee, so its website has to make people want to order. Behind the counter, online orders, walk-ins, the kitchen queue and stock all have to line up.',
    approach: 'A signature-drinks hero that changes colour, artwork and price with each featured drink, then a full menu with categories and customisation, promos, rewards, an open-now badge, visit info and order tracking. Online orders, pickups and table reservations flow into a POS and kitchen queue, with inventory and sales reporting behind them, all on a React and Node.js stack.',
    result: 'A storefront that feels like the café itself, with online orders, walk-ins and the kitchen working from the same queue.',
    impact: ["More orders, no extra staff", "Rewards bring regulars back", "Less waste in the kitchen"],
    mockup: '/projects/coffee/cover.webp',
    screens: [
      { src: '/projects/coffee/dashboard.webp', kind: 'desktop' },
      { src: '/projects/coffee/mobile.webp', kind: 'mobile' },
    ],
  },
  bar: {
    client: 'A cocktail bar',
    platform: 'Web',
    service: 'Full-Stack Web Development',
    challenge: 'A bar sells a mood as much as its drinks, so the website has to feel like the room after dark. Behind the scenes, reservations, events, promotions, stock and guest messages all pile up on busy nights.',
    approach: 'A moody public site with a cocktail menu, events, a gallery, visit info and a promo banner, all leading to table reservations. Behind it, a back-of-house panel runs reservations, a calendar, tables and customers, the menu, events, promotions and inventory, plus reports, a messages inbox, site content and gallery editing, and staff roles.',
    result: 'A website that looks like the bar itself, and a dashboard that shows tonight\'s covers, pending requests, low stock and sales at a glance.',
    impact: ["Tables booked online, not by DM", "Promos fill the slow early hours", "Low stock flagged before service"],
    mockup: '/projects/bar/cover.webp',
    screens: [
      { src: '/projects/bar/dashboard.webp', kind: 'desktop' },
      { src: '/projects/bar/mobile.webp', kind: 'mobile' },
    ],
  },
  hotel: {
    client: 'A beach resort',
    platform: 'Web',
    service: 'Business Systems & Automation',
    challenge: 'A resort has to sell its rooms online while the front desk keeps arrivals, departures, housekeeping, maintenance, the restaurant and payments in step. When bookings, folios and room status live in separate places, rooms sit unsold and balances go uncollected.',
    approach: 'A resort website with rooms and villas, experiences, amenities, offers and a date-and-guest booking bar, plus manage-booking and sign-in for guests. Behind it, a property management panel runs the front office (today view, reservations, room rack, guests), sales (inquiries, quotations, promotions, OTA channels), the property (rooms, room types, rates, housekeeping, maintenance), the restaurant and inventory, and finance with payments and invoices.',
    result: 'Guests book direct from the website, and the Today screen shows occupancy, ADR, RevPAR, arrivals, departures, room status and what needs attention.',
    impact: ["More direct bookings, fewer OTA fees", "Rooms turned around faster", "Outstanding folios get collected"],
    mockup: '/projects/hotel/cover.webp',
    screens: [
      { src: '/projects/hotel/dashboard.webp', kind: 'desktop' },
      { src: '/projects/hotel/mobile.webp', kind: 'mobile' },
    ],
  },
  warehouse: {
    client: 'A distribution company',
    platform: 'Web',
    service: 'Business Systems & Automation',
    challenge: 'A distributor running several warehouses needs to know what stock is where, what is arriving and what has to ship, across every site. Without one live view, orders slip past their promise dates and stock gets miscounted.',
    approach: 'A product website with a live demo, then a command center that shows open orders, approvals, POs to receive and orders ready to dispatch across all sites. Inventory, inbound purchase orders and fulfillment run through an order pipeline from submitted to dispatched, alongside products and warehouses as master data, analytics on inbound and outbound units, and team roles.',
    result: 'One live ledger for every site: managers see inventory value, available units, shipments and orders past their promise date at a glance.',
    impact: ["Late orders flagged before they ship", "Stock counts match across sites", "Reorders happen before stock-outs"],
    mockup: '/projects/warehouse/cover.webp',
    screens: [
      { src: '/projects/warehouse/dashboard.webp', kind: 'desktop' },
      { src: '/projects/warehouse/mobile.webp', kind: 'mobile' },
    ],
  },
  travel: {
    client: 'A tour operator',
    platform: 'Web',
    service: 'Business Systems & Automation',
    challenge: 'Small-group tours sell on trust and atmosphere, but behind every journey are bookings to approve, bank transfers to verify, balances to chase, cancellations to handle and seats to fill on each departure.',
    approach: 'A travel website with journeys, adventure and safari collections, a where-when-travellers search and a clear explanation of how booking works. Behind it, an operations panel handles bookings, departures, tours, payments and customers, with approvals, transfer verification and cancellation requests surfaced on the dashboard. Admin, staff and traveller roles each see only what they should.',
    result: 'Travellers find and book journeys online, and the operations overview shows revenue, confirmed bookings, outstanding balances and how full each future departure is.',
    impact: ["Bookings approved in one click", "Unpaid balances never slip by", "Departures filled, not guessed"],
    mockup: '/projects/travel/cover.webp',
    screens: [
      { src: '/projects/travel/dashboard.webp', kind: 'desktop' },
      { src: '/projects/travel/mobile.webp', kind: 'mobile' },
    ],
  },
}
