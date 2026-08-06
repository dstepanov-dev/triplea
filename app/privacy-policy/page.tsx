import type { Metadata } from 'next';
import LegalPage, { type LegalSection } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy — Triple A Studio',
  description:
    'How Triple A Studio collects, uses, and protects personal data submitted through this website.',
};

const UPDATED = 'August 6, 2026';

const SECTIONS: LegalSection[] = [
  {
    heading: 'Who we are',
    body: [
      'Triple A Studio ("we", "us", "our") operates this website and provides AAA game development, co-development, production support, and live operations services.',
      'This policy explains what personal data we collect through this website, why we collect it, and what rights you have over it. If you have questions, contact us using the details in the "Contact us" section below.',
    ],
  },
  {
    heading: 'Data we collect',
    body: ['We only collect data you actively provide, plus limited technical data needed to operate the site.'],
    bullets: [
      'Contact details you submit through the project enquiry form — name, email address, company name, and the content of your message.',
      'Technical data your browser sends automatically, such as IP address, browser type, device type, and referring page.',
      'Usage data about which pages you visit and how you navigate the site, where analytics are enabled.',
    ],
  },
  {
    heading: 'How we use your data',
    body: ['We use personal data only for the purposes below, and we do not sell it.'],
    bullets: [
      'To respond to your enquiry and discuss a potential project.',
      'To provide, maintain, and improve our services and this website.',
      'To keep records required for our legitimate business and accounting purposes.',
      'To comply with legal obligations that apply to us.',
    ],
  },
  {
    heading: 'Legal basis for processing',
    body: [
      'Where the GDPR applies, we rely on your consent when you submit an enquiry form, on our legitimate interest in operating and securing this website, and on compliance with legal obligations where applicable.',
      'You may withdraw consent at any time; this does not affect the lawfulness of processing carried out before withdrawal.',
    ],
  },
  {
    heading: 'Cookies and analytics',
    body: [
      'This website uses cookies and similar technologies that are strictly necessary for the site to function, and may use analytics cookies to understand aggregate traffic patterns.',
      'You can block or delete cookies through your browser settings. Blocking strictly necessary cookies may affect how parts of the site behave.',
    ],
  },
  {
    heading: 'Sharing and third parties',
    body: [
      'We share personal data only with service providers who help us operate this website and our business — for example hosting, email delivery, and analytics providers — and only to the extent needed to perform those services.',
      'We may also disclose data where required by law, regulation, or valid legal process.',
    ],
  },
  {
    heading: 'International transfers',
    body: [
      'We work with clients and service providers in multiple countries, so your data may be processed outside your country of residence. Where required, we put appropriate safeguards in place for such transfers.',
    ],
  },
  {
    heading: 'Data retention',
    body: [
      'We keep enquiry data for as long as needed to respond to you and to maintain a record of our business communications, then delete or anonymise it. Where a project proceeds, we retain records for the duration of the engagement and any period required by law.',
    ],
  },
  {
    heading: 'Your rights',
    body: ['Depending on where you live, you may have the following rights over your personal data.'],
    bullets: [
      'Access — request a copy of the personal data we hold about you.',
      'Rectification — ask us to correct data that is inaccurate or incomplete.',
      'Erasure — ask us to delete your personal data, subject to legal retention requirements.',
      'Restriction and objection — ask us to limit or stop certain processing.',
      'Portability — receive your data in a structured, machine-readable format.',
      'Complaint — lodge a complaint with your local data protection authority.',
    ],
  },
  {
    heading: 'Security',
    body: [
      'We apply reasonable technical and organisational measures to protect personal data against unauthorised access, loss, or misuse. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.',
    ],
  },
  {
    heading: "Children's privacy",
    body: [
      'This website is intended for business use and is not directed at children. We do not knowingly collect personal data from children.',
    ],
  },
  {
    heading: 'Changes to this policy',
    body: [
      'We may update this policy from time to time. The "Last updated" date at the top of this page reflects the most recent revision, and material changes will be made clear on this page.',
    ],
  },
  {
    heading: 'Contact us',
    body: [
      'To exercise your rights or ask questions about this policy, contact Triple A Studio using the enquiry form on our homepage, or write to the contact address published there.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This policy explains what personal data Triple A Studio collects through this website, how we use it, and the rights you have over it."
      updated={UPDATED}
      sections={SECTIONS}
    />
  );
}
