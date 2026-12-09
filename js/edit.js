const $ = (id) => document.getElementById(id);
  const say = (t, ok) => { $("msg").textContent = t; $("msg").className = "msg " + (ok ? "ok" : "err"); };
  let current = "";
  $("unlock").onclick = async () => {
    try {
      const obj = await Vault.unlock(window.PRIVATE_ENC, $("pass").value.trim());
      current = $("pass").value.trim();
      $("json").value = JSON.stringify(obj, null, 2);
      $("editor").hidden = false; say("Unlocked.", true);
    } catch (e) { say("Wrong passphrase."); }
  };
  $("pass").addEventListener("keydown", (e) => { if (e.key === "Enter") $("unlock").click(); });
  const parse = () => { try { return JSON.parse($("json").value); } catch (e) { say("JSON error: " + e.message); return null; } };
  $("check").onclick = () => { if (parse()) say("JSON looks good.", true); };
  $("save").onclick = async () => {
    const obj = parse(); if (!obj) return;
    if (!obj.dueDate || !/^\d{4}-\d{2}-\d{2}$/.test(obj.dueDate)) return say("dueDate must be YYYY-MM-DD.");
    const np = $("newPass").value.trim();
    if (np && (np.length < 12 || np.split(/[-\s]+/).filter(Boolean).length < 3))
      return say("New passphrase needs at least 3 words, e.g. three random words joined by dashes.");
    const pass = np || current;
    const blob = await Vault.lock(obj, pass);
    const url = URL.createObjectURL(new Blob([Vault.fileText(blob)], { type: "text/javascript" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "private.enc.js" });
    document.body.appendChild(a); a.click(); a.remove();
    say("Downloaded private.enc.js — upload it to the data/ folder on GitHub.", true);
  };
