# Source Scan Subdomain Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Expose a DNS-only HTTPS subdomain that points directly to the existing Alibaba Cloud origin for authorized source-server scanning.

**Architecture:** `scan.chroqbnosbeqcvnd.com` will be a Cloudflare DNS-only A record targeting the Alibaba Cloud public IP. Nginx on that origin will serve the existing static site and forward the existing checkout API through an independent virtual host, with a dedicated Let's Encrypt certificate.

**Tech Stack:** Cloudflare DNS API, Alibaba Cloud Linux, Nginx, systemd, Certbot.

---

### Task 1: Verify the source origin and current perimeter

**Files:**
- Inspect: `/etc/nginx/conf.d/chroqbnosbeqcvnd.com.conf` on the Alibaba Cloud instance
- Inspect: Alibaba Cloud security group for instance `i-0xi7siidq3rz0an6s4nt`

- [ ] **Step 1: Confirm the public source address and service ports**

Run:

```powershell
ssh root@47.253.148.182 "ss -ltnp; systemctl is-active chroqbnosbeqcvnd-checkout.service"
```

Expected: Nginx is listening on ports 80 and 443 and the checkout service is active on its loopback port.

- [ ] **Step 2: Remove the unnecessary RDP security-group rule**

In the Alibaba Cloud security group for the instance, delete the IPv4 TCP `3389` rule. Retain inbound TCP 80 and 443 for review. SSH is operational access and is not an audit target.

- [ ] **Step 3: Verify the rule set in the Alibaba Cloud console**

Expected: no `3389` inbound rule; 80 and 443 are present; the review scope does not include the Cloudflare proxy or email records.

### Task 2: Create the DNS-only review hostname

**Files:**
- Modify: Cloudflare DNS zone for `chroqbnosbeqcvnd.com`

- [ ] **Step 1: Add the source A record**

Create:

```text
Type: A
Name: scan
Content: 47.253.148.182
Proxy status: DNS only
TTL: Auto
```

- [ ] **Step 2: Verify public DNS resolution**

Run:

```powershell
Resolve-DnsName scan.chroqbnosbeqcvnd.com -Type A
```

Expected: `47.253.148.182` is returned directly rather than Cloudflare proxy addresses.

### Task 3: Configure Nginx and HTTPS on the source server

**Files:**
- Create: `/etc/nginx/conf.d/scan.chroqbnosbeqcvnd.com.conf` on the Alibaba Cloud instance

- [ ] **Step 1: Add an HTTP virtual host for the scan hostname**

Configure `server_name scan.chroqbnosbeqcvnd.com`, the existing site root `/var/www/chroqbnosbeqcvnd.com`, and a `/api/` reverse proxy to `127.0.0.1:3005`.

- [ ] **Step 2: Validate and reload Nginx**

Run:

```bash
nginx -t && systemctl reload nginx
```

Expected: Nginx syntax validation succeeds.

- [ ] **Step 3: Issue the certificate and force HTTPS**

Run:

```bash
certbot --nginx --non-interactive --agree-tos --email cannashayinc2@gmail.com --redirect -d scan.chroqbnosbeqcvnd.com
```

Expected: Certbot creates the certificate, configures the HTTPS virtual host, and preserves the API proxy.

### Task 4: Validate the auditor endpoint

**Files:**
- Inspect: `/etc/nginx/conf.d/scan.chroqbnosbeqcvnd.com.conf` on the Alibaba Cloud instance

- [ ] **Step 1: Verify HTTPS and certificate host name**

Run:

```powershell
Invoke-WebRequest https://scan.chroqbnosbeqcvnd.com/ -UseBasicParsing
```

Expected: HTTP 200 with a certificate valid for the scan hostname.

- [ ] **Step 2: Verify the audit hostname uses the source IP**

Expected: `scan.chroqbnosbeqcvnd.com` resolves to `47.253.148.182` and has no Cloudflare proxy enabled.

- [ ] **Step 3: Provide the audit scope**

Provide only `scan.chroqbnosbeqcvnd.com` to the auditor. Do not submit `chroqbnosbeqcvnd.com`, `www`, or any Cloudflare email-routing MX record.
