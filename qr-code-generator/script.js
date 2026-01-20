const textInput = document.getElementById("text");
const colorInput = document.getElementById("color");
const sizeInput = document.getElementById("size");
const qrContainer = document.getElementById("qrcode");

function generateQR() {
  const text = textInput.value.trim();
  qrContainer.innerHTML = "";

  if (!text) return;

  new QRCode(qrContainer, {
    text,
    width: sizeInput.value,
    height: sizeInput.value,
    colorDark: colorInput.value,
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H,
  });
}

function downloadQR() {
  const img = qrContainer.querySelector("img");
  if (!img) return;

  const link = document.createElement("a");
  link.href = img.src;
  link.download = "qr-code.png";
  link.click();
}

function toggleDark() {
  document.body.classList.toggle("dark");
}

/* Auto-generate on change */
[textInput, colorInput, sizeInput].forEach((el) =>
  el.addEventListener("input", generateQR),
);
