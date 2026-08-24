import { LegalPage } from '@/components/LegalPage';

export const metadata = { title: 'Refund & Returns · LINKSMITH' };

export default function RefundPage() {
  return (
    <LegalPage title="Refund & Returns Policy" updated="August 3, 2026">
      <p>
        We want you to love your LINKSMITH gear. If something is not right, this
        policy explains how returns, exchanges, and refunds work. It is offered in
        addition to the rights you have under Colorado and U.S. federal consumer
        law, including the FTC Mail/Internet Order Rule.
      </p>

      <div>
        <h2 className="font-serif text-xl text-ink">1. 7-day returns</h2>
        <p className="mt-2">
          You may return most items within <strong>7 days of delivery</strong> for
          a refund or exchange. Items must be unused, in original condition, and in
          their original packaging with any tags attached. Returns received outside
          the 7-day window may be refused or subject to a 20% restocking fee at our
          discretion.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">2. Non-returnable items</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Personalized or custom-engraved products.</li>
          <li>Gift cards (digital or physical).</li>
          <li>Items marked final sale or clearance.</li>
          <li>Worn or washed items (including towels showing signs of use).</li>
          <li>Items returned without original packaging.</li>
        </ul>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">3. How to start a return</h2>
        <p className="mt-2">
          Email{' '}
          <a href="mailto:support@chroqbnosbeqcvnd.com" className="text-camelDk underline">
            support@chroqbnosbeqcvnd.com
          </a>{' '}
          with your order number and the item(s) you wish to return. We will reply
          with a prepaid return label (deducted from your refund) or return
          instructions within 2 business days.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">4. Return shipping costs</h2>
        <p className="mt-2">
          If the return is due to our error (wrong item, defective product) or a
          product defect, we cover return shipping at no cost to you. For all other
          returns (change of mind, wrong size), the customer is responsible for
          return shipping costs. Prepaid return labels will have the cost deducted
          from your refund ($6.95 for standard return shipping).
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">5. Restocking fee</h2>
        <p className="mt-2">
          A <strong>20% restocking fee</strong> may apply to returns that are
          received damaged, missing original packaging, or outside the 7-day return
          window. This fee will be deducted from your refund. No restocking fee
          applies to returns due to our error or defective products.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">6. Refunds</h2>
        <p className="mt-2">
          Once we receive and inspect your return, we will notify you within 2
          business days and process your refund to the original payment method
          within <strong>5–10 business days</strong>. Original shipping charges are
          non-refundable unless the return is due to our error or a defective
          product.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">7. Exchanges</h2>
        <p className="mt-2">
          The fastest way to exchange is to return the original item for a refund
          and place a new order. If you prefer a direct exchange, note this in your
          return request and we will arrange it subject to availability. Exchange
          shipping (sending the new item) is free for defective products; otherwise
          standard shipping rates apply.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">8. Damaged or defective items</h2>
        <p className="mt-2">
          If your order arrives damaged or defective, contact us within 7 days at{' '}
          <a href="mailto:support@chroqbnosbeqcvnd.com" className="text-camelDk underline">
            support@chroqbnosbeqcvnd.com
          </a>{' '}
          with your order number and photos of the damage. We will replace the item
          or issue a full refund, including shipping, at no cost to you. No return
          is required for items valued under $25; we may ask you to dispose of
          them.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">9. Warranty</h2>
        <p className="mt-2">
          LINKSMITH products carry a limited warranty against manufacturing defects
          for one (1) year from the date of purchase. This warranty covers
          materials and workmanship under normal use. It does not cover ordinary
          wear, misuse, accidental damage, modifications, or damage from improper
          care. This warranty does not affect your statutory rights under Colorado
          or U.S. federal law.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">10. FTC compliance</h2>
        <p className="mt-2">
          If we fail to ship your order within 30 days of payment, you are entitled
          to a full refund upon request, consistent with the FTC Mail, Internet, or
          Telephone Order Merchandise Rule.
        </p>
      </div>

      <div>
        <h2 className="font-serif text-xl text-ink">11. Contact</h2>
        <p className="mt-2">
          CHROQBNOS BEQCVND LLC<br />
          132 Main St, LaSalle, CO 80645<br />
          Phone: <a href="tel:+15132376186" className="text-camelDk underline">(513) 237-6186</a><br />
          Returns:{' '}
          <a href="mailto:support@chroqbnosbeqcvnd.com" className="text-camelDk underline">
            support@chroqbnosbeqcvnd.com
          </a>
        </p>
      </div>
    </LegalPage>
  );
}
