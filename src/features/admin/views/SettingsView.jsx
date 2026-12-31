'use client';
import { Table } from '@/components/ui';
import { useRecords } from '@/hooks/useStore';
import { TrustDetails } from '../TrustDetails';

export function SettingsView() {
  const log = useRecords('adm_log');
  return (
    <>
      <TrustDetails />
      <h2 className="font-bold mt-8 mb-3">Activity log</h2>
      <Table columns={['Time', 'Staff', 'Action']} empty="No activity yet" rows={log.map(l => [l.at, l.by, l.msg])} />
    </>
  );
}
