# Lab host: real Linux machines for the browser

Runs one disposable Ubuntu container per approved student and connects it to the terminal on the website.
The website and the lessons do not need it: when this machine is off, the site says so and everything else keeps working.

```mermaid
flowchart LR
    B(["Browser<br/>xterm.js"])
    P["GitHub Pages"]
    W["Account server<br/>Cloudflare Worker + D1"]
    T["Cloudflare Tunnel"]
    subgraph M["Lab machine (yours)"]
        H["Lab host<br/>Node + Fastify<br/>127.0.0.1 only"] --> D["Docker"] --> C1["student A"] & C2["student B"]
    end
    B --> P
    B -->|"1. session, gets a 5-minute signed token"| W
    B -->|"2. token, gets a single-use ticket"| T --> H
    B <-->|"3. ticket, then keyboard and screen (WSS)"| T
```

## What keeps it safe

| Risk | Answer |
| --- | --- |
| Strangers | You approve each person by name. An account alone gives no access. |
| Stolen links | Tokens live 5 minutes. A terminal ticket works once, within 30 seconds, and is never part of an address. |
| Lab machine taken over | It holds only a public key, so it cannot create access. It never sees passwords or the account database. |
| Breaking out of a container | No root, no capabilities, no setuid programs, read-only system, seccomp, user namespaces. gVisor can be added. |
| Attacking others from here | Containers have no network at all. |
| Using up the machine | 1 CPU, 512 MB memory, 192 MB home, 128 processes, one lab per person, a ceiling for all, 15 minutes idle, 2 hours in total. |
| Browser reaching Docker | Impossible by design: nothing sent by the browser becomes a Docker option. |

The process that runs this service can control Docker, which equals root on this machine. So use a machine (or a virtual
machine) that contains nothing else you care about. Not your laptop itself.

## Set it up

You need a Linux machine with Docker and Node.js 20 or newer. An Ubuntu VM in VirtualBox with 4 GB of memory is enough for four students.
Costs: nothing extra. Cloudflare Tunnel is free, and the domain is already there.

**1. On your computer, make the keys and give the private one to the account server**

    node labserver/make-keys.mjs
    cd worker
    npx wrangler d1 execute linux-lab --remote --file=migrations/0004-lab-access.sql
    npx wrangler secret put LAB_SIGNING_KEY < ../labserver/keys/lab-private.pem
    npx wrangler secret put ADMIN_KEY          # only if it is not set yet

In Windows PowerShell, `<` does not exist. Use Git Bash for this step.

**2. On the lab machine, switch on user namespaces.** Existing containers and images disappear from view, which is why this should be a machine of its own.

    echo '{ "userns-remap": "default" }' | sudo tee /etc/docker/daemon.json
    sudo systemctl restart docker

**3. Install the service**

    sudo useradd --system --home /opt/linux-lab linuxlab
    sudo git clone https://github.com/Jbag4040/linux-lab /opt/linux-lab
    cd /opt/linux-lab/labserver
    sudo npm ci --omit=dev --ignore-scripts
    sudo npm run build-image
    sudo cp .env.example .env
    sudo mkdir keys                            # copy ONLY lab-public.pem into it
    sudo cp linux-lab-host.service /etc/systemd/system/
    sudo systemctl enable --now linux-lab-host
    curl http://127.0.0.1:8788/health

**4. Make it reachable with a tunnel.** No port is opened on your router. Install `cloudflared` from Cloudflare's own instructions, then:

    cloudflared tunnel login
    cloudflared tunnel create linux-lab
    cloudflared tunnel route dns linux-lab labs.jmayo-dev.com

Put this in `/etc/cloudflared/config.yml` (with the id that `create` printed) and run `sudo cloudflared service install`:

    tunnel: TUNNEL-ID
    credentials-file: /etc/cloudflared/TUNNEL-ID.json
    ingress:
      - hostname: labs.jmayo-dev.com
        service: http://127.0.0.1:8788
      - service: http_status:404

**5. Switch it on.** In `js/config.js`, put the address into `LAB_BASE`: replace `|| ''` with `|| 'https://labs.jmayo-dev.com'`. Run `npm run bump-version`, commit and push.

**6. Approve yourself**, after you have pressed "Ask for access" on the site:

    export LAB_ADMIN_KEY=...                   # the ADMIN_KEY of the Worker
    node worker/lab-access.mjs list
    node worker/lab-access.mjs approve YOURNAME --admin

To switch everything off again, empty `LAB_BASE`, or simply stop the machine.

## Daily use

    node worker/lab-access.mjs approve NAME    # or: suspend NAME
    journalctl -u linux-lab-host -f            # who started and ended what; never what they typed

Suspending stops new access at once. A lab that is already open ends within its time limit; `sudo systemctl restart linux-lab-host` ends all of them now.
Rebuild the image every month (`sudo docker build --pull --no-cache -t linux-lab/ubuntu:24.04 images/ubuntu`), and install updates on the machine.

## Tests

    npm test               # rules, tickets, limits, hostile messages; needs no Docker
    npm run test:docker    # attacks real containers; needs the image

## Limits that are worth knowing

- **Containers are not virtual machines.** They share the kernel of the lab machine. That is fine for people you have approved, and not for anonymous visitors.
- **No root and no systemd inside.** The lessons about services, disks and firewalls therefore stay in the simulator until virtual machines exist. `POST /vms` answers `vmDisabled`.
- **The home folder is a memory disk** and counts towards the memory limit. It is gone when the lab ends.
