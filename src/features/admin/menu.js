import { AppointmentsView } from './views/AppointmentsView';
import { BookingsView } from './views/BookingsView';
import { ContentView } from './views/ContentView';
import { CouponsView } from './views/CouponsView';
import { DarshanView } from './views/DarshanView';
import { DashboardView } from './views/DashboardView';
import { DevoteesView } from './views/DevoteesView';
import { DispatchView } from './views/DispatchView';
import { DonationsView } from './views/DonationsView';
import { EnquiriesView } from './views/EnquiriesView';
import { EventsView } from './views/EventsView';
import { LiveView } from './views/LiveView';
import { MembersView } from './views/MembersView';
import { OrdersView } from './views/OrdersView';
import { PoojasView } from './views/PoojasView';
import { ProductsView } from './views/ProductsView';
import { ReportsView } from './views/ReportsView';
import { ReviewsView } from './views/ReviewsView';
import { SankalpamView } from './views/SankalpamView';
import { SettingsView } from './views/SettingsView';
import { SubscriptionsView } from './views/SubscriptionsView';
import { TemplesView } from './views/TemplesView';
import { VideosView } from './views/VideosView';

/** The side menu; `id` is the part after "#" in the address */
export const MENU = [
  { group: 'Overview', items: [{ id: 'dashboard', icon: 'lucide:chart-column', label: 'Dashboard', View: DashboardView }, { id: 'enquiries', icon: 'lucide:message-circle', label: 'Enquiries', View: EnquiriesView }] },
  { group: 'Hospital', items: [{ id: 'appointments', icon: 'lucide:leaf', label: 'Appointments', View: AppointmentsView }] },
  { group: 'Poojas', items: [
    { id: 'poojas', icon: 'lucide:flame', label: 'Poojas / Yagnas', View: PoojasView },
    { id: 'bookings', icon: 'lucide:receipt', label: 'Bookings', View: BookingsView },
    { id: 'sankalpam', icon: 'lucide:scroll-text', label: 'Sankalpam List', View: SankalpamView },
    { id: 'videos', icon: 'lucide:video', label: 'Pooja Videos', View: VideosView },
    { id: 'live', icon: 'lucide:radio', label: 'Live Stream Scheduler', View: LiveView },
    { id: 'dispatch', icon: 'lucide:package', label: 'Prasadam Dispatch', View: DispatchView },
  ] },
  { group: 'Shop & Giving', items: [
    { id: 'products', icon: 'lucide:shopping-bag', label: 'Products & Stock', View: ProductsView },
    { id: 'orders', icon: 'lucide:truck', label: 'Shop Orders', View: OrdersView },
    { id: 'donations', icon: 'mdi:hands-pray', label: 'Donations & Receipts', View: DonationsView },
    { id: 'darshan', icon: 'lucide:ticket', label: 'Darshan Slots', View: DarshanView },
    { id: 'events', icon: 'lucide:calendar', label: 'Event Registrations', View: EventsView },
    { id: 'subs', icon: 'lucide:repeat', label: 'Subscriptions', View: SubscriptionsView },
    { id: 'members', icon: 'mdi:star', label: 'Memberships', View: MembersView },
    { id: 'coupons', icon: 'lucide:tag', label: 'Coupons & Offers', View: CouponsView },
  ] },
  { group: 'Content', items: [
    { id: 'reviews', icon: 'mdi:star', label: 'Reviews', View: ReviewsView },
    { id: 'content', icon: 'lucide:book-open', label: 'Website Content', View: ContentView },
    { id: 'temples', icon: 'mdi:temple-hindu', label: 'Temples & Priests', View: TemplesView },
  ] },
  { group: 'People & Reports', items: [
    { id: 'users', icon: 'lucide:users', label: 'Devotees / Users', View: DevoteesView },
    { id: 'reports', icon: 'lucide:trending-up', label: 'Payments & Reports', View: ReportsView },
    { id: 'settings', icon: 'lucide:settings', label: 'Settings & Activity Log', View: SettingsView },
  ] },
];
export const MENU_ITEMS = MENU.flatMap(g => g.items);
