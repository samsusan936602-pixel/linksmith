# Pre-ASV Security Review

## Executive summary

This is a preventive review only; no ASV PDF or CSV has been supplied and this document does not assert PCI compliance. The live checkout flow uses Stripe Embedded Checkout and keeps the Stripe secret and webhook secret in a root-owned environment file. The immediate low-risk remediation scope is Nginx hardening and request-rate limiting. Public SSH must not be restricted until a separate management path is verified.

## Findings

### SEC-001 — Public SSH remains reachable

- **Severity:** High for an external-ASV surface, pending cloud security-group policy.
- **Location:** Alibaba Cloud public IP `47.253.148.182`, TCP/22.
- **Evidence:** External TCP connection on 2026-08-31 succeeded. Source host listener inventory shows `sshd` on `0.0.0.0:22` and `[::]:22`.
- **Impact:** The source host has a publicly reachable management interface.
- **Fix:** After verifying Alibaba Cloud Workbench, a bastion, or another independent management channel, replace broad security-group access to TCP/22 with a fixed administrative source or Alibaba Cloud Workbench CIDRs. Do not change it in the current remediation because no independent management path has been verified.

### SEC-002 — Origin Nginx exposes its exact version

- **Severity:** Low.
- **Location:** HTTPS response header on `scan.chroqbnosbeqcvnd.com`.
- **Evidence:** External response header is `Server: nginx/1.24.0`.
- **Impact:** Exact version disclosure makes targeted reconnaissance easier; it does not replace package patching.
- **Fix:** Set `server_tokens off;` at Nginx `http` scope after backup, validate with `nginx -t`, and reload.

### SEC-003 — Payment site virtual hosts lack baseline response headers

- **Severity:** Medium.
- **Location:** `/etc/nginx/conf.d/chroqbnosbeqcvnd.com.conf` and `/etc/nginx/conf.d/scan.chroqbnosbeqcvnd.com.conf` on the source host.
- **Evidence:** Nginx configuration inventory shows no `X-Content-Type-Options`, `Referrer-Policy`, or `X-Frame-Options` directives for these virtual hosts, while unrelated virtual hosts have them.
- **Impact:** Browser hardening is weaker than the other sites on the same origin.
- **Fix:** Add `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, and a restrictive Permissions-Policy. CSP is deliberately excluded from this immediate change because the live Stripe iframe and Stripe JavaScript origins must first be enumerated and tested.

### SEC-004 — Unauthenticated Checkout Session creation has no edge rate limit

- **Severity:** Medium.
- **Location:** [server/index.mjs](server/index.mjs:51), `POST /api/stripe/checkout-sessions`.
- **Evidence:** The route creates a live Stripe Checkout Session for valid catalog items. Input validation and the 32 KB parser limit are present, but no application or Nginx request rate limit is configured.
- **Impact:** A client can repeatedly create valid Checkout Sessions and consume Stripe/API resources.
- **Fix:** Apply an Nginx per-IP rate-limit zone only to this endpoint, with a small burst that preserves normal customer retries.

### SEC-005 — Source host firewall is permissive; cloud security group is the only perimeter control

- **Severity:** Medium, pending cloud firewall verification.
- **Location:** Source host firewall configuration.
- **Evidence:** `firewalld` is not running; nftables and iptables INPUT policies are ACCEPT. A separate site's Node process listens on public TCP/3000, although the external test for TCP/3000 is currently blocked.
- **Impact:** A future security-group rule change can accidentally expose internal listeners.
- **Fix:** Do not enable a host firewall during this change because it could affect multiple co-hosted sites and SSH. Keep TCP/3000 blocked in every attached Alibaba Cloud security group and schedule a separate, management-safe host-firewall project.

## Verified controls

- Nginx package: `1.24.0`; package manager reported no pending update for Nginx, OpenSSH, or Node.js.
- Node.js package: `20.20.2`; Checkout API listens only on `127.0.0.1:3005`.
- Checkout service runs under a dedicated unprivileged account with `NoNewPrivileges`, `PrivateTmp`, a read-only system filesystem, and a narrowly scoped writable order directory.
- `/etc/chroqbnosbeqcvnd-checkout.env` has `0600 root:root` permissions.
- `npm audit --omit=dev --audit-level=high` reported zero vulnerabilities for the checkout service.
- `scan.chroqbnosbeqcvnd.com` resolves directly to the source IP, has no AAAA record, and externally exposes 80/443 while 3000 and 3389 were externally unreachable at the time of review.

## Remediation applied on 2026-08-31

- Backed up the complete live Nginx tree to `/root/asv-prehardening-20260831155624/etc-nginx` before modification.
- Created `/etc/nginx/conf.d/00-chroqbnosbeqcvnd-rate-limits.conf` with `server_tokens off;` and a per-IP `chroq_checkout_api` rate-limit zone.
- Updated `/etc/nginx/conf.d/chroqbnosbeqcvnd.com.conf` and `/etc/nginx/conf.d/scan.chroqbnosbeqcvnd.com.conf` with the four documented response headers and an exact-match Checkout Session proxy location limited to five requests per minute with a ten-request burst.
- Ran `nginx -t` before `systemctl reload nginx`; both succeeded.
- Rechecked the direct scan hostname externally: the Server header no longer exposes the Nginx version, all four headers are present, and a normal Checkout Session can still be created.
- Completed a guest browser flow through Stripe Embedded Checkout without submitting a payment.
