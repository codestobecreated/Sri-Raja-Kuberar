import { Table } from '@/components/ui';

const PERMISSIONS = ['Bookings', 'Videos', 'Dispatch', 'Shop', 'Donations', 'Reports', 'Settings'];
const ROLES = { 'Super Admin': PERMISSIONS, Manager: PERMISSIONS.slice(0, 6), Priest: ['Bookings', 'Videos'], Dispatch: ['Dispatch', 'Shop'], Accounts: ['Donations', 'Reports'] };
const STAFF = [['Balaji P.', '98400 •••••', 'Super Admin'], ['Sujatha', '98840 •••••', 'Manager'], ['Venkatesa Gurukkal', '94440 •••••', 'Priest'], ['Dispatch desk', '90030 •••••', 'Dispatch']];

export const RolesView = () => (
  <>
    <Table columns={['Role', ...PERMISSIONS]} rows={Object.entries(ROLES).map(([role, allowed]) => [<b key="r">{role}</b>, ...PERMISSIONS.map(p => <input key={p} type="checkbox" aria-label={`${role}: ${p}`} className="accent-temple-600 w-4 h-4" defaultChecked={allowed.includes(p)} disabled={role === 'Super Admin'} />)])} />
    <h2 className="font-bold mt-8 mb-3">Staff</h2>
    <Table columns={['Name', 'Mobile', 'Role']} rows={STAFF} />
  </>
);
