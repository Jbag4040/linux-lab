terraform {
  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5.0"
    }
  }
}

provider "cloudflare" {
  # Reads the API token from the CLOUDFLARE_API_TOKEN environment variable automatically.
}
resource "cloudflare_dns_record" "apex_108" {
  zone_id = "427ca78d39929e4d480269b00416d3a5"
  name    = "jmayo-dev.com"
  type    = "A"
  content = "185.199.108.153"
  ttl     = 1
  proxied = false
}

resource "cloudflare_dns_record" "apex_109" {
  zone_id = "427ca78d39929e4d480269b00416d3a5"
  name    = "jmayo-dev.com"
  type    = "A"
  content = "185.199.109.153"
  ttl     = 1
  proxied = false
}

resource "cloudflare_dns_record" "apex_110" {
  zone_id = "427ca78d39929e4d480269b00416d3a5"
  name    = "jmayo-dev.com"
  type    = "A"
  content = "185.199.110.153"
  ttl     = 1
  proxied = false
}

resource "cloudflare_dns_record" "apex_111" {
  zone_id = "427ca78d39929e4d480269b00416d3a5"
  name    = "jmayo-dev.com"
  type    = "A"
  content = "185.199.111.153"
  ttl     = 1
  proxied = false
}

resource "cloudflare_dns_record" "www" {
  zone_id = "427ca78d39929e4d480269b00416d3a5"
  name    = "www.jmayo-dev.com"
  type    = "CNAME"
  content = "jbag4040.github.io"
  ttl     = 1
  proxied = false
}

# Known limitation: this resource's read-only key-material attributes (digest,
# public_key, status, etc.) sometimes show as a pending change on `terraform
# plan` even when nothing real has changed — a documented quirk in how the
# Cloudflare Terraform provider handles computed-only fields on this resource.
# Safe to re-run `terraform apply`: it never alters the live DNSSEC config,
# only Terraform's own state snapshot of Cloudflare-reported values.
resource "cloudflare_zone_dnssec" "this" {
  zone_id = "427ca78d39929e4d480269b00416d3a5"
}