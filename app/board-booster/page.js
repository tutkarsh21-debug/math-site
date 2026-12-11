import Link from 'next/link';
import EnquiryForm from '@/components/EnquiryForm';
import { waLink } from '@/lib/contact';
import { BOOSTER } from '@/lib/data';

export const metadata = { title: 'Board Booster 2027: Class 10 Maths Crash Course (CBSE and ICSE)',
  description: 'A live crash course for Class 10 board Maths, CBSE and ICSE. Classes at 9 pm, a test after every chapter and 4 full mock papers before the exam. Rs 1,499.',
  alternates: { canonical: '/board-booster' } };

const STEPS = [
  { t: 'Learn live', d: 'Three classes a week, 9:00 to 10:30 pm. CBSE on Mon, Wed and Fri. ICSE on Tue, Thu and Sat. Missed a class? The recording is up the same night.' },
  { t: 'Test every chapter', d: 'A timed test after each chapter. You see your score and the exact topics where you lost marks.' },
  { t: 'Practise the real paper', d: 'Four full mock board papers in the last weeks, with step-wise answers.' },
  { t: 'Ask your teacher', d: 'A small batch, so doubts are answered in class and on the batch WhatsApp group within 24 hours.' },
  { t: 'Parents stay informed', d: 'A weekly message to parents: tests taken, scores and the chapters that need work.' },
];

const FAQ = [
  { q: 'How is this different from a big online batch?', a: `Each board has at most ${BOOSTER.seats} students, so the teacher knows every student and answers every doubt. Big batches have thousands.` },
  { q: 'Which syllabus does it follow?', a: 'The 2026-27 Class 10 syllabus: CBSE (Maths Standard and Basic) and ICSE.' },
  { q: 'What if I miss a class?', a: 'Every class is recorded and posted the same night.' },
  { q: 'Is it online?', a: 'Yes. Join from any phone or laptop.' },
  { q: 'How do I join and pay?', a: 'Leave your number in the form, or message us on WhatsApp. We reply with the payment details and the joining link, usually within a few hours.' },
];

export default function BoardBooster() {
  const b = BOOSTER;
  const join = waLink('Hi, I want to join Board Booster 2027 (Class 10 Maths). Board: ') || '#join';
  return (<>
    <section className="sp-hero"><div className="wrap">
      <div className="crumbs"><Link href="/">Home</Link><span>/</span><Link href="/live-courses">Live Courses</Link><span>/</span>Board Booster 2027</div>
      <span className="sp-eyebrow"><i className="lv-dot" /> Live crash course · Class 10 · CBSE &amp; ICSE · {b.seats} seats per board</span>
      <h1>Board Booster 2027: <span className="h3-grad">ready for the Maths paper before February</span></h1>
      <p>Live classes at 9 pm with your teacher, a test after every chapter and 4 full mock papers. Starts {b.starts}. CBSE Maths: {b.cbseExam}. ICSE Maths: {b.icseExam}.</p>
      <div className="cta-row" style={{ marginTop: '1.4rem' }}>
        <a className="btn btn-sun" href="#join">Book a seat for {b.fee}</a>
        <a className="btn h3-ghost" href="#free-test">Take a free test first</a>
      </div>
    </div></section>

    <section className="section"><div className="wrap">
      <div className="section-head center"><span className="kicker">How it works</span><h2>Five things, every week until the exam</h2></div>
      <div className="sp-steps">
        {STEPS.map((s, i) => (<div key={s.t} className="sp-step"><b>{i + 1}</b><h3>{s.t}</h3><p>{s.d}</p></div>))}
      </div>
    </div></section>

    <section className="section soft"><div className="wrap">
      <div className="section-head center"><span className="kicker">Schedule</span><h2>Chapters first, then mock papers</h2></div>
      <div className="grid">
        <div className="card course">
          <span className="badge live">CBSE</span>
          <h2>CBSE batch</h2>
          <p>All 14 chapters by late January, then mocks and revision.</p>
          <dl>
            <div><dt>Starts</dt><dd>{b.starts}</dd></div>
            <div><dt>Classes</dt><dd>Mon, Wed, Fri · 9:00-10:30 pm</dd></div>
            <div><dt>Board exam</dt><dd>{b.cbseExam}</dd></div>
          </dl>
        </div>
        <div className="card course">
          <span className="badge live">ICSE</span>
          <h2>ICSE batch</h2>
          <p>All chapters by the end of January, then mocks and revision.</p>
          <dl>
            <div><dt>Starts</dt><dd>{b.starts}</dd></div>
            <div><dt>Classes</dt><dd>Tue, Thu, Sat · 9:00-10:30 pm</dd></div>
            <div><dt>Board exam</dt><dd>{b.icseExam}</dd></div>
          </dl>
        </div>
      </div>
    </div></section>

    <section className="section"><div className="wrap">
      <div className="section-head center"><span className="kicker">Plans</span><h2>Pick one</h2></div>
      <div className="grid">
        <div className="card course">
          <span className="badge live">LIVE</span>
          <h2>Full Course</h2>
          <p><b>{b.fee}</b> · one payment, till the exam</p>
          <ul>
            <li>Live classes and same-night recordings</li>
            <li>A test after every chapter</li>
            <li>4 full mock board papers with answers</li>
            <li>Doubts answered by your teacher</li>
            <li>Weekly progress message to parents</li>
          </ul>
          <a className="btn" href="#join">Book a seat</a>
        </div>
        <div className="card course">
          <span className="badge rec">TESTS</span>
          <h2>Test Series</h2>
          <p><b>{b.testFee}</b> · one payment</p>
          <ul>
            <li>A test after every chapter</li>
            <li>4 full mock board papers with answers</li>
          </ul>
          <a className="btn btn-outline" href="#join">Get the Test Series</a>
        </div>
      </div>
    </div></section>

    <section id="join" className="section soft"><div className="wrap narrow">
      <div className="section-head center"><span className="kicker">Book a seat</span><h2>Leave your number. We will message you today.</h2>
        <p className="muted">We send the payment details and the joining link on WhatsApp.</p></div>
      <EnquiryForm classes={[['class-10', 'Class 10']]} boards={['CBSE', 'ICSE']} cls="class-10" title="Board Booster 2027"
        message="Interested in: Board Booster 2027 (Class 10)" after="Thank you. We will message you on WhatsApp with the payment details and the joining link." />
      {join.startsWith('http') && <p className="center" style={{ marginTop: '1rem' }}>In a hurry? <a href={join}>Message us on WhatsApp</a></p>}
    </div></section>

    <section id="free-test" className="section"><div className="wrap narrow center">
      <div className="section-head"><span className="kicker">Not sure yet?</span><h2>Take a free chapter test</h2></div>
      <p>Timed, with your score and an explanation for every answer as soon as you submit.</p>
      <p className="cta-row" style={{ justifyContent: 'center' }}>
        <Link className="btn btn-sun" href="/tests/class-10/real-numbers">CBSE: Real Numbers</Link>
        <Link className="btn btn-outline" href="/tests/class-10/icse-gst">ICSE: GST</Link>
      </p>
    </div></section>

    <section className="section soft"><div className="wrap" style={{ maxWidth: '46rem' }}>
      <div className="section-head center"><h2>Questions about Board Booster</h2></div>
      {FAQ.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
      <p className="center" style={{ marginTop: '1.4rem' }}><a className="btn btn-sun" href="#join">Book a seat</a></p>
    </div></section>
  </>);
}
