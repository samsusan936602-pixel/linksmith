import 'dotenv/config';
import express from 'express';
import Stripe from 'stripe';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const required = ['STRIPE_SECRET_KEY', 'STRIPE_PUBLISHABLE_KEY', 'STRIPE_WEBHOOK_SECRET', 'ORIGIN'];
for (const key of required) if (!process.env[key]) throw new Error(`Missing required environment variable: ${key}`);

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2026-02-25.clover' });
const catalog = JSON.parse(await readFile(join(__dirname, 'catalog.json'), 'utf8'));
const app = express();
const orderDirectory = process.env.ORDERS_DIR || join(__dirname, 'orders');
const origin = process.env.ORIGIN.replace(/\/$/, '');

app.post('/api/stripe/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const signature = req.headers['stripe-signature'];
  if (typeof signature !== 'string') return res.status(400).send('Missing Stripe signature.');
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, signature, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (error) {
    return res.status(400).send(`Webhook signature verification failed: ${error.message}`);
  }

  try {
    if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded') {
      const session = event.data.object;
      if (session.payment_status === 'paid') {
        const order = await persistPaidOrder(session);
        if (!order.notifiedAt && await sendOrderNotification(order)) {
          order.notifiedAt = new Date().toISOString();
          await writeOrder(order, join(orderDirectory, `${session.id}.json`));
        }
      }
    }
    res.json({ received: true });
  } catch (error) {
    console.error('Webhook processing failed', error);
    res.status(500).send('Webhook processing failed.');
  }
});

app.use(express.json({ limit: '32kb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.get('/api/stripe/config', (_req, res) => res.json({ publishableKey: process.env.STRIPE_PUBLISHABLE_KEY }));

app.post('/api/stripe/checkout-sessions', async (req, res) => {
  try {
    const items = normaliseCart(req.body?.items);
    const subtotal = items.reduce((sum, item) => sum + item.unitAmount * item.qty, 0);
    const standardShipping = subtotal >= 7500 ? 0 : 695;
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      ui_mode: 'embedded',
      payment_method_types: ['card'],
      adaptive_pricing: { enabled: false },
      return_url: `${origin}/checkout/success/?session_id={CHECKOUT_SESSION_ID}`,
      redirect_on_completion: 'always',
      billing_address_collection: 'required',
      shipping_address_collection: { allowed_countries: ['US'] },
      phone_number_collection: { enabled: true },
      customer_creation: 'always',
      automatic_tax: { enabled: true },
      shipping_options: [{
        shipping_rate_data: {
          type: 'fixed_amount',
          display_name: standardShipping === 0 ? 'Free standard shipping' : 'Standard shipping',
          fixed_amount: { amount: standardShipping, currency: 'usd' },
          tax_behavior: 'exclusive',
          tax_code: 'txcd_92010001',
          delivery_estimate: {
            minimum: { unit: 'business_day', value: 3 },
            maximum: { unit: 'business_day', value: 5 },
          },
        },
      }],
      line_items: items.map((item) => ({
        quantity: item.qty,
        price_data: {
          currency: 'usd',
          unit_amount: item.unitAmount,
          tax_behavior: 'exclusive',
          product_data: { name: item.title, metadata: { product_id: item.productId, sku: item.sku } },
        },
      })),
      metadata: { integration: 'catalog-A', shipping_rule: standardShipping === 0 ? 'free-over-75' : 'flat-6.95' },
    });
    res.status(201).json({ clientSecret: session.client_secret });
  } catch (error) {
    console.error('Checkout session creation failed', error);
    res.status(400).json({ error: 'Unable to create checkout session.' });
  }
});

app.get('/api/stripe/checkout-sessions/:id', async (req, res) => {
  if (!/^cs_[A-Za-z0-9_]+$/.test(req.params.id)) return res.status(400).json({ error: 'Invalid checkout session.' });
  try {
    const session = await stripe.checkout.sessions.retrieve(req.params.id);
    res.json({ id: session.id, status: session.status, paymentStatus: session.payment_status, amountTotal: session.amount_total, currency: session.currency });
  } catch {
    res.status(404).json({ error: 'Checkout session not found.' });
  }
});

function normaliseCart(rawItems) {
  if (!Array.isArray(rawItems) || rawItems.length === 0 || rawItems.length > 50) throw new Error('Invalid cart.');
  return rawItems.map((raw) => {
    const product = catalog[raw?.productId];
    const qty = Number(raw?.qty);
    if (!product || !Number.isInteger(qty) || qty < 1 || qty > 10) throw new Error('Invalid cart item.');
    return { ...product, productId: product.id, qty, variant: typeof raw.variant === 'string' ? raw.variant.slice(0, 80) : undefined };
  });
}

async function persistPaidOrder(session) {
  await mkdir(orderDirectory, { recursive: true, mode: 0o700 });
  const destination = join(orderDirectory, `${session.id}.json`);
  try { return JSON.parse(await readFile(destination, 'utf8')); } catch { /* This session has not been stored yet. */ }
  const lineItems = await stripe.checkout.sessions.listLineItems(session.id, { limit: 100 });
  const order = {
    id: session.id,
    status: 'paid',
    paidAt: new Date().toISOString(),
    customer: { email: session.customer_details?.email ?? null, name: session.customer_details?.name ?? null },
    shipping: session.shipping_details ?? null,
    amountSubtotal: session.amount_subtotal,
    amountShipping: session.shipping_cost?.amount_total ?? 0,
    amountTax: session.total_details?.amount_tax ?? 0,
    amountTotal: session.amount_total,
    currency: session.currency,
    items: lineItems.data.map((item) => ({ description: item.description, quantity: item.quantity, amountTotal: item.amount_total })),
  };
  await writeOrder(order, destination);
  return order;
}

async function writeOrder(order, destination) {
  const temporary = `${destination}.${process.pid}.tmp`;
  await writeFile(temporary, JSON.stringify(order, null, 2), { mode: 0o600 });
  await rename(temporary, destination);
}

async function sendOrderNotification(order) {
  if (!process.env.BREVO_API_KEY || !process.env.BREVO_FROM_EMAIL || !process.env.ORDER_NOTIFICATION_TO) return false;
  const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
  const body = [
    `Paid order: ${order.id}`,
    `Customer: ${order.customer.name ?? '—'} <${order.customer.email ?? '—'}>`,
    `Total: ${money.format((order.amountTotal ?? 0) / 100)}`,
    '',
    ...order.items.map((item) => `${item.quantity} × ${item.description}`),
  ].join('\n');
  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': process.env.BREVO_API_KEY, 'content-type': 'application/json' },
    body: JSON.stringify({ sender: { email: process.env.BREVO_FROM_EMAIL, name: 'LINKSMITH Orders' }, to: [{ email: process.env.ORDER_NOTIFICATION_TO }], subject: `New paid order ${order.id}`, textContent: body }),
  });
  if (!response.ok) throw new Error(`Order notification failed with ${response.status}`);
  return true;
}

app.listen(Number(process.env.PORT || 3001), '127.0.0.1', () => console.log('Checkout API listening.'));
