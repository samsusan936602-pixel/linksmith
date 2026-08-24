# LINKSMITH — API Contract

The storefront talks to a **single typed interface**, `ApiClient`
(`src/lib/api/types.ts`). Today it is implemented by `MockApi`
(`src/lib/api/mock.ts`, backed by in-memory catalog + localStorage). To go live,
implement `HttpApi` against the endpoints below and swap one line in
`src/lib/api/client.ts`. **No UI changes are required.**

```ts
// src/lib/api/client.ts
// Now:
export const api: ApiClient = new MockApi();
// Later:
// export const api: ApiClient = new HttpApi(process.env.NEXT_PUBLIC_API_BASE!);
```

## 1. Interface

```ts
interface ApiClient {
  getCategories(): Promise<Category[]>;
  getProducts(opts?: ProductQuery): Promise<Product[]>;
  getProduct(id: string): Promise<Product | null>;
  register(name, email, password): Promise<User>;
  login(email, password): Promise<User>;
  me(): Promise<User | null>;
  logout(): Promise<void>;
  checkout(items: CartItem[], total: number): Promise<Order>;
}
```

## 2. REST mapping

| Method            | Endpoint                        | Notes |
|-------------------|---------------------------------|-------|
| `getCategories`   | `GET /api/categories`           | Static list of 6 categories |
| `getProducts`     | `GET /api/products`             | Query: `category, sort, search, tag, min, max` |
| `getProduct`      | `GET /api/products/:id`         | `404` → resolve `null` |
| `register`        | `POST /api/auth/register`       | Body `{name,email,password}` → sets session cookie |
| `login`           | `POST /api/auth/login`          | Body `{email,password}` → sets session cookie |
| `me`              | `GET /api/auth/me`              | Reads session; `null` if anonymous |
| `logout`          | `POST /api/auth/logout`         | Clears session |
| `checkout`        | `POST /api/orders`              | Body `{items,total}` → `Order` |

## 3. Query parameters (`ProductQuery`)

| Param      | Type                                              | Example |
|------------|---------------------------------------------------|---------|
| `category` | `CategorySlug`                                    | `towels` |
| `sort`     | `featured \| price-asc \| price-desc \| rating`   | `price-asc` |
| `search`   | `string` (matches title/description)              | `magnetic` |
| `tag`      | `string`                                          | `gift` |
| `min`/`max`| `number` (price band)                             | `39` / `200` |

## 4. Core shapes

```ts
type CategorySlug =
  | 'ball-markers' | 'towels' | 'organizers'
  | 'gift-boxes' | 'training-aids' | 'travel-cases';

interface Product {
  id: string; sku: string; title: string;
  category: CategorySlug; price: number; compareAt?: number;
  currency: 'USD'; images: string[]; description: string;
  specs: { label: string; value: string }[];
  attributes: Record<string, string>;
  variants: { name: string; options: { label; value; available }[] }[];
  tags: string[]; stock: number; rating: number; reviews: number;
  sourceUrl?: string; // reserved for crawler provenance
}

interface Order { id; items: CartItem[]; total; createdAt; status: 'confirmed' }
interface User  { id; name; email }
```

## 5. Auth & sessions

- Prototype: users/session persisted in localStorage
  (`linksmith-users`, `linksmith-session`) via `MockApi`.
- Production: replace with httpOnly session cookie or JWT. The `useAuth`
  Zustand store (`src/lib/store/auth.ts`) only calls `api.*`, so it is transport-agnostic.

## 6. Errors

- Reject the promise with an `Error` carrying a human-readable message.
- UI already handles failed `login`/`register` (see `account/page.tsx`) and empty
  product results.

## 7. Environment

- `NEXT_PUBLIC_API_BASE` — base URL for `HttpApi` (unused while on `MockApi`).
- Site is a static export (`output: 'export'`); the real API can live on any origin
  with CORS enabled.
