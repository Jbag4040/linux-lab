/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Mini bash interpreter for the simulated shell (Chapter 7).
// It splits text into statements, parses if/for/while/functions, expands variables and $(...) and runs
// each simple command through `env.simple(text)` (the shell's own pipeline runner).
//
// env = { simple(text) -> { out, st }, tok(text) -> [{v,q}], glob(tok) -> [string], base() -> { HOME, USER, PWD, ... } }
import { m } from './messages.js?v=20270101194153';

const LIMIT = 4000; // statements per run, a guard against endless loops
const KW = new Set(['then', 'do', 'else', 'fi', 'done', '}', 'elif', 'if', 'while', 'until']);

// ---- 1. Splitting text into statements ----
// Returns [{ t: text, op: 'seq' | '&&' | '||' }]. Quotes, $(...) and comments are respected.
export function splitUnits(text) {
  const out = []; let cur = '', op = 'seq', q = '', depth = 0;
  const push = next => { if (cur.trim()) out.push({ t: cur.trim(), op }); cur = ''; op = next; };
  for (let i = 0; i < text.length; i++) {
    const c = text[i], n = text[i + 1];
    if (q) { cur += c; if (c === '\\' && q === '"' && n !== undefined) cur += text[++i]; else if (c === q) q = ''; continue; }
    if (c === '\\' && n === '\n') { i++; continue; }
    if (c === '\\' && n !== undefined) { cur += c + text[++i]; continue; }
    if (c === '"' || c === "'") { q = c; cur += c; continue; }
    if (c === '#' && depth === 0 && (cur === '' || /\s$/.test(cur))) { while (i < text.length && text[i] !== '\n') i++; i--; continue; }
    if (c === '(') depth++;
    if (c === ')') depth = Math.max(0, depth - 1);
    if (depth === 0) {
      if (c === '\n' || (c === ';' && n !== ';')) { push('seq'); continue; }
      if (c === '&' && n === '&') { push('&&'); i++; continue; }
      if (c === '|' && n === '|') { push('||'); i++; continue; }
    }
    cur += c;
  }
  push('seq');
  return out;
}

// ---- 2. Parsing ----
const FUNC = /^(?:function\s+([A-Za-z_][\w-]*)\s*(?:\(\s*\))?|([A-Za-z_][\w-]*)\s*\(\s*\))\s*(\{)?\s*(.*)$/s;
const synErr = () => Object.assign(new Error('syntax'), { syntax: true });

// Breaks keywords off the front of a statement so that `then echo hi` becomes two items.
function flatten(units) {
  const out = [];
  for (const u of units) {
    let t = u.t, op = u.op;
    for (;;) {
      const w = /^(\S+)\s*(.*)$/s.exec(t);
      const fn = FUNC.exec(t);
      if (fn && !KW.has(w[1]) && !/^(echo|printf)\b/.test(t) && (fn[1] || /^[A-Za-z_][\w-]*\s*\(\s*\)/.test(t))) {
        out.push({ kw: 'func', name: fn[1] ?? fn[2], op });
        if (fn[3]) out.push({ kw: '{', op: 'seq' });
        t = fn[4]; op = 'seq'; if (!t) break; continue;
      }
      if (w && (w[1] === 'then' || w[1] === 'do' || w[1] === 'else' || w[1] === 'if' || w[1] === 'elif' || w[1] === 'while' || w[1] === 'until')) {
        out.push({ kw: w[1], op }); t = w[2]; op = 'seq'; if (!t) break; continue;
      }
      if (w && (w[1] === 'fi' || w[1] === 'done' || w[1] === '}' || w[1] === '{')) { out.push({ kw: w[1], op }); t = w[2]; op = 'seq'; if (!t) break; continue; }
      if (w && w[1] === 'for') { out.push({ kw: 'for', text: t, op }); break; }
      out.push({ text: t, op }); break;
    }
  }
  return out;
}

export function parse(text) {
  const toks = flatten(splitUnits(text)); let i = 0;
  const peekKw = () => toks[i]?.kw;
  function list(stops) {
    const nodes = [];
    while (i < toks.length) {
      const t = toks[i];
      if (t.kw && stops.includes(t.kw)) return nodes;
      if (!t.kw) { nodes.push({ k: 'cmd', text: t.text, op: t.op }); i++; continue; }
      if (t.kw === 'if') {
        i++; const node = { k: 'if', branches: [], els: null, op: t.op };
        for (;;) {
          const cond = list(['then']); if (peekKw() !== 'then') throw synErr(); i++;
          const body = list(['elif', 'else', 'fi']); node.branches.push({ cond, body });
          if (peekKw() === 'elif') { i++; continue; }
          if (peekKw() === 'else') { i++; node.els = list(['fi']); }
          if (peekKw() !== 'fi') throw synErr(); i++; break;
        }
        nodes.push(node); continue;
      }
      if (t.kw === 'for') {
        const h = /^for\s+([A-Za-z_]\w*)(?:\s+in\s+(.*))?$/s.exec(t.text); if (!h) throw synErr();
        i++; if (peekKw() !== 'do') throw synErr(); i++;
        const body = list(['done']); if (peekKw() !== 'done') throw synErr(); i++;
        nodes.push({ k: 'for', v: h[1], words: h[2] ?? '"$@"', body, op: t.op }); continue;
      }
      if (t.kw === 'while' || t.kw === 'until') {
        i++; const cond = list(['do']); if (peekKw() !== 'do') throw synErr(); i++;
        const body = list(['done']); if (peekKw() !== 'done') throw synErr(); i++;
        nodes.push({ k: 'while', until: t.kw === 'until', cond, body, op: t.op }); continue;
      }
      if (t.kw === 'func') {
        i++; if (peekKw() !== '{') throw synErr(); i++;
        const body = list(['}']); if (peekKw() !== '}') throw synErr(); i++;
        nodes.push({ k: 'func', name: t.name, body, op: t.op }); continue;
      }
      throw synErr(); // a stray then / fi / done / }
    }
    if (stops.length) throw synErr();
    return nodes;
  }
  return list([]);
}

// ---- 3. Running ----
const unq = s => s.replace(/"([^"]*)"|'([^']*)'/g, (_, a, b) => a ?? b);
const arith = (expr, ctx) => {
  const e = expr.replace(/\$?\b[A-Za-z_]\w*\b/g, id => { const v = ctx.vars[id.replace('$', '')]; return /^-?\d+$/.test(v ?? '') ? v : '0'; });
  if (!/^[\d\s+\-*/%()<>=!&|]+$/.test(e)) return 0;
  try { return Math.trunc(Function(`"use strict";return (${e})`)()) || 0; } catch { return 0; }
};

export function createInterp(env) {
  const newCtx = () => ({ vars: {}, exp: new Set(), funcs: {}, args: [], name: 'bash', st: 0, frames: [], steps: 0, buf: [], depth: 0 });
  const global = newCtx();

  // Replaces $VAR, ${VAR}, $1, $?, $#, $@, $(cmd) and $((expr)) in a statement. Single quotes stay untouched.
  function expand(text, ctx) {
    let out = '', q = '';
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (c === '\\' && q !== "'" && i + 1 < text.length) { out += text[i] === '\\' && text[i + 1] === '$' ? '\u0001' : c + text[i + 1]; i++; continue; }
      if (q === "'") { out += c; if (c === "'") q = ''; continue; }
      if (c === "'" && q === '') { q = "'"; out += c; continue; }
      if (c === '"') { q = q === '"' ? '' : '"'; out += c; continue; }
      if (c !== '$') { out += c; continue; }
      const rest = text.slice(i + 1);
      if (rest.startsWith('((')) {
        let d = 0, j = i + 1;
        for (; j < text.length; j++) { if (text[j] === '(') d++; else if (text[j] === ')' && --d === 0) break; }
        out += arith(expand(text.slice(i + 3, j - 1), ctx), ctx); i = j; continue;
      }
      if (rest[0] === '(') {
        let d = 0, j = i + 1;
        for (; j < text.length; j++) { if (text[j] === '(') d++; else if (text[j] === ')' && --d === 0) break; }
        out += capture(text.slice(i + 2, j), ctx); i = j; continue;
      }
      if (rest[0] === '{') {
        const j = text.indexOf('}', i);
        if (j < 0) { out += text.slice(i); break; } // unclosed ${ : keep the text as typed (looping back to i = -1 froze the tab)
        const inner = text.slice(i + 2, j), mt = /^([A-Za-z_]\w*)(?::?-(.*))?$/.exec(inner), cut = /^([A-Za-z_]\w*)(%%?|##?)(.+)$/.exec(inner);
        if (inner[0] === '#') out += (ctx.vars[inner.slice(1)] ?? '').length;
        else if (mt) out += ctx.vars[mt[1]] || mt[2] || '';
        else if (cut) out += trim(ctx.vars[cut[1]] ?? '', cut[2], cut[3]);
        i = j; continue;
      }
      const sp = /^([A-Za-z_]\w*|\d|[#?@*$])/.exec(rest);
      if (!sp) { out += '$'; continue; }
      const k = sp[1]; i += k.length;
      if (/\d/.test(k)) out += k === '0' ? ctx.name : ctx.args[+k - 1] ?? '';
      else if (k === '#') out += ctx.args.length;
      else if (k === '?') out += ctx.st;
      else if (k === '$') out += '4242';
      else if (k === '@') out += q === '"' ? ctx.args.join('" "') : ctx.args.join(' ');
      else if (k === '*') out += ctx.args.join(' ');
      else out += ctx.vars[k] ?? '';
    }
    return out.replace(/\u0001/g, '$');
  }

  // ${f%.txt} takes something away at the end, ${f#*/} at the beginning; doubled, as much as possible
  function trim(v, op, pat) {
    const re = new RegExp('^' + pat.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$'), n = [...Array(v.length + 1).keys()], end = op[0] === '%', long = op.length === 2, order = long ? n.reverse() : n;
    for (const k of order) { const part = end ? v.slice(v.length - k) : v.slice(0, k); if (re.test(part)) return end ? v.slice(0, v.length - k) : v.slice(k); }
    return v;
  }

  // Runs text with a fresh output buffer and returns what it printed (for $(...)).
  function capture(text, ctx) {
    const saved = ctx.buf; ctx.buf = [];
    try { execNodes(parse(text), ctx); return ctx.buf.join('\n').replace(/\n+$/, ''); } finally { ctx.buf = saved; }
  }

  function assign(ctx, name, value, local) {
    if (local) { const f = ctx.frames.at(-1); if (f && !(name in f)) f[name] = ctx.vars[name]; }
    ctx.vars[name] = value;
  }

  function runCmd(node, ctx) {
    if (++ctx.steps > LIMIT) throw { limit: true };
    const text = expand(node.text, ctx);
    const as = /^(export\s+|local\s+)?([A-Za-z_]\w*)=(.*)$/s.exec(text);
    if (as) {
      assign(ctx, as[2], unq(as[3]), as[1]?.startsWith('local'));
      if (as[1]?.startsWith('export')) ctx.exp.add(as[2]);
      return;
    }
    const words = env.tok(text), w0 = words[0]?.v;
    if (!w0) return;
    const num = (i, d) => (/^-?\d+$/.test(words[i]?.v ?? '') ? +words[i].v : d);
    if (w0 === 'exit') throw { exit: num(1, ctx.st) };
    if (w0 === 'return') throw { ret: num(1, ctx.st) };
    if (w0 === 'break') throw { brk: true };
    if (w0 === 'continue') throw { cont: true };
    if (w0 === ':' || w0 === 'true') { ctx.st = 0; return; }
    if (w0 === 'false') { ctx.st = 1; return; }
    if (w0 === 'shift') { ctx.args = ctx.args.slice(num(1, 1)); ctx.st = 0; return; }
    if (w0 === 'export' || w0 === 'local') { words.slice(1).forEach(x => (w0 === 'export' ? ctx.exp.add(x.v) : assign(ctx, x.v, '', true))); ctx.st = 0; return; }
    if (ctx.funcs[w0]) { callFunc(w0, words.slice(1).map(x => x.v), ctx); return; }
    const r = env.simple(text, ctx);
    if (r.out !== '' || (w0 === 'echo' && !words.some(x => !x.q && (x.v === '>' || x.v === '>>')))) ctx.buf.push(r.out);
    ctx.st = r.st;
  }

  function callFunc(name, args, ctx) {
    if (ctx.depth > 40) throw { limit: true };
    const frame = {}, saved = ctx.args;
    ctx.frames.push(frame); ctx.args = args; ctx.depth++;
    try { execNodes(ctx.funcs[name], ctx); }
    catch (e) { if (e && e.ret !== undefined) ctx.st = e.ret; else throw e; }
    finally {
      ctx.args = saved; ctx.depth--; ctx.frames.pop();
      for (const [k, v] of Object.entries(frame)) { if (v === undefined) delete ctx.vars[k]; else ctx.vars[k] = v; }
    }
  }

  function execNodes(nodes, ctx) {
    for (const n of nodes) {
      if ((n.op === '&&' && ctx.st !== 0) || (n.op === '||' && ctx.st === 0)) continue;
      if (n.k === 'cmd') runCmd(n, ctx);
      else if (n.k === 'func') ctx.funcs[n.name] = n.body;
      else if (n.k === 'if') {
        let done = false;
        for (const b of n.branches) { execNodes(b.cond, ctx); if (ctx.st === 0) { execNodes(b.body, ctx); done = true; break; } }
        if (!done) { if (n.els) execNodes(n.els, ctx); else ctx.st = 0; }
      } else if (n.k === 'for') {
        const words = n.words === '"$@"' && !ctx.args.length ? [] : env.tok(expand(n.words, ctx)).flatMap(env.glob);
        for (const w of words) {
          ctx.vars[n.v] = w;
          try { execNodes(n.body, ctx); } catch (e) { if (e?.brk) break; if (e?.cont) continue; throw e; }
        }
      } else if (n.k === 'while') {
        for (;;) {
          if (++ctx.steps > LIMIT) throw { limit: true };
          execNodes(n.cond, ctx);
          if ((ctx.st === 0) === n.until) break;
          try { execNodes(n.body, ctx); } catch (e) { if (e?.brk) break; if (e?.cont) continue; throw e; }
        }
      }
    }
  }

  // Runs a block of text (a typed line or a script file) and returns { out, st }.
  function runText(text, ctx) {
    ctx.buf = []; ctx.steps = 0;
    try { execNodes(parse(text), ctx); }
    catch (e) {
      if (e?.exit !== undefined) ctx.st = e.exit;
      else if (e?.ret !== undefined) ctx.st = e.ret;
      else if (e?.brk || e?.cont) { /* stray break */ }
      else if (e?.limit) { ctx.buf.push(m('loopLimit')); ctx.st = 1; }
      else if (e?.syntax) { ctx.buf.push(`${ctx.name}: ${m('syntax')}`); ctx.st = 2; }
      else throw e;
    }
    return { out: ctx.buf.join('\n'), st: ctx.st };
  }

  return {
    global,
    reset() { Object.assign(global, newCtx()); },
    runLine: line => { Object.assign(global.vars, env.base()); return runText(line, global); },
    // A script file: own variables, only exported ones are inherited.
    runFile(text, args, name) {
      const ctx = newCtx(); ctx.name = name; ctx.args = args; Object.assign(ctx.vars, env.base());
      for (const k of global.exp) ctx.vars[k] = global.vars[k] ?? '';
      return runText(text, ctx);
    },
  };
}
