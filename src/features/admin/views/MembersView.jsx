'use client';
import { Table } from '@/components/ui';
import { useRecords } from '@/hooks/useStore';
import { formatDate, formatMoment, rupee, sumOf } from '@/lib/format';
import { membershipRuns } from '@/lib/plans';
import { useCatalog } from '@/providers/CatalogProvider';
import { paidOnly } from '../adminStore';
import { Kpi, PaymentCell, Small } from '../parts';

export function MembersView() {
  const { today } = useCatalog(), members = useRecords('members');
  const until = m => (!m.paid ? '—' : m.per !== 'year' ? 'For life' : m.paidUntil ? <>{formatDate(m.paidUntil)}{m.paidUntil < today && <Small>Ended</Small>}</> : 'Not set');
  return (
    <>
      <div className="grid md:grid-cols-2 gap-4 mb-6"><Kpi label="Members now" value={members.filter(m => membershipRuns(m, today)).length} icon="lucide:users" /><Kpi label="Received (paid)" value={rupee(sumOf(paidOnly(members), 'amount'))} icon="lucide:wallet" /></div>
      <Table columns={['ID', 'Requested', 'Plan', 'Name', 'Amount', 'Member until', 'Payment']} empty="No memberships yet" rows={members.map(m => [m.id, formatMoment(m.created), m.plan, <>{m.name}<Small>{m.mobile}</Small>{(m.nak || m.birthday) && <Small>{[m.nak, m.birthday && `Birthday ${m.birthday}`].filter(Boolean).join(', ')}</Small>}</>, rupee(m.amount), until(m), <PaymentCell kind="members" record={m} />])} />
    </>
  );
}
