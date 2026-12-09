// Encryption for the private data (AES-256-GCM, key from PBKDF2-SHA256).
// Works in browsers and Node 18+ (both expose globalThis.crypto.subtle).
(function (root) {
  const ITER = 600000;              // OWASP 2023+ guidance for PBKDF2-SHA256
  const enc = new TextEncoder(), dec = new TextDecoder();
  const b64 = (buf) => {
    const bytes = new Uint8Array(buf); let s = "";
    for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s);
  };
  const unb64 = (str) => Uint8Array.from(atob(str), (c) => c.charCodeAt(0));

  // Non-extractable key: it can be stored on the device and used, but never read back out.
  async function deriveKey(pass, salt, iter) {
    const base = await crypto.subtle.importKey("raw", enc.encode(pass.normalize("NFKC")), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt, iterations: iter, hash: "SHA-256" },
      base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }

  async function lock(obj, pass) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const k = await deriveKey(pass, salt, ITER);
    const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, k, enc.encode(JSON.stringify(obj)));
    return { v: 1, iter: ITER, salt: b64(salt), iv: b64(iv), ct: b64(ct) };
  }
  const keyFor = (blob, pass) => deriveKey(pass, unb64(blob.salt), blob.iter);
  async function unlockWithKey(blob, k) {
    const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(blob.iv) }, k, unb64(blob.ct));
    return JSON.parse(dec.decode(pt));
  }
  const unlock = async (blob, pass) => unlockWithKey(blob, await keyFor(blob, pass));

  function fileText(blob) {
    return "// Encrypted with the family passphrase. Edit via edit.html — don't hand-edit.\n" +
      "window.PRIVATE_ENC = " + JSON.stringify(blob) + ";\n";
  }

  // Sync payloads: AES-GCM with a random 256-bit key kept inside the private data.
  const rawKey = (b) => crypto.subtle.importKey("raw", unb64(b), "AES-GCM", false, ["encrypt", "decrypt"]);
  async function seal(obj, keyB64) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await rawKey(keyB64), enc.encode(JSON.stringify(obj)));
    return { v: 2, iv: b64(iv), ct: b64(ct) };
  }
  async function open(blob, keyB64) {
    const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(blob.iv) }, await rawKey(keyB64), unb64(blob.ct));
    return JSON.parse(dec.decode(pt));
  }

  // "Remember this device": keep the non-extractable key in IndexedDB, never the passphrase.
  const DBN = "margot-vault", ST = "keys";
  function idb() {
    return new Promise((res, rej) => {
      if (!root.indexedDB) return rej(new Error("no idb"));
      const r = indexedDB.open(DBN, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(ST);
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
  }
  async function idbDo(mode, fn) {
    const db = await idb();
    return new Promise((res, rej) => {
      const tx = db.transaction(ST, mode), req = fn(tx.objectStore(ST));
      tx.oncomplete = () => { db.close(); res(req && req.result); };
      tx.onerror = tx.onabort = () => { db.close(); rej(tx.error); };
    });
  }
  const device = {
    save: (k, blob) => idbDo("readwrite", (s) => s.put({ k, salt: blob.salt }, "main")),
    load: () => idbDo("readonly", (s) => s.get("main")).catch(() => null),
    forget: () => idbDo("readwrite", (s) => s.delete("main")).catch(() => {})
  };

  root.Vault = { lock, unlock, keyFor, unlockWithKey, fileText, seal, open, device, ITER };
})(typeof window !== "undefined" ? window : globalThis);
