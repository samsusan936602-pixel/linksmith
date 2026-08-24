import { LegalPage } from '@/components/LegalPage';

export const metadata = { title: 'Shipping Policy · LINKSMITH' };

export default function ShippingPage() {
  return (
    <LegalPage title="Shipping Policy" updated="August 3, 2026">
      <p>
        This policy explains how and when we ship LINKSMITH orders. All orders are
        packed and shipped from Colorado, USA.
      </p>

      <div>
        <h2 className="font-serif text-xl text-ink">1. Processing time</h2>
        <p className="mt-2">
          Orders are processed within <strong>1–2 business days</strong> (Monday–Friday,
          excluding U.S. holidays). You will receive a confirmation email with
          tracking once your order ships.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">2. Shipping rates & delivery</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>
            <strong>Free standard shipping</strong> on U.S. orders over $75.
          </li>
          <li>Standard (3–5 business days): flat $6.95 under $75.</li>
          <li>Expedited (2 business days): calculated at checkout.</li>
        </ul>
        <p className="mt-2">
          Delivery estimates begin once the order has shipped and are not
          guaranteed, as carrier timelines can vary. Shipping costs are
          non-refundable except in cases of our error or defective products.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">3. FTC compliance</h2>
        <p className="mt-2">
          In compliance with the FTC Mail, Internet, or Telephone Order Merchandise
          Rule, we ship all orders within 30 days of receiving payment. If we
          cannot ship within 30 days, we will notify you and offer the option to
          cancel for a full refund or agree to an extended ship date.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">4. Order tracking</h2>
        <p className="mt-2">
          A tracking number is emailed when your order ships. Please allow up to 24
          hours for tracking to update after you receive it.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">5. Shipping destinations</h2>
        <p className="mt-2">
          We currently ship within the United States, including Alaska, Hawaii, and
          U.S. territories (Puerto Rico, Guam, U.S. Virgin Islands). International
          shipping is not yet available. Any duties or taxes for future
          international orders would be the customer&rsquo;s responsibility.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">6. P.O. boxes & APO/FPO</h2>
        <p className="mt-2">
          We ship to P.O. boxes via USPS only. APO/FPO/DPO addresses for military
          personnel are supported via USPS Priority Mail. Oversized items (travel
          cases, trunk organizers) cannot be shipped to P.O. boxes and require a
          physical address.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">7. Lost or damaged shipments</h2>
        <p className="mt-2">
          If your package is lost in transit or arrives damaged, contact{' '}
          <a href="mailto:support@chroqbnosbeqcvnd.com" className="text-camelDk underline">
            support@chroqbnosbeqcvnd.com
          </a>{' '}
          within 7 days of the expected delivery date with your order number and
          photos (for damaged items). We will file a claim with the carrier and
          send a replacement or issue a full refund, including shipping, at no cost
          to you.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">8. Address accuracy & changes</h2>
        <p className="mt-2">
          Please double-check your shipping address at checkout. If you need to
          change your address after ordering, email{' '}
          <a href="mailto:support@chroqbnosbeqcvnd.com" className="text-camelDk underline">
            support@chroqbnosbeqcvnd.com
          </a>{' '}
          immediately. We can update the address only before the order ships. We
          are not responsible for orders shipped to an incorrect address provided
          by the customer.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">9. Contact</h2>
        <p className="mt-2">
          CHROQBNOS BEQCVND LLC · 132 Main St, LaSalle, CO 80645<br />
          Phone: <a href="tel:+15132376186" className="text-camelDk underline">(513) 237-6186</a><br />
          <a href="mailto:support@chroqbnosbeqcvnd.com" className="text-camelDk underline">
            support@chroqbnosbeqcvnd.com
          </a>
        </p>
      </div>
    </LegalPage>
  );
}
