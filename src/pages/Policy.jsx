import { Fragment } from 'react';
import PageHero from '../components/PageHero';

const termsContent = [
  ['Using this demo', 'MediSphere is a sample website. Its forms do not create real bookings, payments, or service requests.'],
  ['Your information', 'Use sample details only. Do not enter real patient or payment information.'],
  ['Appointments', 'Appointment details stay in this browser and are for demonstration only.'],
  ['Questions', 'If you have questions about this demo, contact the project team.'],
];

const privacyContent = [
  ['Demo data', 'Sign-in details are kept in this browser session. Appointment records are saved in local storage on this device.'],
  ['Not a medical service', 'This demo does not send appointment or emergency requests to a hospital.'],
  ['External service', 'The doctor directory may load sample profiles from DummyJSON.'],
  ['Questions', 'If you have questions about this demo, contact the project team.'],
];

export default function Policy({ terms }) {
  const content = terms ? termsContent : privacyContent;

  return (
    <>
      <PageHero title={terms ? 'Terms & Conditions.' : 'Privacy Policy'}>
        {terms
          ? 'The rules that govern your use of MediSphere services.'
          : 'How we collect, use, and safeguard your information.'}
      </PageHero>

      <section className="section-sm">
        <div className="container">
          <div className="prose reveal">
            {!terms && (
              <p>
                This is a front-end demo, not a secure patient portal. Its data stays in your browser and is not
                protected as medical information. Please use sample details only.
              </p>
            )}
            {content.map(([title, text]) => (
              <Fragment key={title}>
                <h2>{title}</h2>
                <p>{text}</p>
              </Fragment>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
