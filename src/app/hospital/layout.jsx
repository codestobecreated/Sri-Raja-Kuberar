import { HospitalShell } from '@/features/hospital/HospitalShell';

export const metadata = {
  title: { absolute: 'Viralli Herbal Hospital, Chennai: Siddha medicine and physiotherapy' },
  description: 'Viralli Herbal Hospital, North Poonamallee: general medicine, Siddha medicine, physiotherapy and Viralli Herbal Pharma. Book an appointment online.',
  icons: { icon: '/assets/hospital-icon.png', apple: '/assets/hospital-icon.png' },
  manifest: null, // the installable app is the temple's
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#022c22' };

export default function HospitalLayout({ children }) {
  return <HospitalShell>{children}</HospitalShell>;
}
