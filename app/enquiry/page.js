import Link from 'next/link';
import EnquiryForm from '@/components/EnquiryForm';
import { BOARDS, CLASSES, SITE } from '@/lib/data';

export const metadata = { title: 'Enquiry', description: 'Ask about MathSetu live courses for Class 8, 9 and 10 Maths.' };

// /enquiry?cls=class-9&for=annual opens the form with the class chosen and a note on what the parent wants.
const FOR = { annual: 'Annual exam revision batch', booster: 'Board Booster 2027 (Class 10)' };

export default async function Enquiry({ searchParams }) {
  const q = (await searchParams) || {};
  const cls = CLASSES[q.cls] ? q.cls : '';
  const message = FOR[q.for] ? `Interested in: ${FOR[q.for]}` : '';
  return (<>
    <div className="page-head"><div className="wrap">
      <div className="crumbs"><Link href="/">Home</Link><span>/</span>Enquiry</div>
      <h1>Enquiry</h1>
      <p>Tell us the student's name, class and board, and we will get back to you about live courses.</p>
    </div></div>
    <section className="section"><div className="wrap">
      <EnquiryForm classes={Object.entries(CLASSES).map(([k, c]) => [k, c.label])} boards={BOARDS} cls={cls} message={message} />
      <p className="muted small" style={{marginTop:'1rem'}}>You can also message us on <a href={SITE.telegram}>Telegram</a>.</p>
    </div></section>
  </>);
}
