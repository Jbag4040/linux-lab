# Real Linux labs: the plan and where it stands

Based on the "Linux Tutorial Platform" architecture plan, adapted to what Linux Lab already is.

## Decisions that differ from the original plan

| The plan said | Linux Lab does | Why |
| --- | --- | --- |
| Supabase accounts with verified email | Keep the existing Cloudflare Worker and D1 accounts; the owner approves each person for real machines | The site promises that it never asks for an email address, and that no outside company holds account data. Moving would also break existing logins. |
| CAPTCHA against bots | Approval by name | A robot can register, but it cannot reach a machine. |
| Row Level Security | Every query runs in the Worker, for the signed-in name only | D1 is never reachable from a browser, so there is nothing for row rules to protect. |
| 2 GB storage per student | 192 MB memory disk | Docker cannot enforce a disk quota on an ordinary filesystem. A limit that is not enforced is not a limit. |
| Existing hardware at home | A free Oracle Cloud Arm server | It has to be on all day, and there is no computer here that is. Until Oracle has a free Arm machine, a temporary trial server does the work. Google's free machine has 1 GB of memory, and the free AWS plan ends after 6 months. |
| Restricted outbound network | No network | The safest version of "restricted". Opening parts of it needs its own firewall design. |

## Status

| Step | Status |
| --- | --- |
| 1. Integrate without rebuilding the site | Done: separate modules, no framework, one setting switches it off |
| 2. Accounts | Done with the existing accounts: approval, suspension, administrator role |
| 3. Database | Done: table `lab_access`. Lab history stays in the audit log of the lab machine |
| 4. Containers | Done for Ubuntu. Debian, Alpine and Rocky Linux: next |
| 5. Terminal gateway | Done: tickets, ownership, resize, reconnect, limits, expiry |
| 6. Virtual machines | Not built, and switched off honestly. Needs a machine with KVM |
| 7. Limits and security | Done, with tests that attack real containers, on real x86 and Arm machines in GitHub Actions. gVisor: supported by a setting, not tested |
| 8. Deployment | Live since 30 December 2026 on a temporary server, set up with `labserver/setup.sh`. Next: the permanent free Arm server |
| 9. Tests and private beta | Automated tests done, and the owner has used a real server from the live site. Next: a beta with a few people you know |
| 10. Expansion | Later: graded exercises on real machines, usage overview, more systems |
