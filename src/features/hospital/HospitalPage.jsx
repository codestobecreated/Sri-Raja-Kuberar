'use client';
import { useState } from 'react';
import { ActionBar } from '@/components/shared';
import { AppLink, Button } from '@/components/ui';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { AppointmentSection } from './AppointmentSection';
import { HospitalHero } from './HospitalHero';
import { ChildSection, GeneralSection, MedicineSection, PhysioSection, SiddhaSection, VisitSection } from './TreatmentSections';

export function HospitalPage() {
  const { site } = useCatalog(), { tx } = useLanguage();
  const [department, setDepartment] = useState('General Medicine'); // chosen by the "Book …" buttons too
  return (
    <>
      <HospitalHero />
      <GeneralSection onBook={setDepartment} />
      <SiddhaSection onBook={setDepartment} />
      <ChildSection onBook={setDepartment} />
      <PhysioSection onBook={setDepartment} />
      <MedicineSection />
      <AppointmentSection department={department} onDepartment={setDepartment} />
      <VisitSection />
      <ActionBar until="appointment" label={tx('Call the hospital', 'அழைக்க')} price={<AppLink href={`tel:${site.phoneRaw}`} className="text-base whitespace-nowrap text-emerald-900">{site.phone}</AppLink>}>
        <Button href="#appointment" className="!px-5 whitespace-nowrap">{tx('Book appointment', 'முன்பதிவு')}</Button>
      </ActionBar>
    </>
  );
}
