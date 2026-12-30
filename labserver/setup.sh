#!/bin/bash
# Turns a fresh Ubuntu server into the lab host. Made for a free Oracle Cloud Arm machine, works on any Ubuntu 24.04+.
#
#   sudo git clone https://github.com/Jbag4040/linux-lab /opt/linux-lab
#   sudo bash /opt/linux-lab/labserver/setup.sh
#
# It asks for two things: the public key line that make-keys.mjs printed, and the token of your Cloudflare Tunnel.
# Running it again is safe: it keeps your settings, and updates the program and the student image.
set -euo pipefail
say() { printf '\n\033[1m== %s\033[0m\n' "$*"; }
die() { printf '\n\033[31mStopped: %s\033[0m\n' "$*" >&2; exit 1; }

HERE=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
[ "$(id -u)" = 0 ] || die "run this with sudo"
[ "$HERE" = /opt/linux-lab/labserver ] || die "the repository must be in /opt/linux-lab, because the service file points there"
. /etc/os-release; [ "$ID" = ubuntu ] || die "this script is written for Ubuntu, and this is $PRETTY_NAME"
case $(uname -m) in aarch64) ARCH=arm64 ;; x86_64) ARCH=x64 ;; *) die "unknown processor $(uname -m)" ;; esac
MEM=$(awk '/MemTotal/ {print int($2 / 1024)}' /proc/meminfo)
[ "$MEM" -ge 1800 ] || die "this machine has ${MEM} MB of memory. At least 2 GB are needed."

cd "$HERE"; mkdir -p keys
if [ ! -s keys/lab-public.pem ]; then
  say "Public key"
  read -rp "Paste the line that make-keys.mjs printed after 'Public key': " KEY
  [[ $KEY =~ ^MCowBQYDK2VwAyEA[A-Za-z0-9+/]{43}=$ ]] || die "that is not an Ed25519 public key. It starts with MCowBQYDK2VwAyEA and has 60 characters."
  printf -- '-----BEGIN PUBLIC KEY-----\n%s\n-----END PUBLIC KEY-----\n' "$KEY" > keys/lab-public.pem
fi

say "Installing Docker and automatic security updates"
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq docker.io cron unattended-upgrades curl ca-certificates xz-utils jq
printf 'APT::Periodic::Update-Package-Lists "1";\nAPT::Periodic::Unattended-Upgrade "1";\n' > /etc/apt/apt.conf.d/20auto-upgrades

say "Switching on user namespaces for Docker"
if [ ! -s /etc/docker/daemon.json ]; then
  mkdir -p /etc/docker; echo '{ "userns-remap": "default" }' > /etc/docker/daemon.json; systemctl restart docker
elif [ "$(jq -r '."userns-remap" // empty' /etc/docker/daemon.json)" = "" ]; then
  die "/etc/docker/daemon.json exists without \"userns-remap\". Add \"userns-remap\": \"default\" yourself, restart Docker, and run this again."
fi

say "Installing Node.js 22 (checksum verified)"
if ! /usr/local/bin/node -e 'process.exit(+process.versions.node.split(".")[0] >= 22 ? 0 : 1)' 2>/dev/null; then
  T=$(mktemp -d); URL=https://nodejs.org/dist/latest-v22.x
  curl -fsSL "$URL/SHASUMS256.txt" -o "$T/sums"
  F=$(awk -v a="linux-$ARCH.tar.xz" 'index($2, a) {print $2; exit}' "$T/sums"); [ -n "$F" ] || die "no Node.js download for linux-$ARCH"
  curl -fsSL "$URL/$F" -o "$T/$F"; (cd "$T" && grep " $F\$" sums | sha256sum -c --quiet) || die "the Node.js download is damaged"
  rm -rf /opt/node; mkdir -p /opt/node; tar -xJf "$T/$F" -C /opt/node --strip-components=1; rm -rf "$T"
  for b in node npm; do ln -sf "/opt/node/bin/$b" "/usr/local/bin/$b"; done
fi

say "Building the lab host and the student image (a few minutes)"
/usr/local/bin/npm ci --omit=dev --ignore-scripts --no-fund --no-audit
docker build --pull -q -t linux-lab/ubuntu:24.04 images/ubuntu

if [ ! -s .env ]; then
  # 1.5 GB stay free for the system. On a small number of cores, half a core per student keeps everybody responsive.
  LABS=$(( (MEM - 1536) / 512 )); [ "$LABS" -le 16 ] || LABS=16; [ "$LABS" -ge 1 ] || LABS=1
  CPUS=1; [ "$(nproc)" -ge 4 ] || CPUS=0.5
  sed -e "s/^LAB_MAX_LABS=.*/LAB_MAX_LABS=$LABS/" -e "s/^LAB_CPUS=.*/LAB_CPUS=$CPUS/" .env.example > .env
  echo "Settings: $LABS students at the same time, $CPUS processor cores each (labserver/.env)"
fi

say "Starting the service"
id linuxlab >/dev/null 2>&1 || useradd --system --home /opt/linux-lab --shell /usr/sbin/nologin linuxlab
cp linux-lab-host.service /etc/systemd/system/
# A fresh student image every month, so that it contains current security fixes.
printf '#!/bin/sh\ndocker build --pull --no-cache -q -t linux-lab/ubuntu:24.04 %s/images/ubuntu && docker image prune -f\n' "$HERE" > /etc/cron.monthly/linux-lab-image
chmod 755 /etc/cron.monthly/linux-lab-image
systemctl daemon-reload; systemctl enable -q linux-lab-host; systemctl restart linux-lab-host
for _ in $(seq 20); do curl -fsS http://127.0.0.1:8788/health >/dev/null 2>&1 && OK=1 && break; sleep 1; done
[ "${OK:-}" = 1 ] || { journalctl -u linux-lab-host -n 15 --no-pager; die "the lab host does not answer. The lines above say why."; }
echo "The lab host answers: $(curl -fsS http://127.0.0.1:8788/health)"

if ! systemctl is-active -q cloudflared 2>/dev/null; then
  say "Cloudflare Tunnel"
  read -rsp "Paste the tunnel token (it stays invisible), or press Enter to do this later: " TOKEN; echo
  if [ -n "$TOKEN" ]; then
    install -d -m 755 /usr/share/keyrings
    curl -fsSL https://pkg.cloudflare.com/cloudflare-public-v2.gpg -o /usr/share/keyrings/cloudflare-public-v2.gpg
    echo 'deb [signed-by=/usr/share/keyrings/cloudflare-public-v2.gpg] https://pkg.cloudflare.com/cloudflared any main' > /etc/apt/sources.list.d/cloudflared.list
    apt-get update -qq; apt-get install -y -qq cloudflared
    TOKEN=${TOKEN##* }; cloudflared service install "$TOKEN" # also accepts the whole command copied from the dashboard
  fi
fi
say "Done. No port of this machine is open to visitors: they arrive only through the tunnel."
