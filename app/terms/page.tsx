import type { Metadata } from 'next';
import LegalPage, { type LegalSection } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms of Use — Triple A Studio',
  description:
    'The terms governing your use of the Triple A Studio website and any enquiry you submit through it.',
};

const UPDATED = 'August 6, 2026';

const SECTIONS: LegalSection[] = [
  {
    heading: 'Acceptance of these terms',
    body: [
      'These Terms of Use govern your access to and use of the Triple A Studio website. By using this website you agree to these terms. If you do not agree, please do not use the site.',
      'These terms cover the website only. Any engagement for development, co-development, production support, or live operations work is governed by a separate signed agreement between you and Triple A Studio, which takes precedence over these terms for that work.',
    ],
  },
  {
    heading: 'Use of the website',
    body: ['You may browse this website and submit project enquiries. You agree not to:'],
    bullets: [
      'Use the site in any way that breaches applicable law or regulation.',
      'Attempt to gain unauthorised access to the site, its servers, or any connected system.',
      'Introduce malware, or otherwise interfere with the proper operation or security of the site.',
      'Scrape, harvest, or systematically extract content from the site without our written permission.',
      'Misrepresent your identity or affiliation when contacting us.',
    ],
  },
  {
    heading: 'Intellectual property',
    body: [
      'The website and its content — including text, layout, graphics, and the Triple A Studio name and logo — are owned by Triple A Studio or its licensors and are protected by intellectual property laws.',
      'You may view and print pages for your own business evaluation purposes. You may not reproduce, republish, or commercially exploit any part of the site without our prior written consent.',
    ],
  },
  {
    heading: 'Third-party names and materials',
    body: [
      'Game titles, studio names, engine names, and logos referenced on this site remain the property of their respective owners and are shown for identification and reference only. Their appearance does not imply endorsement, sponsorship, or an active partnership unless we state so explicitly.',
    ],
  },
  {
    heading: 'Enquiries and submissions',
    body: [
      'Information you submit through the enquiry form is handled as described in our Privacy Policy.',
      'Please do not send confidential or proprietary material through the enquiry form. Until a non-disclosure or services agreement is signed, we cannot treat unsolicited submissions as confidential.',
    ],
  },
  {
    heading: 'No professional advice or offer',
    body: [
      'Content on this website is provided for general information. It does not constitute professional advice, a quotation, or a binding offer to provide services. Scope, timelines, and pricing are agreed only in a signed contract.',
    ],
  },
  {
    heading: 'Availability',
    body: [
      'We aim to keep the website available and accurate, but we provide it on an "as is" and "as available" basis. We may change, suspend, or withdraw any part of the site at any time without notice.',
    ],
  },
  {
    heading: 'External links',
    body: [
      'This website may link to third-party sites. We do not control those sites and are not responsible for their content, policies, or practices. Following an external link is at your own risk.',
    ],
  },
  {
    heading: 'Limitation of liability',
    body: [
      'To the fullest extent permitted by law, Triple A Studio is not liable for any indirect, incidental, or consequential loss, or for loss of profit, revenue, data, or business, arising from your use of or inability to use this website.',
      'Nothing in these terms excludes or limits liability that cannot be excluded or limited under applicable law.',
    ],
  },
  {
    heading: 'Changes to these terms',
    body: [
      'We may revise these terms from time to time. The "Last updated" date at the top of this page reflects the current version, and continued use of the site after a change means you accept the revised terms.',
    ],
  },
  {
    heading: 'Contact',
    body: [
      'Questions about these terms can be sent to Triple A Studio using the enquiry form on our homepage, or to the contact address published there.',
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      intro="These terms govern your use of the Triple A Studio website. Project work itself is governed by a separate signed agreement."
      updated={UPDATED}
      sections={SECTIONS}
    />
  );
}
