import Link from 'next/link';
import { ANNUAL, BOOSTER } from '@/lib/data';

// The offer shown on chapter pages and after a test. cls: 'class-8' | 'class-9' | 'class-10'.
// Class 10 sees Board Booster; Class 8 and 9 are invited to register for the annual-exam batch while it is being planned.
export default function BoosterPromo({ cls, where = 'page' }) {
  if (cls === 'class-10') return (<div className="banner promo" style={{ marginTop: where === 'test' ? '1.2rem' : '2rem' }}>
    <div>
      <span className="badge live">LIVE · {BOOSTER.seats} SEATS PER BOARD</span>
      <h2>Board Booster 2027: live Class 10 Maths crash course</h2>
      <p>Starts {BOOSTER.starts}. Live classes 9:00-10:30 pm, a test after every chapter and 4 full mock papers. CBSE and ICSE. {BOOSTER.fee} for the full course.</p>
    </div>
    <Link className="btn btn-sun" href="/board-booster">See the batch</Link>
  </div>);
  if (ANNUAL.classes.includes(cls)) return (<div className="banner promo" style={{ marginTop: where === 'test' ? '1.2rem' : '2rem' }}>
    <div>
      <span className="badge live">ANNUAL EXAM</span>
      <h2>Annual exam coming? Join the live revision batch</h2>
      <p>A short live batch to revise the whole {cls === 'class-8' ? 'Class 8' : 'Class 9'} syllabus before the school annual exam. Leave your number and we will message you the dates and fee.</p>
    </div>
    <Link className="btn btn-sun" href={`/enquiry?cls=${cls}&for=annual`}>Tell me the dates</Link>
  </div>);
  return null;
}
