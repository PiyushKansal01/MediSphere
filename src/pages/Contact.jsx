import { Fragment, useState } from 'react';
import PageHero from '../components/PageHero';
import { contactInfo } from '../data/siteData';
import { Field } from '../components/FormFields';

function DemoForm() {
  const [sent, setSent] = useState(false);

  return (
    <form onSubmit={event => {
      event.preventDefault();
      setSent(true);
      event.currentTarget.reset();
    }}>
      <div className="form-grid">
        <Field label="Name" placeholder="Your full name" />
        <Field label="Email" type="email" placeholder="you@example.com" />
      </div>
      <div className="form-grid">
        <Field label="Subject" placeholder="How can we help?" />
        <Field label="Mobile" placeholder="+91 ..." />
      </div>
      <div className="form-group">
        <label>Message</label>
        <textarea className="form-control" required placeholder="Share a few details..." />
      </div>
      <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Send message</button>
      {sent && <p role="status">Thanks for trying the form. Messages aren't sent from this demo.</p>}
    </form>
  );
}

export default function Contact() {
  return (
    <>
      <PageHero title="Let's talk">Questions, appointments, emergencies — we're always listening.</PageHero>
      <section className="section-sm">
        <div className="container">
          <div className="contact-grid">
            <div className="reveal">
              {contactInfo.map(([title, text]) => (
                <div className="info-card" key={title}>
                  <div className="ico">+</div>
                  <div>
                    <h4>{title}</h4>
                    <p>{text.split('|').map((line, i) => <Fragment key={line}>{i > 0 && <br />}{line}</Fragment>)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="glass reveal" style={{ padding: 36 }}>
              <h3 style={{ fontSize: '1.4rem', marginBottom: 8 }}>Send us a message</h3>
              <p className="text-dim" style={{ fontSize: 14, marginBottom: 24 }}>
                This demo lets you try the form, but it doesn't send messages.
              </p>
              <DemoForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
