const paymentMethods = [
  {
    name: 'Visa',
    src: '/payment-methods/visa.svg',
    className: 'h-auto w-[38px]',
  },
  {
    name: 'Mastercard',
    src: '/payment-methods/mastercard.svg',
    className: 'h-auto w-[38px]',
  },
  {
    name: 'American Express',
    src: '/payment-methods/amex.png',
    className: 'h-[30px] w-[30px]',
  },
  {
    name: 'PayPal',
    src: '/payment-methods/paypal.png',
    className: 'h-auto w-[38px]',
  },
  {
    name: 'Apple Pay',
    src: '/payment-methods/apple-pay.svg',
    className: 'h-[26px] w-auto',
  },
  {
    name: 'Google Pay',
    src: '/payment-methods/google-pay.svg',
    className: 'h-[26px] w-auto',
  },
] as const;

export function PaymentIcons() {
  return (
    <ul
      aria-label="Accepted payment methods"
      className="flex flex-wrap items-center justify-center gap-2"
    >
      {paymentMethods.map((method) => (
        <li
          key={method.name}
          className="flex h-[34px] w-[52px] shrink-0 items-center justify-center overflow-hidden rounded-md border border-line bg-white"
        >
          <img
            src={method.src}
            alt={method.name}
            width={46}
            height={30}
            className={`block object-contain ${method.className}`}
          />
        </li>
      ))}
    </ul>
  );
}
