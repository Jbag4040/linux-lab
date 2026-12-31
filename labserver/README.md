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
| Using up the machine | Half a processor core (one on machines with 4 or more), 512 MB memory, 192 MB home, 128 processes, one lab per person, a ceiling for all, 15 minutes idle, 2 hours in total. |
| Browser reaching Docker | Impossible by design: nothing sent by the browser becomes a Docker option. |

The process that runs this service can control Docker, which equals root on this machine. So use a machine (or a virtual
machine) that contains nothing else you care about.

## Status

Live since 30 December 2026 at `labs.jmayo-dev.com`, on a temporary Oracle Cloud trial server (AMD, 1 OCPU, 8 GB, 12 students at
the same time). `setup.sh` and the whole path from the website to the terminal have been used there for real. The move to the free Arm
server described below waits for capacity at Oracle. The containers pass their tests on Arm in GitHub Actions, but `setup.sh` has
not run on a real Arm server yet.

## Set it up on a free server that is always on

The machine is an Oracle Cloud **Always Free** Arm server: 2 processor cores and 12 GB of memory, enough for 16 students at
the same time with the settings below. Oracle halved this allowance in June 2026, so check the current numbers in
[Oracle's documentation](https://docs.oracle.com/en-us/iaas/Content/FreeTier/resourceref.htm) first. Cloudflare Tunnel is free too.

**1. Create the server** (you do this yourself, because it needs your identity and a payment card for verification)

- Sign up at oracle.com/cloud/free. The *home region* cannot be changed later, and free servers exist only there.
- Create a *budget* with an e-mail alert at 1 dollar before anything else.
- Compute > Instances > Create: image **Ubuntu 24.04**, shape **Ampere, VM.Standard.A1.Flex, 2 OCPU, 12 GB**, and your SSH key.
- "Out of host capacity" means that the free machines in your region are taken right now. Try another availability domain, or try later.
  *Save as stack* on the last page keeps the form, so that each new try is one click on *Apply*.
- Do not add any firewall rule. Port 22 is open for you, and visitors never need another one.

**2. On your computer, make the keys and tell the account server** (use Git Bash on Windows)

    node labserver/make-keys.mjs
    cd worker
    npx wrangler d1 execute linux-lab --remote --file=migrations/0004-lab-access.sql
    npx wrangler secret put LAB_SIGNING_KEY < ../labserver/keys/lab-private.pem
    npx wrangler secret put ADMIN_KEY          # only if it is not set yet
    cd ..

Then move `labserver/keys/lab-private.pem` to your password manager. The server never needs it.

**3. Make a tunnel.** In the Cloudflare dashboard: Networking > Tunnels > Create Tunnel, name `linux-lab`, and copy the token.
Then add a route of the type *Published application*: hostname `labs.jmayo-dev.com`, service `http://localhost:8788`.

**4. On the server, run one script.** It asks for the public key line and the tunnel token, and does the rest.

    ssh ubuntu@ADDRESS-OF-THE-SERVER
    sudo git clone https://github.com/Jbag4040/linux-lab /opt/linux-lab
    sudo bash /opt/linux-lab/labserver/setup.sh

**5. Check it:** https://labs.jmayo-dev.com/health answers with `"ok":true`.

**6. Switch it on.** `LAB_BASE` in `js/config.js` already points to `https://labs.jmayo-dev.com`. If you use another address, change it there, run `npm run bump-version`, commit and push.

**7. Approve yourself**, after you have pressed "Ask for access" on the site:

    export LAB_ADMIN_KEY=...                   # the ADMIN_KEY of the Worker
    node worker/lab-access.mjs list
    node worker/lab-access.mjs approve YOURNAME --admin

To switch everything off again, empty `LAB_BASE`.

### Three rules of the free offer

- **Idle machines may be taken back.** Oracle may reclaim a free server when processor, network and memory all stay below 20% for
  7 days, and a quiet lab host does. Nothing is lost, because this machine stores no student data: create a new one and run the
  script again. Users report that Oracle exempts accounts that were upgraded to *Pay As You Go*; Oracle's documentation does not
  confirm it, and such an account can be charged for anything above the free limits.
- **Accounts can close.** Oracle may end free accounts that nobody uses for 30 days, so sign in now and then.
- **You are responsible for what happens on it.** That is why students need your approval and have no network.

### Moving to a new server

Create the new server and do step 4 there, with the same public key line and the same tunnel token. Then switch the old server off. The
website, the account server and the approvals stay as they are, because they only know the address of the tunnel. Labs that are running
during the move end.

### Another machine

Every Ubuntu 24.04 machine with 2 GB of memory or more works with the same script, for example a VM at home.

## Daily use

    node worker/lab-access.mjs approve NAME    # or: suspend NAME
    journalctl -u linux-lab-host -f            # who started and ended what; never what they typed

Suspending stops new access at once. A lab that is already open ends within its time limit; `sudo systemctl restart linux-lab-host` ends all of them now.
Security updates install themselves, and the student image is rebuilt every month. To update the program: `cd /opt/linux-lab && sudo git pull && sudo bash labserver/setup.sh`.

## Tests

    npm test               # rules, tickets, limits, hostile messages; needs no Docker
    npm run test:docker    # attacks real containers; needs the image

## Limits that are worth knowing

- **Containers are not virtual machines.** They share the kernel of the lab machine. That is fine for people you have approved, and not for anonymous visitors.
- **No root and no systemd inside.** The lessons about services, disks and firewalls therefore stay in the simulator until virtual machines exist. `POST /vms` answers `vmDisabled`.
- **The home folder is a memory disk** and counts towards the memory limit. It is gone when the lab ends.
