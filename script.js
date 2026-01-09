const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const numbers   = "0123456789";
const symbols   = "!@#$%^&*()_+[]{}|;:,.<>?";
const allChars = uppercase + lowercase + numbers + symbols;

const btn = document.getElementById("gpass");
const P1 = document.getElementById("p1");
const P2 = document.getElementById("p2");

function generatePassword(length, element) {
  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * allChars.length);
    password += allChars[randomIndex];
  }
  element.textContent = password;
}

/* Copy helper (uses Clipboard API when available, falls back) */
function copyToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    const t = document.createElement("textarea");
    t.value = text;
    t.style.position = "fixed";
    t.style.left = "-9999px";
    document.body.appendChild(t);
    t.select();
    try {
      document.execCommand("copy");
      document.body.removeChild(t);
      resolve();
    } catch (err) {
      document.body.removeChild(t);
      reject(err);
    }
  });
}

/* Add visual feedback and accessibility for a password element */
function enableCopy(element) {
  element.style.cursor = "pointer";
  element.setAttribute("tabindex", "0");
  element.setAttribute("role", "button");

  function doCopy() {
    const text = element.textContent.trim();
    if (!text) return;
    copyToClipboard(text)
      .then(() => {
        element.classList.add("copied");
        setTimeout(() => element.classList.remove("copied"), 1000);
      })
      .catch(() => {
        // optional fallback handling
      });
  }

  element.addEventListener("click", doCopy);
  element.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      doCopy();
    }
  });
}

/* wire up */
enableCopy(P1);
enableCopy(P2);

btn.addEventListener("click", function () {
  generatePassword(12, P1);
  generatePassword(12, P2);
});