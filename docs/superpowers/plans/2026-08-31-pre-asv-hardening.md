# Pre-ASV Hardening Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply low-risk Nginx defenses to the direct source-scan hostname and primary payment hostname without disrupting Stripe Embedded Checkout.

**Architecture:** The Alibaba Cloud source host serves two CHROQBNOS virtual hosts from the same static root and proxies its checkout API to `127.0.0.1:3005`. A global Nginx fragment will hide tokenized version disclosure and define a per-IP rate-limit zone; each CHROQBNOS virtual host will add browser security headers and apply the rate limit only to Checkout Session creation.

**Tech Stack:** Alibaba Cloud Linux, Nginx 1.24, systemd, Stripe Embedded Checkout.

---

### Task 1: Back up the live Nginx configuration

**Files:**
- Back up: `/etc/nginx` on the Alibaba Cloud source host

- [ ] **Step 1: Create a timestamped root-owned backup**

Run:

```bash
backup=/root/asv-prehardening-$(date +%Y%m%d%H%M%S)
mkdir -p "$backup"
cp -a /etc/nginx "$backup/etc-nginx"
```

Expected: a recoverable copy of the full Nginx configuration exists before any edit.

### Task 2: Apply targeted Nginx hardening

**Files:**
- Create: `/etc/nginx/conf.d/00-chroqbnosbeqcvnd-rate-limits.conf`
- Modify: `/etc/nginx/conf.d/chroqbnosbeqcvnd.com.conf`
- Modify: `/etc/nginx/conf.d/scan.chroqbnosbeqcvnd.com.conf`

- [ ] **Step 1: Define the global safe defaults and checkout-session rate-limit zone**

Create the global fragment:

```nginx
server_tokens off;
limit_req_zone $binary_remote_addr zone=chroq_checkout_api:10m rate=5r/m;
```

- [ ] **Step 2: Add a dedicated exact-match checkout API location to each CHROQBNOS virtual host**

Add before the existing `location ^~ /api/` block:

```nginx
location = /api/stripe/checkout-sessions {
    limit_req zone=chroq_checkout_api burst=10 nodelay;
    proxy_pass http://127.0.0.1:3005;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_read_timeout 60s;
}
```

- [ ] **Step 3: Add non-breaking browser security headers to each HTTPS virtual host**

Add:

```nginx
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header X-Frame-Options "SAMEORIGIN" always;
add_header Permissions-Policy "camera=(), geolocation=(), microphone=()" always;
```

- [ ] **Step 4: Validate before reload**

Run:

```bash
nginx -t
```

Expected: syntax validation succeeds before the live configuration reload.

- [ ] **Step 5: Reload Nginx and verify the service**

Run:

```bash
systemctl reload nginx
systemctl is-active nginx
```

Expected: Nginx remains active.

### Task 3: External validation

**Files:**
- Inspect: `https://scan.chroqbnosbeqcvnd.com/`

- [ ] **Step 1: Verify the headers and HTTPS page**

Run:

```powershell
curl.exe --noproxy "*" -skI https://scan.chroqbnosbeqcvnd.com/
```

Expected: HTTP 200; no Nginx version in the `Server` header; the four new hardening headers are present.

- [ ] **Step 2: Verify a normal Checkout Session remains possible**

Run the existing guest cart-to-embedded-Checkout browser test without submitting payment.

Expected: Stripe Embedded Checkout loads and no real payment is submitted.

- [ ] **Step 3: Record management-port status without changing it**

Expected: TCP/22 remains a documented pending cloud-security-group remediation until an independent management channel is verified.
