import { createFileRoute, Link } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { AuthGate } from '@/components/auth-gate';
import { AgreementPanel } from '@/components/agreement-panel';
import { getPortal } from '@/lib/recruitment.functions';
import { getAcceptances } from '@/lib/agreement.functions';
import { pageHead } from '@/lib/content';
import { torontoTime } from '@/lib/downloads';
export const Route = createFileRoute('/portal')({ head: () => pageHead('Applicant Portal', 'Manage your private CIMSR application and official volunteer agreement.'), component: () => <AuthGate><Portal/></AuthGate> });
function Portal() {
  const load = useServerFn(getPortal); const loadReceipts = useServerFn(getAcceptances);
  const applications = useQuery({ queryKey: ['portal'], queryFn: () => load() });
  const receipts = useQuery({ queryKey: ['acceptances'], queryFn: () => loadReceipts() });
  return <div className="container-wide py-12"><p className="eyebrow">Your appointment journey</p><h1 className="text-4xl my-5">Applicant Portal</h1>{applications.isPending && <p role="status">Loading your applications…</p>}{applications.error && <p role="alert">{applications.error.message}</p>}{receipts.error && <p role="alert">{receipts.error.message} <button className="underline" onClick={() => receipts.refetch()}>Retry records</button></p>}{applications.data?.length === 0 && <div className="panel"><p className="subtle mb-4">You have not submitted an application yet.</p><Link className="btn btn-navy" to="/apply">Start your application</Link></div>}{applications.data?.map(a => { const receipt = receipts.data?.find(r => r.application_id === a.id); return <article key={a.id} className="mb-10"><div className="panel"><span className="badge">{a.status}</span><h2 className="text-2xl mt-3">{a.track}</h2><p className="subtle">{a.full_name} • {a.credentials}</p>{a.interview_slots && <p className="subtle mt-4">Interview: {torontoTime(a.interview_slots.starts_at)}</p>}</div>{!receipts.isPending && !receipts.error && <AgreementPanel application={a} {...(receipt ? { acceptance: receipt } : {})}/>}</article>; })}</div>;
}