// --- Cat Dictionary (A–Z, 0–9) ---
const humanToCat = {
  A: "meow", B: "meoow", C: "meoww", D: "meooww", E: "meow meow",
  F: "meow meoow", G: "meow meoww", H: "meow meooww", I: "meoow meow",
  J: "meoow meoow", K: "meoow meoww", L: "meoow meooww", M: "meoww meow",
  N: "meoww meoow", O: "meoww meoww", P: "meoww meooww", Q: "meooww meow",
  R: "meooww meoow", S: "meooww meoww", T: "meooww meooww",
  U: "meow meow meow", V: "meow meow meoow", W: "meow meow meoww",
  X: "meow meow meooww", Y: "meoow meow meow", Z: "meoow meoow meow",
  0: "purr", 1: "purrp", 2: "purrpp", 3: "purrppp", 4: "purrpppp",
  5: "purrppppp", 6: "purrpppppp", 7: "purrppppppp", 8: "purrpppppppp",
  9: "purrppppppppp"
};

// Reverse dictionary (to lowercase)
const catToHuman = Object.fromEntries(
  Object.entries(humanToCat).map(([k, v]) => [v.toLowerCase(), k.toLowerCase()])
);

// Pre-sort keys for greedy decoding
const catKeys = Object.keys(catToHuman).sort((a, b) => b.length - a.length);

// Encode: Human → Cat (accepts lower/upper input)
function encodeText() {
  const input = document.getElementById("inputText").value;
  if (!input) return setOut("🔽 No input to translate.");

  let out = "";
  for (const ch of input) {
    const up = ch.toUpperCase();
    if (/[A-Z0-9]/.test(up)) {
      out += humanToCat[up];
    } else if (ch === " ") {
      out += "  "; // double space = human word boundary
    } else {
      out += ch;   // punctuation/newlines preserved
    }
  }
  setOut(out || "🔽 No input to translate.");
}

// Decode: Cat → Human (lowercase)
function decodeText() {
  const raw = document.getElementById("inputText").value;
  const text = raw.toLowerCase();
  if (!text.trim()) return setOut("🔽 No input to translate.");

  let decoded = "";
  let i = 0;

  while (i < text.length) {
    let matched = false;

    // Greedy match (multi-word tokens included)
    for (const key of catKeys) {
      if (text.startsWith(key, i)) {
        decoded += catToHuman[key]; // already lowercase
        i += key.length;
        matched = true;
        break;
      }
    }
    if (matched) continue;

    // Double-space = original human space
    if (text[i] === " " && text[i + 1] === " ") {
      decoded += " ";
      i += 2;
      continue;
    }

    // Keep unknown char (single spaces, punctuation, line breaks)
    decoded += raw[i];
    i++;
  }

  setOut(decoded || "🔽 Couldn’t decode input.");
}

// Copy output
function copyTranslation() {
  const txt = document.getElementById("outputText").innerText;
  if (!txt || txt.startsWith("🔽")) return;
  navigator.clipboard.writeText(txt).then(notifyCopied).catch(fallbackCopy);
}

// Click-to-copy on the output box
function copyOnClick() {
  copyTranslation();
}

// Delete All (clears input + output)
function deleteAll() {
  document.getElementById("inputText").value = "";
  setOut("🔽 Translation will appear here. Click to copy.");
}

/* --- tiny helpers --- */
function setOut(s) {
  document.getElementById("outputText").innerText = s;
}
function notifyCopied() { alert("✅ Translation copied!"); }
function fallbackCopy() {
  const el = document.createElement("textarea");
  el.value = document.getElementById("outputText").innerText;
  document.body.appendChild(el);
  el.select();
  document.execCommand("copy");
  document.body.removeChild(el);
  notifyCopied();
}
