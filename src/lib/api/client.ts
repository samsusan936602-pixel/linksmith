import { ApiClient } from './types';
import { MockApi } from './mock';

export type { ApiClient } from './types';

// Single entry point for all data access. Replace MockApi with an HttpApi
// (see docs/api-contract.md) to connect a real backend — no UI changes needed.
//
//   import { HttpApi } from './http';
//   export const api: ApiClient = new HttpApi();
//
export const api: ApiClient = new MockApi();
