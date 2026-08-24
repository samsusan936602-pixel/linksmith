import { LegalPage } from '@/components/LegalPage';

export const metadata = { title: 'Privacy Policy · LINKSMITH' };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="August 3, 2026">
      <p>
        CHROQBNOS BEQCVND LLC, operating as LINKSMITH (&ldquo;LINKSMITH,&rdquo;
        &ldquo;we,&rdquo; &ldquo;us&rdquo;), respects your privacy. This
        policy explains what personal data we collect, how we use it, and the
        rights you have under the Colorado Privacy Act (CPA), other applicable
        U.S. laws, and the CAN-SPAM Act. It applies to purchases and browsing at
        chroqbnosbeqcvnd.com.
      </p>

      <div>
        <h2 className="font-serif text-xl text-ink">1. Information we collect</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>
            <strong>Information you provide:</strong> name, email, shipping and
            billing address, phone number, and order details.
          </li>
          <li>
            <strong>Payment data:</strong> processed by our PCI-compliant payment
            processor (Stripe). We do not store full card numbers, CVC codes, or
            PINs on our servers.
          </li>
          <li>
            <strong>Automatic data:</strong> IP address, device and browser type,
            pages viewed, and cookies or similar technologies.
          </li>
          <li>
            <strong>Sensitive data:</strong> We do not collect or process
            sensitive personal data as defined under the CPA (e.g., racial/ethnic
            origin, religious beliefs, mental/physical health conditions,
            genetic/biometric data, or personal data of a known child). If you
            believe we have inadvertently collected such data, please contact us
            and we will delete it.
          </li>
        </ul>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">2. Legal basis for processing</h2>
        <p className="mt-2">
          We process your personal data under the following legal bases:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li><strong>Consent:</strong> when you create an account, subscribe to our newsletter, or opt into marketing emails.</li>
          <li><strong>Contract performance:</strong> to process and fulfill your orders, including shipping and returns.</li>
          <li><strong>Legitimate business interests:</strong> to detect fraud, secure our website, and improve our services.</li>
          <li><strong>Legal compliance:</strong> to meet tax, accounting, and regulatory obligations under Colorado and U.S. federal law.</li>
        </ul>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">3. How we use your data</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Process, fulfill, and support your orders.</li>
          <li>Provide customer service and respond to inquiries.</li>
          <li>Send marketing emails where you have opted in (you may opt out anytime).</li>
          <li>Detect fraud and secure our website.</li>
          <li>Comply with legal obligations, including tax reporting and record retention.</li>
          <li>Analyze and improve our products, services, and website performance.</li>
        </ul>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">4. Your Colorado privacy rights</h2>
        <p className="mt-2">
          Under the Colorado Privacy Act, Colorado residents have the right to:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li><strong>Access:</strong> request a copy of the personal data we hold about you.</li>
          <li><strong>Correct:</strong> request correction of inaccurate personal data.</li>
          <li><strong>Delete:</strong> request deletion of personal data we have collected (subject to legal retention requirements).</li>
          <li><strong>Data portability:</strong> obtain a portable, machine-readable copy of your data.</li>
          <li>
            <strong>Opt out:</strong> opt out of the sale of personal data or
            targeted advertising. We do not sell your personal data.
          </li>
          <li>
            <strong>Non-discrimination:</strong> we will not discriminate against
            you for exercising your privacy rights, except where required by law
            or where providing a different service is reasonably related to the
            value of your data.
          </li>
        </ul>
        <p className="mt-2">
          To exercise these rights, email{' '}
          <a href="mailto:support@chroqbnosbeqcvnd.com" className="text-camelDk underline">
            support@chroqbnosbeqcvnd.com
          </a>
          . We will verify your identity before processing your request. You may
          appeal a denied request by replying to our decision within 30 days. We
          honor Global Privacy Control (GPC) signals as valid opt-out requests
          for targeted advertising and sale of personal data.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">5. Cookies & tracking</h2>
        <p className="mt-2">
          We use the following categories of cookies and similar technologies:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li><strong>Essential cookies:</strong> required for cart, checkout, and account functionality. These cannot be disabled.</li>
          <li><strong>Analytics cookies:</strong> help us understand how visitors use our site so we can improve it. These are set only with your consent.</li>
          <li><strong>Marketing cookies:</strong> used to deliver relevant advertising. These are set only with your explicit opt-in.</li>
        </ul>
        <p className="mt-2">
          You can control cookies through your browser settings; disabling
          non-essential cookies may affect some site functionality. We do not use
          cookies for cross-site tracking without your consent.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">6. Data sharing</h2>
        <p className="mt-2">
          We share data only with service providers who help us operate (payment
          processing, shipping, email, analytics) under written contracts that
          restrict their use of your data to providing services on our behalf, or
          when required by law. Categories of third parties we share with include:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Payment processors (Stripe) for transaction processing.</li>
          <li>Shipping carriers (USPS, UPS, FedEx) for order delivery.</li>
          <li>Email service providers for order confirmations and marketing (opt-in).</li>
          <li>Analytics providers for website performance monitoring.</li>
        </ul>
        <p className="mt-2">We never sell your personal data.</p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">7. Data retention & security</h2>
        <p className="mt-2">
          We retain personal data only as long as needed for the purposes
          described above or as required by Colorado and U.S. federal law
          (typically 3–7 years for tax and order records). We protect your data
          with administrative, technical, and physical safeguards including
          encryption in transit (TLS) and at rest. No method of transmission or
          storage is 100% secure.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">8. Email marketing (CAN-SPAM compliance)</h2>
        <p className="mt-2">
          Marketing emails are sent only to subscribers who have opted in. Each
          email includes a clear unsubscribe link. We honor unsubscribe requests
          within 10 business days as required by the CAN-SPAM Act. Our physical
          mailing address is included in every marketing email.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">9. Children</h2>
        <p className="mt-2">
          Our site is not directed to children under 13, and we do not knowingly
          collect their data. If you believe a child has provided us with personal
          information, please contact us and we will delete it promptly.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">10. Third-party links</h2>
        <p className="mt-2">
          Our site may contain links to third-party websites (e.g., social media,
          payment processors). We are not responsible for the privacy practices or
          content of these external sites. We encourage you to review their
          privacy policies before providing any personal information.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">11. Changes to this policy</h2>
        <p className="mt-2">
          We may update this Privacy Policy from time to time. The &ldquo;Last
          updated&rdquo; date reflects the most recent revision. We will notify you of
          material changes via email or a prominent notice on our website.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">12. Contact & data protection officer</h2>
        <p className="mt-2">
          CHROQBNOS BEQCVND LLC<br />
          132 Main St, LaSalle, CO 80645<br />
          Phone: <a href="tel:+15132376186" className="text-camelDk underline">(513) 237-6186</a><br />
          Privacy inquiries:{' '}
          <a href="mailto:support@chroqbnosbeqcvnd.com" className="text-camelDk underline">
            support@chroqbnosbeqcvnd.com
          </a>
        </p>
      </div>
    </LegalPage>
  );
}
