/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Simulated cloud tools (Server Administration course): the AWS CLI, jq, Docker (with
// Compose) and Terraform. Everything lives in `sys`, nothing here ever contacts a real provider, and all keys, ids and addresses are
// invented. Like the real programs, these tools always answer in English.
import { m } from './messages.js?v=20270101035358';
import { HOME_IP } from './netsim.js?v=20270101035358';

const ACCOUNT = '123456789012', AMI = 'ami-0a1b2c3d4e5f60718', REGISTRY = 'ghcr.io';
const inst = (n, name, env, type, state, sg = 'web-sg') => ({ id: 'i-0' + String(n).repeat(3) + 'lab', name, type, state, ip: `198.18.0.${n}`, priv: `10.0.1.${n}`, key: 'team-key', sg, tags: { Name: name, Env: env }, image: AMI });

export const cloudState = () => ({
  cloud: {
    login: false, region: '', made: 0, keypairs: ['team-key'],
    inst: [inst(11, 'web-prod', 'prod', 't3.small', 'running'), inst(12, 'db-prod', 'prod', 't3.medium', 'running', 'db-sg'), inst(13, 'old-demo', 'test', 't3.micro', 'stopped')],
    sgs: [{ id: 'sg-0web', name: 'web-sg', rules: [{ port: 80, cidr: '0.0.0.0/0' }, { port: 443, cidr: '0.0.0.0/0' }] }, { id: 'sg-0db', name: 'db-sg', rules: [{ port: 5432, cidr: '10.0.0.0/16' }] }],
    buckets: { 'team-assets-lab': { files: { 'logo.svg': '<svg/>\n' }, public: false, ver: false } },
    vpcs: [{ id: 'vpc-0default', cidr: '172.31.0.0/16' }], subnets: [], igws: [], rtbs: [], vols: [{ id: 'vol-0data', size: 50, at: 'i-0121212lab' }], snaps: [], alarms: [], profiles: { 'i-0121212lab': 'ssm-profile' }, cmds: {},
    asg: { min: 2, max: 6, desired: 2 }, sick: true, dns: {}, stacks: {},
    iam: { 'deploy-bot': [{ id: 'LABKEY-BOT-0001', on: true }] },
  },
  docker: { imgs: [], cons: [], login: false, hub: [], n: 0 },
});

const TF = `terraform {
  required_providers {
    aws = {
      source = "hashicorp/aws"
    }
  }
}

provider "aws" {
  region = "us-east-1"
}

resource "aws_security_group" "web" {
  name = "tf-web"
  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_instance" "web" {
  ami             = "${AMI}"
  instance_type   = "t3.micro"
  security_groups = [aws_security_group.web.name]
  tags = {
    Name = "tf-web"
  }
}
`;
export function seedCloud(put, home) {
  const c = home + '/cloud';
  put(c + '/ami.txt', AMI + '\n'); put(c + '/registry-token', 'lab-registry-token\n', { m: '600' });
  put(c + '/site/Dockerfile', 'FROM nginx:alpine\nCOPY index.html /usr/share/nginx/html/index.html\nEXPOSE 80\n'); put(c + '/site/index.html', '<h1>Hello from a container</h1>\n');
  put(c + '/infra/main.tf', TF);
  put(c + '/dns.yml', 'AWSTemplateFormatVersion: "2010-09-09"\nDescription: DNS record for the public web server\nResources:\n  WebRecord:\n    Type: AWS::Route53::RecordSet\n    Properties:\n      HostedZoneId: Z0LABZONE\n      Name: www.lab.example.com\n      Type: A\n      TTL: "300"\n      ResourceRecords:\n        - 198.18.0.11\n');
}

// ---- query languages: a small part of JMESPath (aws --query) and of jq
function splitTop(s, sep) { const out = []; let d = 0, q = '', cur = ''; for (const c of s) { if (q) { if (c === q) q = ''; } else if (c === "'" || c === '"') q = c; else if ('[({'.includes(c)) d++; else if ('])}'.includes(c)) d--; else if (c === sep && d === 0) { out.push(cur); cur = ''; continue; } cur += c; } out.push(cur); return out.map(x => x.trim()); }
const closing = (s, i) => { let d = 0, q = ''; for (let k = i; k < s.length; k++) { const c = s[k]; if (q) { if (c === q) q = ''; } else if (c === "'" || c === '"') q = c; else if ('[({'.includes(c)) d++; else if ('])}'.includes(c) && --d === 0) return k; } throw new Error('syntax'); };
const cmp = (l, op, r) => (op === '==' ? l === r : op === '!=' ? l !== r : op === '>' ? l > r : op === '<' ? l < r : op === '>=' ? l >= r : l <= r);
const lit = (t, get) => { const x = t.trim(); if (/^(['"`]).*\1$/.test(x)) return x.slice(1, -1); if (/^-?\d+(\.\d+)?$/.test(x)) return +x; if (x === 'true' || x === 'false') return x === 'true'; if (x === 'null') return null; return get(x); };
function condition(s, get) { return splitTop(s.replace(/&&/g, '\u0001').replace(/ and /g, '\u0001'), '\u0001').every(p => { const c = /^(.+?)\s*(==|!=|>=|<=|>|<)\s*(.+)$/.exec(p); return c ? cmp(lit(c[1], get), c[2], lit(c[3], get)) : !!get(p); }); }
export function jmes(data, query) { let d = data; for (const p of splitTop(query, '|')) d = path(d, p); return d; }
function path(d, s) {
  let proj = false; const ap = (f, keep) => { d = proj ? (Array.isArray(d) ? d : []).map(f).filter(x => keep || x != null) : f(d); };
  while (s) {
    let t;
    if (s === '@') return d;
    if ((t = /^\.?([A-Za-z_][\w-]*)(?!\()/.exec(s))) { const k = t[1]; ap(x => x?.[k] ?? null); s = s.slice(t[0].length); continue; }
    if ((t = /^\.?([[{])/.exec(s))) {
      const o = t[0].length - 1, e = closing(s, o), inner = s.slice(o + 1, e).trim(), brace = s[o] === '{'; s = s.slice(e + 1);
      if (brace) { const kv = splitTop(inner, ',').map(x => { const i = x.indexOf(':'); return [x.slice(0, i).trim(), x.slice(i + 1).trim()]; }); ap(x => Object.fromEntries(kv.map(([k, v]) => [k, path(x, v)])), true); }
      else if (inner === '') { d = (Array.isArray(d) ? d : []).flat(); proj = true; }
      else if (inner === '*') { if (!proj) { d = Array.isArray(d) ? d : []; proj = true; } }
      else if (/^-?\d+$/.test(inner)) ap(x => (Array.isArray(x) ? x.at(+inner) ?? null : null));
      else if (inner[0] === '?') { d = (Array.isArray(d) ? d.flat() : []).filter(x => condition(inner.slice(1), k => path(x, k))); proj = true; }
      else { const ps = splitTop(inner, ','); ap(x => ps.map(p => path(x, p)), true); }
      continue;
    }
    throw new Error('syntax');
  }
  return d;
}
function jqRun(vals, filter) {
  for (const stage of splitTop(filter, '|')) vals = splitTop(stage, ',').length > 1 && !/^[[{(]/.test(stage) ? vals.flatMap(v => splitTop(stage, ',').flatMap(f => jqStage([v], f))) : jqStage(vals, stage);
  return vals;
}
function jqStage(vals, s) {
  if (s === '.' || s === '') return vals;
  if (s === 'length') return vals.map(v => (v == null ? 0 : typeof v === 'object' ? Object.keys(v).length : String(v).length));
  if (s === 'keys') return vals.map(v => Object.keys(v ?? {}).sort());
  if (/^select\(/.test(s) && s.endsWith(')')) return vals.filter(v => condition(s.slice(7, -1), k => jqRun([v], k)[0]));
  if (s[0] === '[' && s.endsWith(']')) return vals.map(v => jqRun([v], s.slice(1, -1)));
  let out = vals, r = s;
  while (r) {
    let t;
    if ((t = /^\.?\[\]/.exec(r))) out = out.flatMap(v => { if (v == null || typeof v !== 'object') throw new Error(`Cannot iterate over ${v === null ? 'null' : typeof v}`); return Object.values(v); });
    else if ((t = /^\.?\[(-?\d+)\]/.exec(r))) out = out.map(v => (Array.isArray(v) ? v.at(+t[1]) ?? null : null));
    else if ((t = /^\.?\["([^"]+)"\]/.exec(r)) || (t = /^\.([A-Za-z_]\w*)/.exec(r))) { const k = t[1]; out = out.map(v => { if (Array.isArray(v) || (v != null && typeof v !== 'object')) throw new Error(`Cannot index ${Array.isArray(v) ? 'array' : typeof v} with "${k}"`); return v?.[k] ?? null; }); }
    else throw new Error('syntax error, unexpected input');
    r = r.slice(t[0].length);
  }
  return out;
}
function output(d, fmt) {
  if (d === null || d === undefined) return fmt === 'json' ? 'null' : 'None';
  if (fmt === 'json') return JSON.stringify(d, null, 4);
  const cell = x => (x == null ? 'None' : typeof x === 'object' ? JSON.stringify(x) : String(x));
  const rows = Array.isArray(d) ? (d.some(x => x && typeof x === 'object') ? d.map(x => (Array.isArray(x) ? x : x && typeof x === 'object' ? Object.values(x) : [x])) : fmt === 'text' ? [d] : d.map(x => [x])) : typeof d === 'object' ? [Object.values(d)] : [[d]];
  if (fmt === 'text') return rows.map(r => r.map(cell).join('\t')).join('\n');
  if (!rows.length) return '';
  const head = Array.isArray(d) && d[0] && !Array.isArray(d[0]) && typeof d[0] === 'object' ? [Object.keys(d[0])] : [], all = [...head, ...rows].map(r => r.map(cell));
  const w = []; for (const r of all) r.forEach((c, i) => { w[i] = Math.max(w[i] ?? 0, c.length); });
  const rule = '+' + w.map(n => '-'.repeat(n + 2)).join('+') + '+', line = r => '|' + w.map((n, i) => ` ${(r[i] ?? '').padEnd(n)} `).join('|') + '|';
  return [rule, ...(head.length ? [line(all[0]), rule] : []), ...all.slice(head.length).map(line), rule].join('\n');
}

export function createCloud({ sys, read, write, node, abs, acc, accParent, setSt, ensure, user, cwd }) {
  const C = () => sys.cloud, fail = (t, n = 1) => { setSt(n); return t; };
  const awsErr = (code, op, t) => fail(`\nAn error occurred (${code}) when calling the ${op} operation: ${t}`, 254);
  const instJson = i => ({ InstanceId: i.id, ImageId: i.image, InstanceType: i.type, KeyName: i.key, State: { Name: i.state }, PublicIpAddress: i.state === 'running' ? i.ip : null, PrivateIpAddress: i.priv, SecurityGroups: [{ GroupName: i.sg }], Tags: Object.entries(i.tags).map(([Key, Value]) => ({ Key, Value })) });
  // Every running instance is a machine on the simulated internet, so ssh, nc and curl can reach it.
  function syncHosts() {
    for (const [k, r] of Object.entries(sys.remote)) if (r.cloud && !C().inst.some(i => i.id === r.cloud && i.state === 'running')) delete sys.remote[k];
    for (const i of C().inst) if (i.state === 'running') sys.remote[i.id] ??= { name: 'ip-' + i.priv.replace(/\./g, '-'), ip: i.ip, users: ['ubuntu'], keys: [], ports: /db/.test(i.name) ? [22, 5432] : [22, 80], svc: { ssh: 'active' }, up: '2 min', dirs: [], files: { '/var/www/index.html': `<h1>${i.name}</h1>\n` }, cloud: i.id };
  }
  const group = o => C().sgs.find(g => g.name === (o['group-name']?.[0] ?? '') || g.id === o['group-id']?.[0]);
  function addInstance(o) { const n = 21 + C().made++; const i = { id: `i-0${n}${n}lab`, state: 'running', ip: `198.18.0.${n}`, priv: `10.0.1.${n}`, tags: {}, image: AMI, key: null, sg: 'default', ...o }; i.name = i.tags.Name ?? i.id; C().inst.push(i); syncHosts(); return i; }
  // ssh to a cloud server: the security group, the instance state and the key file all have to be right.
  function login(t, idf) {
    const i = C().inst.find(x => x.id === t.r.cloud), g = C().sgs.find(x => x.name === i?.sg);
    if (i?.state !== 'running' || !g?.rules.some(r => r.port === 22 && ['0.0.0.0/0', HOME_IP + '/32'].includes(r.cidr))) return fail(m('sshTimeout', t.h), 255);
    const k = idf && node(abs(idf)), no = `${t.u}@${t.h}: ${m('sshDenied')}`;
    if (!k || k.t !== 'f') return fail(no, 255);
    if (!/00$/.test(k.m)) return fail(`@ WARNING: UNPROTECTED PRIVATE KEY FILE! @\nPermissions 0${k.m} for '${idf}' are too open.\nThis private key will be ignored.\n${no}`, 255);
    return t.r.users.includes(t.u) && i.key && k.d.includes(`key-pair:${i.key}\n`) ? '' : fail(no, 255);
  }
  // Splits "--name value value --flag" into { pos, o }.
  function opts(a) { const pos = [], o = {}; let cur = null; for (const x of a) { if (x.startsWith('--')) { const [k, v] = x.slice(2).split(/=(.*)/s); cur = o[k] = v === undefined ? [] : [v]; if (['recursive', 'delete', 'dryrun', 'force', 'no-cli-pager'].includes(k)) cur = null; } else if (cur) cur.push(x); else pos.push(x); } return { pos, o }; }
  const kv = s => Object.fromEntries([...(s ?? '').matchAll(/\{Key=([^,}]+),Value=([^}]*)\}/g)].map(x => [x[1], x[2]]));

  function s3(sub, args, o) {
    const B = C().buckets, u = p => { const x = /^s3:\/\/([^/]+)\/?(.*)$/.exec(p ?? ''); return x && { b: x[1], k: x[2] }; };
    const noB = (b, op) => awsErr('NoSuchBucket', op, 'The specified bucket does not exist'), dry = 'dryrun' in o ? '(dryrun) ' : '';
    if (sub === 'ls') {
      if (!args[0]) return Object.keys(B).map(b => `2026-12-13 13:05:00 ${b}`).join('\n');
      const x = u(args[0]) ?? { b: args[0], k: '' }; if (!B[x.b]) return noB(x.b, 'ListObjectsV2');
      const seen = new Set(), rec = 'recursive' in o;
      return Object.entries(B[x.b].files).filter(([k]) => k.startsWith(x.k)).map(([k, d]) => { const r = k.slice(x.k.length); if (!rec && r.includes('/')) { const p = r.split('/')[0]; if (seen.has(p)) return null; seen.add(p); return `                           PRE ${p}/`; } return `2026-12-13 13:05:00 ${String(d.length).padStart(10)} ${rec ? k : k.split('/').pop()}`; }).filter(x => x !== null).join('\n');
    }
    if (sub === 'mb') { const x = u(args[0]); if (!x) return fail('Error: Invalid argument type', 252); if (!/^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/.test(x.b)) return fail(`make_bucket failed: ${args[0]} Invalid bucket name "${x.b}"`); if (B[x.b]) return fail(`make_bucket failed: ${args[0]} An error occurred (BucketAlreadyOwnedByYou)`); B[x.b] = { files: {}, public: false, ver: false }; return `make_bucket: ${x.b}`; }
    if (sub === 'rb') { const x = u(args[0]); if (!x || !B[x.b]) return noB('', 'DeleteBucket'); if (Object.keys(B[x.b].files).length && !('force' in o)) return fail(`remove_bucket failed: ${args[0]} An error occurred (BucketNotEmpty)`); delete B[x.b]; return `remove_bucket: ${x.b}`; }
    if (sub === 'rm') { const x = u(args[0]); if (!x || !B[x.b]) return noB('', 'DeleteObject'); const ks = Object.keys(B[x.b].files).filter(k => ('recursive' in o ? k.startsWith(x.k) : k === x.k)); if (!dry) for (const k of ks) delete B[x.b].files[k]; return ks.map(k => `${dry}delete: s3://${x.b}/${k}`).join('\n'); }
    if (sub !== 'cp' && sub !== 'sync') return `${m('usage')}: aws s3 ls | mb | cp | sync | rm | rb`;
    const [from, to] = args, uf = u(from), ut = u(to); if (!from || !to || !!uf === !!ut) return fail(`${m('usage')}: aws s3 ${sub} LOCAL s3://BUCKET/ | s3://BUCKET/ LOCAL`, 252);
    const x = uf ?? ut; if (!B[x.b]) return noB(x.b, uf ? 'ListObjectsV2' : 'PutObject');
    const F = B[x.b].files, pre = x.k && (sub === 'sync' || 'recursive' in o) ? x.k.replace(/\/?$/, '/') : x.k;
    const many = sub === 'sync' || 'recursive' in o, out = [];
    if (ut) {
      const n = node(abs(from)); if (!n) return fail(`The user-provided path ${from} does not exist.`, 255);
      if (!acc(from, 4)) return fail(`upload failed: ${from} [Errno 13] Permission denied`);
      if (n.t === 'd' && !many) return fail(`upload failed: ${from} Is a directory (use --recursive or sync)`);
      const files = []; const go = (d, p) => { for (const k of Object.keys(d.c).sort()) d.c[k].t === 'd' ? go(d.c[k], p + k + '/') : d.c[k].t === 'f' && files.push([p + k, d.c[k].d]); };
      if (n.t === 'd') go(n, ''); else files.push([!pre || pre.endsWith('/') ? abs(from).at(-1) : '', n.d]);
      for (const [k, d] of files) { if (sub === 'sync' && F[pre + k] === d) continue; if (!dry) F[pre + k] = d; out.push(`${dry}upload: ${from.replace(/\/$/, '')}${n.t === 'd' ? '/' + k : ''} to s3://${x.b}/${pre + k}`); }
      if (sub === 'sync' && 'delete' in o) for (const k of Object.keys(F)) if (k.startsWith(pre) && !files.some(f => pre + f[0] === k)) { if (!dry) delete F[k]; out.push(`${dry}delete: s3://${x.b}/${k}`); }
      return out.join('\n');
    }
    const ks = many ? Object.keys(F).filter(k => k.startsWith(pre)) : [x.k]; if (!many && F[x.k] === undefined) return awsErr('404', 'HeadObject', 'Key "' + x.k + '" does not exist');
    for (const k of ks) {
      const isDir = node(abs(to))?.t === 'd', dest = many ? to.replace(/\/$/, '') + '/' + k.slice(pre.length) : isDir ? to.replace(/\/$/, '') + '/' + k.split('/').pop() : to;
      if (!dry) { if (!accParent(dest, 3) || (many && !ensure(dest.slice(0, dest.lastIndexOf('/'))))) return fail(`download failed: s3://${x.b}/${k} [Errno 13] Permission denied`); write(dest, F[k]); } out.push(`${dry}download: s3://${x.b}/${k} to ${dest}`);
    }
    return out.join('\n');
  }

  function ec2(sub, o) {
    const c = C(), ids = o['instance-ids'] ?? [];
    if (sub === 'describe-instances') {
      let l = c.inst.filter(i => i.state !== 'gone' && (!ids.length || ids.includes(i.id)));
      for (const f of o.filters ?? []) { const x = /^Name=([^,]+),Values=(.+)$/.exec(f); if (!x) return fail("Error parsing parameter '--filters'", 252); const v = x[2].split(','); l = l.filter(i => (x[1] === 'instance-state-name' ? v.includes(i.state) : x[1].startsWith('tag:') ? v.includes(i.tags[x[1].slice(4)]) : x[1] === 'instance-type' ? v.includes(i.type) : true)); }
      return { Reservations: l.map(i => ({ Instances: [instJson(i)] })) };
    }
    if (sub === 'run-instances') {
      const im = o['image-id']?.[0], ty = o['instance-type']?.[0], k = o['key-name']?.[0] ?? null, g = o['security-groups']?.[0] ?? o['security-group-ids']?.[0];
      if (!im) return awsErr('MissingParameter', 'RunInstances', 'The request must contain the parameter ImageId');
      if (!/^ami-[0-9a-f]+$/.test(im)) return awsErr('InvalidAMIID.Malformed', 'RunInstances', `Invalid id: "${im}"`);
      if (im !== AMI) return awsErr('InvalidAMIID.NotFound', 'RunInstances', `The image id '[${im}]' does not exist`);
      if (!/^[a-z]+\d[a-z]*\.\w+$/.test(ty ?? '')) return awsErr('InvalidParameterValue', 'RunInstances', `Invalid value '${ty ?? ''}' for InstanceType.`);
      if (k && !c.keypairs.includes(k)) return awsErr('InvalidKeyPair.NotFound', 'RunInstances', `The key pair '${k}' does not exist`);
      const sg = g ? c.sgs.find(x => x.name === g || x.id === g) : { name: 'default' }; if (!sg) return awsErr('InvalidGroup.NotFound', 'RunInstances', `The security group '${g}' does not exist`);
      return { Instances: [instJson(addInstance({ type: ty, key: k, sg: sg.name, tags: kv(o['tag-specifications']?.join(' ')) }))] };
    }
    const act = { 'terminate-instances': ['gone', 'TerminatingInstances', 'shutting-down'], 'stop-instances': ['stopped', 'StoppingInstances', 'stopping'], 'start-instances': ['running', 'StartingInstances', 'pending'] }[sub];
    if (act) {
      if (!ids.length) return fail('aws: [ERROR]: the following arguments are required: --instance-ids', 252);
      const l = ids.map(x => c.inst.find(i => i.id === x && i.state !== 'gone')), miss = l.findIndex(x => !x); if (miss >= 0) return awsErr('InvalidInstanceID.NotFound', act[1].replace(/ing/, 'e'), `The instance ID '${ids[miss]}' does not exist`);
      const r = l.map(i => ({ InstanceId: i.id, CurrentState: { Name: act[2] }, PreviousState: { Name: i.state } })); for (const i of l) i.state = act[0]; syncHosts(); return { [act[1]]: r };
    }
    if (sub === 'create-tags') { const l = c.inst.filter(i => (o.resources ?? []).includes(i.id)); for (const t of o.tags ?? []) { const x = /^Key=([^,]+),Value=(.*)$/.exec(t); if (x) for (const i of l) { i.tags[x[1]] = x[2]; if (x[1] === 'Name') i.name = x[2]; } } return ''; }
    if (sub === 'create-key-pair') { const k = o['key-name']?.[0]; if (!k) return fail('aws: [ERROR]: the following arguments are required: --key-name', 252); if (c.keypairs.includes(k)) return awsErr('InvalidKeyPair.Duplicate', 'CreateKeyPair', `The keypair already exists`); c.keypairs.push(k); return { KeyName: k, KeyMaterial: `-----BEGIN LAB KEY-----\nkey-pair:${k}\n-----END LAB KEY-----` }; }
    if (sub === 'describe-key-pairs') return { KeyPairs: c.keypairs.map(KeyName => ({ KeyName })) };
    if (sub === 'delete-key-pair') { c.keypairs = c.keypairs.filter(k => k !== o['key-name']?.[0]); return { Return: true }; }
    if (sub === 'create-security-group') { const n = o['group-name']?.[0]; if (!n || !o.description?.length) return fail(`aws: [ERROR]: the following arguments are required: ${n ? '--description' : '--group-name'}`, 252); if (group(o)) return awsErr('InvalidGroup.Duplicate', 'CreateSecurityGroup', `The security group '${n}' already exists`); const g = { id: 'sg-0' + n.replace(/[^a-z0-9]/gi, ''), name: n, rules: [] }; c.sgs.push(g); return { GroupId: g.id }; }
    if (sub === 'describe-security-groups') { const l = o['group-names']?.length ? c.sgs.filter(g => o['group-names'].includes(g.name)) : c.sgs; return { SecurityGroups: l.map(g => ({ GroupName: g.name, GroupId: g.id, IpPermissions: g.rules.map(r => ({ IpProtocol: 'tcp', FromPort: r.port, ToPort: r.port, IpRanges: [{ CidrIp: r.cidr }] })) })) }; }
    if (sub === 'authorize-security-group-ingress' || sub === 'revoke-security-group-ingress') {
      const add = sub[0] === 'a', op = add ? 'AuthorizeSecurityGroupIngress' : 'RevokeSecurityGroupIngress', g = group(o), port = +(o.port?.[0] ?? NaN), cidr = o.cidr?.[0] ?? '';
      if (!g) return awsErr('InvalidGroup.NotFound', op, 'The security group does not exist');
      if (!(port > 0 && port < 65536) || o.protocol?.[0] !== 'tcp') return awsErr('InvalidParameterValue', op, 'Use --protocol tcp and a --port number');
      if (!/^\d+\.\d+\.\d+\.\d+\/\d+$/.test(cidr)) return awsErr('InvalidParameterValue', op, `CIDR block ${cidr} is malformed`);
      const at = g.rules.findIndex(r => r.port === port && r.cidr === cidr);
      if (add && at >= 0) return awsErr('InvalidPermission.Duplicate', op, 'the specified rule already exists'); if (!add && at < 0) return awsErr('InvalidPermission.NotFound', op, 'The specified rule does not exist in this security group.');
      add ? g.rules.push({ port, cidr }) : g.rules.splice(at, 1); return { Return: true };
    }
    // networks: a VPC becomes public through an internet gateway and a route table that points to it
    const one = k => o[k]?.[0], V = c.vpcs.find(x => x.id === one('vpc-id')), miss = (n, op) => awsErr(`Invalid${n}ID.NotFound`, op, `The ${n.toLowerCase()} ID does not exist`), CIDR = /^\d+\.\d+\.\d+\.\d+\/\d+$/;
    if (sub === 'describe-vpcs') return { Vpcs: c.vpcs.map(x => ({ VpcId: x.id, CidrBlock: x.cidr })) };
    if (sub === 'create-vpc') { if (!CIDR.test(one('cidr-block') ?? '')) return awsErr('InvalidParameterValue', 'CreateVpc', 'Use --cidr-block, for example 10.50.0.0/16'); const x = { id: 'vpc-0lab' + c.vpcs.length, cidr: one('cidr-block') }; c.vpcs.push(x); return { Vpc: { VpcId: x.id, CidrBlock: x.cidr } }; }
    if (sub === 'describe-subnets') return { Subnets: c.subnets.map(x => ({ SubnetId: x.id, VpcId: x.vpc, CidrBlock: x.cidr })) };
    if (sub === 'create-subnet') { if (!V) return miss('Vpc', 'CreateSubnet'); const q = one('cidr-block') ?? ''; if (!CIDR.test(q) || !q.startsWith(V.cidr.split('.').slice(0, 2).join('.') + '.')) return awsErr('InvalidSubnet.Range', 'CreateSubnet', `The CIDR '${q}' is invalid.`); const x = { id: 'subnet-0lab' + (c.subnets.length + 1), vpc: V.id, cidr: q, rtb: null }; c.subnets.push(x); return { Subnet: { SubnetId: x.id, VpcId: V.id, CidrBlock: q } }; }
    if (sub === 'create-internet-gateway') { const x = { id: 'igw-0lab' + (c.igws.length + 1), vpc: null }; c.igws.push(x); return { InternetGateway: { InternetGatewayId: x.id } }; }
    if (sub === 'attach-internet-gateway') { const g = c.igws.find(x => x.id === one('internet-gateway-id')); if (!g || !V) return miss(g ? 'Vpc' : 'InternetGateway', 'AttachInternetGateway'); g.vpc = V.id; return ''; }
    if (sub === 'create-route-table') { if (!V) return miss('Vpc', 'CreateRouteTable'); const x = { id: 'rtb-0lab' + (c.rtbs.length + 1), vpc: V.id, gw: null }; c.rtbs.push(x); return { RouteTable: { RouteTableId: x.id, VpcId: V.id } }; }
    const T = c.rtbs.find(x => x.id === one('route-table-id'));
    if (sub === 'create-route') { const g = c.igws.find(x => x.id === one('gateway-id')); if (!T) return miss('RouteTable', 'CreateRoute'); if (!g || g.vpc !== T.vpc) return awsErr('InvalidGatewayID.NotFound', 'CreateRoute', 'The gateway does not exist or is not attached to this VPC'); if (one('destination-cidr-block') !== '0.0.0.0/0') return awsErr('InvalidParameterValue', 'CreateRoute', 'Use --destination-cidr-block 0.0.0.0/0'); T.gw = g.id; return { Return: true }; }
    if (sub === 'associate-route-table') { const x = c.subnets.find(k => k.id === one('subnet-id')); if (!T || !x) return miss(T ? 'Subnet' : 'RouteTable', 'AssociateRouteTable'); x.rtb = T.id; return { AssociationId: 'rtbassoc-0lab' }; }
    if (sub === 'describe-route-tables') return { RouteTables: c.rtbs.map(x => ({ RouteTableId: x.id, VpcId: x.vpc, Routes: [{ DestinationCidrBlock: c.vpcs.find(k => k.id === x.vpc)?.cidr, GatewayId: 'local' }, ...(x.gw ? [{ DestinationCidrBlock: '0.0.0.0/0', GatewayId: x.gw }] : [])] })) };
    // disks and snapshots
    const vj = x => ({ VolumeId: x.id, Size: x.size, State: x.at ? 'in-use' : 'available', Attachments: x.at ? [{ InstanceId: x.at }] : [] }), W = c.vols.find(x => x.id === one('volume-id'));
    if (sub === 'describe-volumes') return { Volumes: c.vols.map(vj) }; if (sub === 'describe-snapshots') return { Snapshots: c.snaps.map(x => ({ SnapshotId: x.id, VolumeId: x.vol, Description: x.d, State: 'completed' })) };
    if (sub === 'create-snapshot') { if (!W) return miss('Volume', 'CreateSnapshot'); const x = { id: 'snap-0lab' + (c.snaps.length + 1), vol: W.id, size: W.size, d: (o.description ?? []).join(' ') }; c.snaps.push(x); return { SnapshotId: x.id, VolumeId: W.id, State: 'pending' }; }
    if (sub === 'create-volume') { const sn = one('snapshot-id'), x0 = sn && c.snaps.find(x => x.id === sn); if (sn && !x0) return awsErr('InvalidSnapshot.NotFound', 'CreateVolume', `The snapshot '${sn}' does not exist.`); if (!one('availability-zone')) return fail('aws: [ERROR]: the following arguments are required: --availability-zone', 252); const x = { id: 'vol-0lab' + c.vols.length, size: +(one('size') ?? x0?.size ?? 8), at: null, from: sn ?? null }; c.vols.push(x); return vj(x); }
    if (sub === 'attach-volume') { const i = c.inst.find(x => x.id === one('instance-id') && x.state !== 'gone'); if (!W || !i) return miss(W ? 'Instance' : 'Volume', 'AttachVolume'); if (W.at) return awsErr('VolumeInUse', 'AttachVolume', `${W.id} is already attached to an instance`); W.at = i.id; return { State: 'attaching', Device: one('device') ?? '/dev/sdf' }; }
    if (sub === 'associate-iam-instance-profile') { const i = c.inst.find(x => x.id === one('instance-id') && x.state !== 'gone'), n = /Name=(\S+)/.exec(one('iam-instance-profile') ?? '')?.[1]; if (!i) return miss('Instance', 'AssociateIamInstanceProfile'); if (n !== 'ssm-profile') return awsErr('InvalidParameterValue', 'AssociateIamInstanceProfile', `Value (${n ?? ''}) for parameter iamInstanceProfile.name is invalid`); c.profiles[i.id] = n; return { State: 'associating' }; }
    return fail(`aws: [ERROR]: argument operation: Found invalid choice '${sub ?? ''}'`, 252);
  }
  // Load balancing, scaling, monitoring, Systems Manager, DNS, CloudFormation and AWS Backup.
  const TG = 'arn:aws:elasticloadbalancing:us-east-1:123456789012:targetgroup/web-tg/lab';
  function more(svc, sub, o) {
    const c = C(), one = k => o[k]?.[0], bad = () => fail(`aws: [ERROR]: argument operation: Found invalid choice '${sub ?? ''}'`, 252), req = (...k) => { const x = k.filter(y => !o[y]?.length); return x.length ? fail(`aws: [ERROR]: the following arguments are required: ${x.map(y => '--' + y).join(', ')}`, 252) : ''; };
    if (svc === 'elbv2') { if (sub === 'describe-load-balancers') return { LoadBalancers: [{ LoadBalancerName: 'web-alb', DNSName: 'web-alb.us-east-1.elb.example.com', State: { Code: 'active' } }] }; if (sub === 'describe-target-groups') return { TargetGroups: [{ TargetGroupName: 'web-tg', TargetGroupArn: TG, HealthCheckPath: '/healthz' }] }; if (sub === 'describe-target-health') { if (one('target-group-arn') !== TG) return req('target-group-arn') || awsErr('TargetGroupNotFound', 'DescribeTargetHealth', 'One or more target groups not found'); return { TargetHealthDescriptions: Array.from({ length: c.asg.desired }, (_, i) => ({ Target: { Id: `i-0asg${i + 1}lab`, Port: 80 }, TargetHealth: c.sick && i === 1 ? { State: 'unhealthy', Reason: 'Target.ResponseCodeMismatch', Description: 'Health checks failed with these codes: [502]' } : { State: 'healthy' } })) }; } return bad(); }
    if (svc === 'autoscaling') { const A = c.asg; if (sub === 'describe-auto-scaling-groups') return { AutoScalingGroups: [{ AutoScalingGroupName: 'web-asg', MinSize: A.min, MaxSize: A.max, DesiredCapacity: A.desired }] }; if (sub === 'terminate-instance-in-auto-scaling-group') { if (!/^i-0asg\dlab$/.test(one('instance-id') ?? '')) return awsErr('ValidationError', 'TerminateInstanceInAutoScalingGroup', 'Instance Id not found'); if (one('instance-id') === 'i-0asg2lab') c.sick = false; return { Activity: { StatusCode: 'InProgress', Description: `Terminating EC2 instance: ${one('instance-id')}, a replacement follows` } }; } if (sub !== 'set-desired-capacity' && sub !== 'update-auto-scaling-group') return bad(); if (one('auto-scaling-group-name') !== 'web-asg') return awsErr('ValidationError', sub, 'AutoScalingGroup name not found'); const n = one('desired-capacity'), x = one('max-size'), y = one('min-size'); if (x) A.max = +x; if (y) A.min = +y; if (n) { if (!(+n >= A.min && +n <= A.max)) return awsErr('ValidationError', 'SetDesiredCapacity', `New SetDesiredCapacity value ${n} is outside of the range ${A.min} to ${A.max}`); A.desired = +n; } return ''; }
    if (svc === 'cloudwatch') { if (sub === 'describe-alarms') return { MetricAlarms: c.alarms.map(x => ({ AlarmName: x.name, MetricName: x.metric, Threshold: x.th, StateValue: 'OK' })) }; if (sub !== 'put-metric-alarm') return bad(); const e = req('alarm-name', 'comparison-operator', 'evaluation-periods', 'metric-name', 'namespace', 'period', 'threshold', 'statistic'); if (e) return e; if (!/^(GreaterThan|LessThan)(OrEqualTo)?Threshold$/.test(one('comparison-operator'))) return awsErr('ValidationError', 'PutMetricAlarm', 'Invalid comparison operator'); c.alarms = c.alarms.filter(x => x.name !== one('alarm-name')); c.alarms.push({ name: one('alarm-name'), metric: one('metric-name'), th: +one('threshold'), op: one('comparison-operator'), dim: (o.dimensions ?? []).join(' '), act: (o['alarm-actions'] ?? []).join(' ') }); return ''; }
    if (svc === 'sns' && sub === 'list-topics') return { Topics: [{ TopicArn: 'arn:aws:sns:us-east-1:123456789012:oncall' }] };
    if (svc === 'logs') { if (sub === 'describe-log-groups') return { logGroups: [{ logGroupName: '/lab/web' }] }; return sub === 'tail' ? '2026-12-13T13:01:10 web GET / 200\n2026-12-13T13:01:44 web GET /cart 500 ERROR upstream timed out\n2026-12-13T13:02:03 web GET /cart 500 ERROR upstream timed out' : bad(); }
    if (svc === 'ssm') { const run = i => c.inst.find(x => x.id === i && x.state === 'running'); if (sub === 'describe-instance-information') return { InstanceInformationList: c.inst.filter(i => i.state === 'running' && c.profiles[i.id]).map(i => ({ InstanceId: i.id, PingStatus: 'Online', PlatformName: 'Ubuntu' })) }; if (sub === 'send-command') { const e = req('document-name', 'instance-ids', 'parameters'); if (e) return e; if (one('document-name') !== 'AWS-RunShellScript') return awsErr('InvalidDocument', 'SendCommand', 'Use the document AWS-RunShellScript'); const l = o['instance-ids']; if (l.some(i => !run(i) || !c.profiles[i])) return awsErr('InvalidInstanceId', 'SendCommand', 'Instances not in a valid state for account'); const id = 'cmd-0lab' + (Object.keys(c.cmds).length + 1); c.cmds[id] = { l, t: o.parameters.join(' ').replace(/^commands=/, '').replace(/^[\["']+|[\]"']+$/g, '') }; return { Command: { CommandId: id, Status: 'Pending' } }; } if (sub === 'get-command-invocation') { const k = c.cmds[one('command-id')]; if (!k || !k.l.includes(one('instance-id'))) return awsErr('InvocationDoesNotExist', 'GetCommandInvocation', ''); return { CommandId: one('command-id'), InstanceId: one('instance-id'), Status: 'Success', StandardOutputContent: /uptime/.test(k.t) ? ' 13:05:00 up 12 days, load average: 0.08, 0.06, 0.05' : /df/.test(k.t) ? '/dev/root 48G 19G 29G 40% /' : 'done' }; } if (sub === 'start-session') return 'This lab cannot open an interactive session. Use send-command.'; return bad(); }
    if (svc === 'route53') { if (sub === 'list-hosted-zones') return { HostedZones: [{ Id: '/hostedzone/Z0LABZONE', Name: 'lab.example.com.' }] }; if (sub !== 'list-resource-record-sets') return bad(); return one('hosted-zone-id') === 'Z0LABZONE' ? { ResourceRecordSets: Object.entries(c.dns).map(([Name, x]) => ({ Name, Type: 'A', TTL: 300, ResourceRecords: [{ Value: x }] })) } : awsErr('NoSuchHostedZone', 'ListResourceRecordSets', 'No hosted zone found'); }
    if (svc === 'cloudformation') { if (sub === 'describe-stacks') return { Stacks: Object.entries(c.stacks).map(([StackName, x]) => ({ StackName, StackStatus: x.st })) }; const n = one('stack-name'); if (sub === 'delete-stack') { for (const k of Object.keys(c.stacks[n]?.rec ?? {})) delete c.dns[k]; delete c.stacks[n]; return ''; } const f = one('template-file'), t = f ? read(f) : one('template-body') ? read(one('template-body').replace('file://', '')) : null; if (!['deploy', 'validate-template'].includes(sub)) return bad(); if (t === null) return fail(`Invalid template path ${f ?? ''}`, 255); if (/\t/.test(t) || !/^Resources:/m.test(t)) return awsErr('ValidationError', 'ValidateTemplate', 'Template format error: At least one Resources member must be defined.'); if (sub === 'validate-template') return { Description: /^Description:\s*(.+)/m.exec(t)?.[1] ?? '' }; if (!n) return req('stack-name'); const rec = {}; for (const x of t.matchAll(/Type:\s*AWS::Route53::RecordSet[\s\S]*?Name:\s*(\S+)[\s\S]*?ResourceRecords:\s*\n\s*-\s*(\S+)/g)) rec[x[1]] = x[2]; const same = JSON.stringify(c.stacks[n]?.rec) === JSON.stringify(rec); if (same) return `No changes to deploy. Stack ${n} is up to date`; Object.assign(c.dns, rec); const st = c.stacks[n] ? 'UPDATE_COMPLETE' : 'CREATE_COMPLETE'; c.stacks[n] = { rec, st }; return `Waiting for changeset to be created..\nWaiting for stack create/update to complete\nSuccessfully created/updated stack - ${n}`; }
    if (svc === 'backup') { if (sub === 'list-recovery-points-by-backup-vault') return { RecoveryPoints: [{ ResourceName: 'db-prod', CreationDate: '2026-12-13T03:00:00Z', Status: 'COMPLETED' }, { ResourceName: 'web-prod', CreationDate: '2026-12-09T03:00:00Z', Status: 'COMPLETED' }] }; if (sub === 'list-backup-jobs') return { BackupJobs: [{ ResourceName: 'db-prod', State: 'COMPLETED' }, { ResourceName: 'web-prod', State: 'FAILED', StatusMessage: 'Access denied' }] }; return bad(); }
    return null;
  }

  function aws(a) {
    const c = C(); if (a[0] === '--version') return 'aws-cli/2.33.0 Python/3.13.9 Linux/6.8.0-generic exe/x86_64';
    const { pos, o } = opts(a), [svc, sub, ...rest] = pos;
    if (!svc) return `${m('usage')}: aws [options] <command> <subcommand> [parameters]`;
    if (svc === 'login') { c.login = true; return `Opening your browser to sign in ...\nYou are signed in as arn:aws:iam::${ACCOUNT}:user/${user()}.\nTemporary credentials were saved for the profile default and refresh by themselves.`; }
    if (svc === 'logout') { c.login = false; return 'Removed the cached credentials.'; }
    if (svc === 'configure') {
      if (sub === 'set' && rest[0] === 'region' && rest[1]) { if (!/^[a-z]{2}-[a-z]+-\d$/.test(rest[1])) return fail(`Invalid region: ${rest[1]}`, 252); c.region = rest[1]; ensure('~/.aws'); write('~/.aws/config', `[default]\nregion = ${rest[1]}\n`); return ''; }
      if (sub === 'get' && rest[0] === 'region') { if (!c.region) setSt(1); return c.region; }
      if (sub === 'list') return `profile    default\naccess_key ${c.login ? '****************TEMP  login' : '<not set>'}\nregion     ${c.region || '<not set>'}`;
      return `${m('try')}: aws configure set region us-east-1`;
    }
    if (!c.login) return fail('Unable to locate credentials. You can configure credentials by running "aws login".', 253);
    if (svc === 's3') return s3(sub, rest, o);
    if (!c.region && svc === 'ec2') return fail('You must specify a region. You can also configure your region by running "aws configure set region us-east-1".', 253);
    let d;
    if (svc === 'sts' && sub === 'get-caller-identity') d = { UserId: 'LABUSER0001', Account: ACCOUNT, Arn: `arn:aws:iam::${ACCOUNT}:user/${user()}` };
    else if (svc === 'ec2') d = ec2(sub, o);
    else if (svc === 's3api') {
      const n = o.bucket?.[0], b = c.buckets[n]; if (sub === 'list-buckets') d = { Buckets: Object.keys(c.buckets).map(Name => ({ Name })) };
      else if (!b) return awsErr('NoSuchBucket', sub ?? '', 'The specified bucket does not exist');
      else if (sub === 'put-public-access-block') { const s = o['public-access-block-configuration']?.join('') ?? ''; if (!['BlockPublicAcls', 'IgnorePublicAcls', 'BlockPublicPolicy', 'RestrictPublicBuckets'].every(k => s.includes(k + '=true'))) return fail('Set all four values to true: BlockPublicAcls, IgnorePublicAcls, BlockPublicPolicy, RestrictPublicBuckets', 252); b.public = false; return ''; }
      else if (sub === 'get-public-access-block') { const v = !b.public; d = { PublicAccessBlockConfiguration: { BlockPublicAcls: v, IgnorePublicAcls: v, BlockPublicPolicy: v, RestrictPublicBuckets: v } }; }
      else if (sub === 'put-bucket-versioning') { const s = o['versioning-configuration']?.[0]; if (!/^Status=(Enabled|Suspended)$/.test(s ?? '')) return fail("Error parsing parameter '--versioning-configuration'", 252); b.ver = s.endsWith('Enabled'); return ''; }
      else if (sub === 'get-bucket-versioning') d = b.ver ? { Status: 'Enabled' } : '';
      else return fail(`aws: [ERROR]: argument operation: Found invalid choice '${sub ?? ''}'`, 252);
    } else if (svc === 'iam') {
      const un = o['user-name']?.[0] ?? '', ks = c.iam[un], id = o['access-key-id']?.[0], k = ks?.find(x => x.id === id);
      if (sub === 'list-users') d = { Users: Object.keys(c.iam).map(UserName => ({ UserName })) };
      else if (!ks) return awsErr('NoSuchEntity', sub ?? '', `The user with name ${un} cannot be found.`);
      else if (sub === 'list-access-keys') d = { AccessKeyMetadata: ks.map(x => ({ UserName: un, AccessKeyId: x.id, Status: x.on ? 'Active' : 'Inactive' })) };
      else if (!k) return awsErr('NoSuchEntity', sub ?? '', `The Access Key with id ${id ?? ''} cannot be found.`);
      else if (sub === 'update-access-key') { const s = o.status?.[0]; if (s !== 'Active' && s !== 'Inactive') return fail('Use --status Active or --status Inactive', 252); k.on = s === 'Active'; return ''; }
      else if (sub === 'delete-access-key') { c.iam[un] = ks.filter(x => x !== k); return ''; }
      else return fail(`aws: [ERROR]: argument operation: Found invalid choice '${sub ?? ''}'`, 252);
    } else { if (!c.region) return fail('You must specify a region. You can also configure your region by running "aws configure set region us-east-1".', 253); d = more(svc, sub, o); if (d === null) return fail(`aws: [ERROR]: argument command: Found invalid choice '${svc}'`, 252); }
    if (typeof d === 'string') return d;
    const fmt = o.output?.[0] ?? 'json'; if (!['json', 'text', 'table'].includes(fmt)) return fail(`Unknown output type: ${fmt}`, 252);
    if (o.query) { try { d = jmes(d, o.query.join(' ')); } catch { return fail(`Bad value for --query ${o.query.join(' ')}: invalid JMESPath expression`, 252); } }
    return output(d, fmt);
  }

  // ---- Docker
  const D = () => sys.docker, ref = r => (/:[^/]*$/.test(r) ? r : r + ':latest'), img = r => D().imgs.find(i => i.ref === ref(r));
  const con = n => D().cons.find(c => c.name === n || (n?.length > 2 && c.id.startsWith(n)));
  const boxOff = c => { c.on = false; sys.extra = sys.extra.filter(p => p.box !== c.id); };
  const boxOn = c => { c.on = true; if (c.host) sys.extra.push({ pid: sys.nextPid++, user: 'root', cpu: 0.1, mem: 0.6, cmd: `/usr/bin/docker-proxy -host-port ${c.host}`, port: c.host, http: c.body, box: c.id }); };
  const taken = p => sys.extra.some(x => x.port === p) || (sys.svc.nginx && sys.nginxPorts.includes(p)) || (p === 22 && sys.svc.ssh);
  function docker(a, inp) {
    const d = D(), [cmd, ...r] = a, plain = r.filter(x => x[0] !== '-');
    if (cmd === '--version' || cmd === 'version') return 'Docker version 29.1.3, build lab';
    if (cmd !== 'login' && !sys.us.docker?.on) return fail('Cannot connect to the Docker daemon at unix:///var/run/docker.sock. Is the docker daemon running?');
    if (cmd === 'images' || (cmd === 'image' && r[0] === 'ls')) return 'IMAGE'.padEnd(34) + 'ID'.padEnd(14) + 'SIZE\n' + d.imgs.map(i => i.ref.padEnd(34) + i.id.padEnd(14) + i.size).join('\n');
    if (cmd === 'ps' || (cmd === 'container' && r[0] === 'ls')) return 'CONTAINER ID   IMAGE'.padEnd(37) + 'STATUS'.padEnd(12) + 'PORTS'.padEnd(26) + 'NAMES\n' + d.cons.filter(c => c.on || r.some(x => x === '-a' || x === '--all')).map(c => `${c.id}   ${c.img.padEnd(22)}${(c.on ? 'Up 1 min' : 'Exited (0)').padEnd(12)}${(c.on && c.host ? `0.0.0.0:${c.host}->${c.port}/tcp` : '').padEnd(26)}${c.name}`).join('\n');
    if (cmd === 'compose') { // one project per folder, described in compose.yaml
      const pr = cwd().split('/').pop(), t = read('compose.yaml') ?? read('docker-compose.yml'), sub = plain[0], mine = () => d.cons.filter(c => c.proj === pr); if (t === null) return fail('no configuration file provided: not found');
      const sv = []; let sec = '', cur = null; for (const l of t.split('\n')) { let x; if (/\t/.test(l)) return fail('yaml: found character that cannot start any token'); if ((x = /^(\w+):/.exec(l))) { sec = x[1]; cur = null; } else if (sec === 'services' && (x = /^  ([\w-]+):\s*$/.exec(l))) sv.push(cur = { n: x[1], img: '', p: null }); else if (cur && (x = /^\s+image:\s*(\S+)/.exec(l))) cur.img = x[1]; else if (cur && (x = /^\s+-\s*"?(\d+):(\d+)"?\s*$/.exec(l))) cur.p = [+x[1], +x[2]]; }
      if (!sv.length || sv.some(x => !x.img)) return fail(`service "${sv.find(x => !x.img)?.n ?? ''}" has neither an image nor a build context specified: invalid compose project`);
      if (sub === 'config') return t.replace(/\n$/, '');
      if (sub === 'up') { if (!r.includes('-d')) return fail('This lab has only one terminal, so start the project in the background: docker compose up -d'); const out = []; for (const x of [...sv].reverse()) { const nm = `${pr}-${x.n}-1`, old = d.cons.find(c => c.name === nm); if (old?.on && old.img === ref(x.img) && old.host === (x.p?.[0] ?? 0)) { out.push(` ✔ Container ${nm}  Running`); continue; } if (old) { boxOff(old); d.cons = d.cons.filter(c => c !== old); } if (x.p && taken(x.p[0])) return fail(out.join('\n') + `\nError response from daemon: failed to bind host port 0.0.0.0:${x.p[0]}/tcp: address already in use`); if (!/^[\w./-]+(:[\w.-]+)?$/.test(x.img) || /:99/.test(x.img)) return fail(`Error response from daemon: manifest for ${x.img} not found`); const c = { id: 'c0' + (100 + ++d.n) + 'fa7lab0', name: nm, img: ref(x.img), host: x.p?.[0] ?? 0, port: x.p?.[1] ?? 0, on: false, body: '<html><h1>Welcome to nginx!</h1></html>', proj: pr }; d.cons.push(c); boxOn(c); out.push(` ✔ Container ${nm}  Started`); } return out.join('\n'); }
      if (sub === 'down') { const l = mine(); for (const c of l) boxOff(c); d.cons = d.cons.filter(c => c.proj !== pr); return l.map(c => ` ✔ Container ${c.name}  Removed`).join('\n'); }
      if (sub === 'ps') return `${'NAME'.padEnd(16)} ${'IMAGE'.padEnd(16)} STATUS\n${mine().map(c => `${c.name.padEnd(16)} ${c.img.padEnd(16)} ${c.on ? 'Up' : 'Exited'}`).join('\n')}`; if (sub === 'logs') return mine().map(c => `${c.name}  | ready for start up`).join('\n');
      return `${m('usage')}: docker compose up -d | ps | logs | down | config`;
    }
    if (cmd === 'build') {
      const t = r[r.findIndex(x => x === '-t' || x === '--tag') + 1], tagged = r.some(x => x === '-t' || x === '--tag'), ctx = r.filter((x, i) => x[0] !== '-' && !(tagged && r[i - 1] && /^(-t|--tag)$/.test(r[i - 1]))).at(-1);
      if (!ctx) return fail('ERROR: docker: \'docker build\' requires 1 argument: the build context, for example a dot for this folder');
      const f = read(ctx.replace(/\/$/, '') + '/Dockerfile'); if (f === null) return fail('ERROR: failed to build: failed to read dockerfile: open Dockerfile: no such file or directory');
      const ls = f.split('\n').map(x => x.trim()).filter(x => x && x[0] !== '#'); let body = '<html><h1>Welcome to nginx!</h1></html>';
      if (!/^FROM\s+\S+/.test(ls[0] ?? '')) return fail('ERROR: failed to build: dockerfile parse error: no build stage in current context');
      for (const l of ls) { const c = /^COPY\s+(\S+)\s+\S+/.exec(l); if (c) { const p = ctx.replace(/\/$/, '') + '/' + c[1], n = node(abs(p)); if (!n) return fail(`ERROR: failed to build: "/${c[1]}": not found`); const x = n.t === 'd' ? read(p + '/index.html') : /index\.html$/.test(p) ? n.d : null; if (x !== null) body = x.trim(); } }
      const name = tagged && t ? ref(t) : '<none>:<none>'; if (!/^[a-z0-9<][\w.\-/<>]*:[\w.<>-]+$/.test(name)) return fail(`ERROR: failed to build: invalid tag "${t}": invalid reference format`);
      const id = 'sha' + (1000 + ++d.n) + 'lab'; d.imgs = d.imgs.filter(i => i.ref !== name); d.imgs.push({ ref: name, id, size: '52MB', body });
      return ls.map((l, i) => ` => [${i + 1}/${ls.length}] ${l}`).join('\n') + `\n => naming to ${name}`;
    }
    if (cmd === 'pull') { if (!plain[0]) return `${m('usage')}: docker pull IMAGE`; const n = ref(plain[0]); if (!/^(nginx|alpine|hello-world|ubuntu|postgres|redis):/.test(n) && !d.hub.some(x => x.ref === n)) return fail(`Error response from daemon: pull access denied for ${plain[0]}, repository does not exist or may require 'docker login'`); if (!img(n)) d.imgs.push({ ...(d.hub.find(x => x.ref === n) ?? { ref: n, id: 'sha' + (1000 + ++d.n) + 'lab', size: '48MB', body: '<html><h1>Welcome to nginx!</h1></html>' }) }); return `Status: Downloaded newer image for ${n}`; }
    if (cmd === 'run') {
      let name = null, pub = null, i = 0;
      for (; i < r.length && r[i][0] === '-'; i++) { if (r[i] === '--name') name = r[++i]; else if (r[i] === '-p' || r[i] === '--publish') pub = r[++i]; else if (['-e', '-v', '--restart', '--env', '--volume', '--network', '-u'].includes(r[i])) i++; }
      const im = r[i]; if (!im) return `${m('usage')}: docker run -d --name NAME -p HOST:CONTAINER IMAGE`;
      if (!img(im)) { const e = docker(['pull', im]); if (/^Error/.test(e)) return fail(`Unable to find image '${ref(im)}' locally\n${e}`, 125); }
      const p = pub === null ? null : /^(?:127\.0\.0\.1:)?(\d+):(\d+)$/.exec(pub); if (pub !== null && !p) return fail(`docker: invalid publish value: ${pub} (use HOST:CONTAINER, for example 8080:80)`, 125);
      const id = 'c0' + (100 + ++d.n) + 'fa7lab0', c = { id, name: name ?? 'box_' + d.n, img: ref(im), host: p ? +p[1] : 0, port: p ? +p[2] : 80, on: false, body: img(im).body };
      if (d.cons.some(x => x.name === c.name)) return fail(`docker: Error response from daemon: Conflict. The container name "/${c.name}" is already in use. Remove or rename that container first.`, 125);
      if (c.host && taken(c.host)) return fail(`docker: Error response from daemon: failed to bind host port 0.0.0.0:${c.host}/tcp: address already in use`, 125);
      d.cons.push(c); boxOn(c); return id;
    }
    if (['stop', 'start', 'restart', 'rm', 'logs', 'inspect'].includes(cmd)) {
      if (!plain.length) return `${m('usage')}: docker ${cmd} CONTAINER`; const out = [];
      for (const n of plain) {
        const c = con(n); if (!c) return fail(`Error response from daemon: No such container: ${n}`);
        if (cmd === 'logs') { out.push(`/docker-entrypoint.sh: Configuration complete; ready for start up\n[notice] nginx: start worker processes`); continue; }
        if (cmd === 'inspect') { out.push(JSON.stringify([{ Id: c.id, Name: '/' + c.name, Config: { Image: c.img }, State: { Running: c.on, Status: c.on ? 'running' : 'exited' } }], null, 4)); continue; }
        if (cmd === 'rm') { if (c.on && !r.some(x => /^-\w*f/.test(x) || x === '--force')) return fail(`Error response from daemon: cannot remove container "${c.name}": container is running: stop the container before removing or force remove`); boxOff(c); d.cons = d.cons.filter(x => x !== c); }
        else if (cmd === 'stop') boxOff(c); else { boxOff(c); if (c.host && taken(c.host)) return fail(`Error response from daemon: failed to bind host port 0.0.0.0:${c.host}/tcp: address already in use`); boxOn(c); }
        out.push(n);
      }
      return out.join('\n');
    }
    if (cmd === 'tag') { const s = plain[0] && img(plain[0]); if (!plain[1]) return `${m('usage')}: docker tag SOURCE TARGET`; if (!s) return fail(`Error response from daemon: No such image: ${ref(plain[0])}`); d.imgs = d.imgs.filter(i => i.ref !== ref(plain[1])); d.imgs.push({ ...s, ref: ref(plain[1]) }); return ''; }
    if (cmd === 'rmi') { const s = plain[0] && img(plain[0]); if (!s) return fail(`Error response from daemon: No such image: ${plain[0] ?? ''}`); d.imgs = d.imgs.filter(i => i !== s); return `Untagged: ${s.ref}`; }
    if (cmd === 'login') { const u = r[r.findIndex(x => x === '-u' || x === '--username') + 1]; if (!r.includes('--password-stdin') || !r.some(x => x === '-u' || x === '--username') || !u) return fail(`${m('usage')}: cat TOKENFILE | docker login ${REGISTRY} -u NAME --password-stdin`); if (!plain.includes(REGISTRY) || (inp ?? '').trim() !== 'lab-registry-token') return fail('Error response from daemon: Get "https://' + (plain.find(x => x !== u) ?? 'docker.io') + '/v2/": denied: denied'); d.login = true; return 'Login Succeeded'; }
    if (cmd === 'logout') { d.login = false; return `Removing login credentials for ${REGISTRY}`; }
    if (cmd === 'push') { const s = plain[0] && img(plain[0]); if (!s) return fail(`An image does not exist locally with the tag: ${plain[0] ?? ''}`); if (!s.ref.startsWith(REGISTRY + '/') || !d.login) return fail(s.ref.startsWith(REGISTRY + '/') ? 'denied: permission_denied: run docker login first' : `push access denied for ${s.ref.split(':')[0]}: tag the image with the address of your registry first, for example ${REGISTRY}/student/NAME:1.0`); d.hub = d.hub.filter(x => x.ref !== s.ref); d.hub.push({ ...s }); return `The push refers to repository [${s.ref.replace(/:[^:/]*$/, '')}]\n${s.ref.split(':').at(-1)}: digest: sha256:${s.id} size: 1570`; }
    return cmd ? fail(`docker: unknown command: docker ${cmd}`) : `${m('usage')}: docker build | run | ps | logs | stop | rm | images | tag | login | push`;
  }

  // ---- Terraform: reads the *.tf files of the current folder, compares them with terraform.tfstate, and changes the same simulated cloud
  const block = (t, i) => { let d = 0; for (let k = i; k < t.length; k++) { if (t[k] === '{') d++; else if (t[k] === '}' && --d === 0) return k; } return -1; };
  function tfRead() {
    const d = node(abs('.')), names = Object.keys(d?.c ?? {}).filter(k => k.endsWith('.tf')); if (!names.length) return { none: true };
    const t = names.map(k => d.c[k].d ?? '').join('\n').replace(/^\s*#.*$/gm, ''), res = {}; if ((t.match(/\{/g) ?? []).length !== (t.match(/\}/g) ?? []).length) return { err: 'Error: Unclosed configuration block' };
    for (const x of t.matchAll(/resource\s+"(\w+)"\s+"([\w-]+)"\s*\{/g)) {
      const e = block(t, x.index + x[0].length - 1), b = t.slice(x.index + x[0].length, e), g = k => new RegExp(`(?:^|\\s)${k}\\s*=\\s*"?([^"\\n]*)"?`).exec(b)?.[1].trim(), ad = `${x[1]}.${x[2]}`;
      if (res[ad]) return { err: `Error: Duplicate resource "${x[1]}" configuration` };
      if (x[1] === 'aws_instance') { if (!g('ami') || !g('instance_type')) return { err: `Error: Missing required argument\n\n  The argument "${g('ami') ? 'instance_type' : 'ami'}" is required for ${ad}.` }; res[ad] = { ami: g('ami'), instance_type: g('instance_type'), Name: g('Name') ?? '', group: /aws_security_group\.([\w-]+)/.exec(b)?.[1] ?? '' }; }
      else if (x[1] === 'aws_s3_bucket') { if (!g('bucket')) return { err: `Error: Missing required argument\n\n  The argument "bucket" is required for ${ad}.` }; res[ad] = { bucket: g('bucket') }; }
      else if (x[1] === 'aws_security_group') res[ad] = { name: g('name') ?? x[2], ports: [...b.matchAll(/ingress\s*\{([^}]*)\}/g)].map(r => `${/from_port\s*=\s*(\d+)/.exec(r[1])?.[1] ?? 0}<${/cidr_blocks\s*=\s*\["([^"]+)"/.exec(r[1])?.[1] ?? '0.0.0.0/0'}`).join(',') };
      else return { err: `Error: Invalid resource type\n\n  This lab knows aws_instance, aws_s3_bucket and aws_security_group, not "${x[1]}".` };
    }
    for (const [ad, r] of Object.entries(res)) if (r.group && !res['aws_security_group.' + r.group]) return { err: `Error: Reference to undeclared resource\n\n  ${ad} refers to aws_security_group.${r.group}, which is not declared.` };
    return { res };
  }
  const tfState = () => { try { return JSON.parse(read('terraform.tfstate') ?? '{}').resources ?? {}; } catch { return {}; } };
  const tfSave = r => write('terraform.tfstate', JSON.stringify({ version: 4, resources: r }, null, 2) + '\n');
  function tfDiff(want, have) {
    const out = []; for (const [k, v] of Object.entries(want)) { const h = have[k]?.attrs; if (!h) out.push(['+', k, v]); else { const ch = Object.keys(v).filter(x => h[x] !== v[x]); if (ch.length) out.push([ch.some(x => ['ami', 'bucket', 'name'].includes(x)) ? '-/+' : '~', k, v, ch, h]); } }
    for (const k of Object.keys(have)) if (!want[k]) out.push(['-', k, have[k].attrs]); return out;
  }
  const verb = { '+': 'will be created', '-': 'will be destroyed', '~': 'will be updated in-place', '-/+': 'must be replaced' };
  const show = df => df.map(([s, k, v, ch, h]) => `  # ${k} ${verb[s]}\n  ${s} resource "${k.split('.')[0]}" "${k.split('.')[1]}" {\n` + (ch ? ch.map(x => `      ~ ${x} = "${h[x]}" -> "${v[x]}"`) : Object.entries(v).filter(([, y]) => y).map(([x, y]) => `      ${s} ${x} = "${y}"`)).join('\n') + '\n    }').join('\n\n');
  const count = (df, ok) => { const n = (...s) => df.filter(x => s.includes(x[0])).length; return ok ? `${n('+', '-/+')} added, ${n('~')} changed, ${n('-', '-/+')} destroyed` : `${n('+', '-/+')} to add, ${n('~')} to change, ${n('-', '-/+')} to destroy`; };
  function tfDestroy(k, st) { const r = st[k], c = C(); if (k.startsWith('aws_instance')) { const i = c.inst.find(x => x.id === r.id); if (i) i.state = 'gone'; } else if (k.startsWith('aws_s3')) delete c.buckets[r.attrs.bucket]; else c.sgs = c.sgs.filter(g => g.name !== r.attrs.name); delete st[k]; }
  function tfMake(k, v, st) {
    const c = C(); if (k.startsWith('aws_security_group')) { c.sgs = c.sgs.filter(g => g.name !== v.name); c.sgs.push({ id: 'sg-0' + v.name.replace(/\W/g, ''), name: v.name, rules: v.ports.split(',').filter(Boolean).map(p => ({ port: +p.split('<')[0], cidr: p.split('<')[1] })) }); st[k] = { id: 'sg-0' + v.name.replace(/\W/g, ''), attrs: v }; }
    else if (k.startsWith('aws_s3')) { c.buckets[v.bucket] ??= { files: {}, public: false, ver: false }; st[k] = { id: v.bucket, attrs: v }; }
    else { const g = st['aws_security_group.' + v.group]?.attrs.name ?? 'default'; const i = st[k] && c.inst.find(x => x.id === st[k].id && x.state !== 'gone'); if (i) { i.type = v.instance_type; i.tags.Name = i.name = v.Name; i.sg = g; st[k].attrs = v; } else st[k] = { id: addInstance({ type: v.instance_type, sg: g, tags: v.Name ? { Name: v.Name } : {} }).id, attrs: v }; }
  }
  function terraform(a) {
    const cmd = a[0], auto = a.includes('-auto-approve'); if (cmd === 'version' || cmd === '--version') return 'Terraform v1.14.3\non linux_amd64';
    if (!['init', 'validate', 'fmt', 'plan', 'apply', 'destroy', 'state', 'show', 'output'].includes(cmd)) return `${m('usage')}: terraform init | validate | plan | apply | destroy | state list`;
    const f = tfRead(), st = tfState();
    if (cmd === 'state' || cmd === 'show') { const l = Object.keys(st).sort(); return l.length ? l.join('\n') : 'No state file was found!'; }
    if (cmd === 'fmt' || cmd === 'output') return '';
    const finit = () => { ensure('.terraform/providers'); write('.terraform.lock.hcl', 'provider "registry.terraform.io/hashicorp/aws" {}\n'); return 'Initializing provider plugins...\n- Installed hashicorp/aws (signed by HashiCorp)\n\nTerraform has been successfully initialized!'; };
    if (cmd === 'init' && !f.none && !/Unclosed/.test(f.err ?? '')) return finit();
    if (f.none) return cmd === 'init' ? 'Terraform initialized in an empty directory!' : fail('Error: No configuration files');
    if (f.err) return fail(f.err);
    if (!node(abs('.terraform'))) return fail('Error: Inconsistent dependency lock file\n\n  Run "terraform init" first to install the providers.');
    if (cmd === 'validate') return 'Success! The configuration is valid.';
    if (!C().login) return fail('Error: No valid credential sources found\n\n  Sign in with "aws login" first.');
    for (const k of Object.keys(st)) if (k.startsWith('aws_instance') && !C().inst.some(i => i.id === st[k].id && i.state !== 'gone')) delete st[k]; // somebody removed it by hand: Terraform notices the drift
    const df = tfDiff(cmd === 'destroy' ? {} : f.res, st);
    if (!df.length) return cmd === 'destroy' ? 'No changes. No objects need to be destroyed.' : 'No changes. Your infrastructure matches the configuration.';
    const plan = `Terraform will perform the following actions:\n\n${show(df)}\n\nPlan: ${count(df)}.`;
    if (cmd === 'plan') return plan;
    if (!auto) return fail(`${plan}\n\nDo you want to perform these actions? This lab cannot answer questions.\nRead the plan, then run: terraform ${cmd} -auto-approve`);
    const order = k => (k.startsWith('aws_security_group') ? 0 : 1);
    for (const [s, k] of [...df].sort((x, y) => order(y[1]) - order(x[1]))) if (s === '-' || s === '-/+') tfDestroy(k, st);
    for (const [s, k, v] of [...df].sort((x, y) => order(x[1]) - order(y[1]))) if (s !== '-') tfMake(k, v, st);
    syncHosts(); tfSave(st);
    return df.map(([s, k]) => `${k}: ${s === '-' ? 'Destruction' : s === '~' ? 'Modifications' : 'Creation'} complete`).join('\n') + `\n\n${cmd === 'destroy' ? 'Destroy' : 'Apply'} complete! Resources: ${count(df, true)}.`;
  }

  const commands = {
    aws, docker, terraform,
    jq(a, inp) {
      const fl = a.filter(x => /^-[a-zA-Z]+$/.test(x)).join(''), [f, file] = a.filter(x => !/^-[a-zA-Z]+$/.test(x));
      if (f === undefined) return `${m('usage')}: COMMAND | jq [-r] FILTER`;
      const t = file ? read(file) : inp; if (t === null || t === undefined) return fail(`jq: error: ${file ?? ''}: ${m('nofile')}`, 2);
      let v; try { v = JSON.parse(t); } catch { return fail('jq: parse error: Invalid literal, the input is not JSON', 2); }
      try { return jqRun([v], f).map(x => (fl.includes('r') && typeof x === 'string' ? x : JSON.stringify(x, null, fl.includes('c') ? 0 : 2))).join('\n'); } catch (e) { return fail(`jq: error: ${e.message}`, e.message.startsWith('syntax') ? 3 : 5); }
    },
  };
  return { commands, login, syncHosts, boxKilled: id => { const c = D().cons.find(x => x.id === id); if (c) boxOff(c); } };
}
