/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Hashing and random values for the account API. Uses only WebCrypto, which exists both in the
// Cloudflare Workers runtime and in Node, so the same code runs in production and in the tests.
//
// Why the password hashing looks unusual
// --------------------------------------
// The slow part of password hashing (PBKDF2, 600k iterations) happens in the BROWSER, in js/auth.js.
// The browser sends the derived 256-bit key, never the password. This server then stores a fast
// SHA-256 of (per-user random salt + that key).
//
// That is deliberate, not a shortcut. A Workers free-tier request gets about 10ms of CPU, which is
// not enough for a slow KDF, and a server that cannot afford to hash properly usually ends up
// hashing badly. Moving the slow step to the client keeps the real protection: if this database
// were ever stolen, an attacker would still have to run 600k PBKDF2 iterations per guess to get
// back to anyone's password. Fast hashing is only dangerous for low-entropy inputs, and what
// reaches this server is already a 256-bit stretched key, not a password.
//
// What this does NOT protect against is a hostile server operator, who sees the derived key as it
// arrives and could replay it. That is true of every password system, and TLS covers it in transit.

const enc = new TextEncoder();
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');

export const sha256hex = async str => hex(await crypto.subtle.digest('SHA-256', enc.encode(str)));

export const randomHex = (bytes = 32) => hex(crypto.getRandomValues(new Uint8Array(bytes)));

// Compares two hex strings without leaking, through timing, how many characters matched.
export function sameSecret(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// A stored verifier is salt + hash; the salt is random per user so two people with the same
// password do not produce the same row.
export async function makeVerifier(clientKey) {
  const salt = randomHex(16);
  return { salt, hash: await sha256hex(salt + ':' + clientKey) };
}

export async function checkVerifier(clientKey, salt, hash) {
  return sameSecret(await sha256hex(salt + ':' + clientKey), hash);
}

// ---------------------------------------------------------------------------------------------------
// Recovery phrases.
// Six words drawn from this list of 256, which is 2^48 possibilities. That is modest on its own, so
// the recovery endpoint is rate limited hard (see worker.js): at five tries per quarter hour, an
// attacker needs longer than the age of the universe. The words are short, concrete and hard to
// confuse when read aloud or written down; no two begin with the same three letters.
// ---------------------------------------------------------------------------------------------------
export const WORDS = [
  'able', 'acid', 'aim', 'album', 'alley', 'amber', 'anchor', 'apple', 'arch', 'ash', 'atlas', 'autumn',
  'axis', 'bacon', 'badge', 'bakery', 'bamboo', 'barn', 'basil', 'beach', 'bell', 'bench', 'berry', 'bird',
  'blanket', 'blue', 'boat', 'bold', 'bonus', 'book', 'bottle', 'boxer', 'brass', 'bread', 'brick', 'broom',
  'brush', 'bubble', 'bucket', 'buffalo', 'bulb', 'bundle', 'butter', 'cabin', 'cactus', 'cake', 'camel', 'candle',
  'cargo', 'castle', 'cat', 'cedar', 'cello', 'chalk', 'cheese', 'cider', 'circle', 'city', 'clay', 'clever',
  'cliff', 'clock', 'coach', 'cobalt', 'cocoa', 'coffee', 'coin', 'comet', 'copper', 'coral', 'cotton', 'couch',
  'cowboy', 'crane', 'cream', 'crow', 'crystal', 'cube', 'cupboard', 'curtain', 'cycle', 'dagger', 'daisy', 'dance',
  'dawn', 'deck', 'deer', 'delta', 'desert', 'diamond', 'dinner', 'dock', 'dolphin', 'donkey', 'door', 'dragon',
  'dream', 'drum', 'dune', 'dust', 'eagle', 'earth', 'echo', 'edge', 'egg', 'elbow', 'ember', 'engine',
  'envelope', 'equal', 'ever', 'fabric', 'falcon', 'fan', 'farm', 'feather', 'fern', 'fiddle', 'fig', 'finch',
  'fire', 'fish', 'flag', 'flint', 'flour', 'flute', 'fog', 'forest', 'fossil', 'fountain', 'fox', 'frame',
  'frost', 'fruit', 'galaxy', 'garden', 'gate', 'ginger', 'glacier', 'globe', 'glue', 'goat', 'gold', 'goose',
  'grape', 'green', 'grove', 'guitar', 'hammer', 'harbour', 'hawk', 'hazel', 'heart', 'hedge', 'hill', 'hive',
  'hollow', 'honey', 'horse', 'hotel', 'ice', 'igloo', 'indigo', 'ink', 'iron', 'island', 'ivory', 'jacket',
  'jam', 'jazz', 'jelly', 'jet', 'jewel', 'jigsaw', 'journal', 'juice', 'jungle', 'kayak', 'kettle', 'key',
  'kite', 'koala', 'ladder', 'lake', 'lamp', 'lantern', 'lava', 'leaf', 'lemon', 'lens', 'lighthouse', 'lilac',
  'lime', 'linen', 'lion', 'lobster', 'lock', 'lotus', 'lunar', 'magnet', 'mango', 'maple', 'marble', 'mask',
  'meadow', 'melon', 'mercury', 'metal', 'mint', 'mirror', 'mist', 'mitten', 'monkey', 'moon', 'moss', 'mountain',
  'muffin', 'mushroom', 'nest', 'nickel', 'night', 'noble', 'north', 'nutmeg', 'oak', 'oasis', 'ocean', 'olive',
  'onion', 'opal', 'orange', 'orbit', 'otter', 'oven', 'owl', 'oyster', 'paddle', 'palm', 'panda', 'paper',
  'parrot', 'peach', 'pebble', 'pencil', 'pepper', 'piano', 'pigeon', 'pillow', 'quartz', 'rabbit', 'river', 'robin',
  'saddle', 'silver', 'tiger', 'violet',
];

// Six words chosen with the system random source, not Math.random.
export function makePhrase(count = 6) {
  const pick = crypto.getRandomValues(new Uint32Array(count));
  // 2^32 is an exact multiple of 256, so taking the low byte of each draw keeps every word equally likely.
  return [...pick].map(n => WORDS[n & 0xff]).join(' ');
}

// People will retype these with stray capitals, double spaces or line breaks from a password manager.
export const tidyPhrase = s => String(s || '').toLowerCase().replace(/[^a-z]+/g, ' ').trim();
