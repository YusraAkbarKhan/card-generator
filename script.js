const canvas = document.getElementById("cardCanvas");
const ctx = canvas.getContext("2d");

let uploadedImage = null;

// Load user image
document.getElementById("imageInput").addEventListener("change", function(e) {
  const file = e.target.files[0];
  const reader = new FileReader();

  reader.onload = function(event) {
    uploadedImage = new Image();
    uploadedImage.src = event.target.result;
  };

  reader.readAsDataURL(file);
});

function generateCard() {
  const caption = document.getElementById("captionInput").value;

  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // 🎨 Template background
  ctx.fillStyle = "#f5f5f5";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 🖼 Draw image
  if (uploadedImage) {
    ctx.drawImage(uploadedImage, 50, 50, 500, 400);
  }

  // 📝 Caption text
  ctx.fillStyle = "#333";
  ctx.font = "30px Arial";
  ctx.textAlign = "center";

  wrapText(ctx, caption, canvas.width / 2, 520, 500, 35);
}

// Multi-line text helper
function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    const metrics = ctx.measureText(testLine);
    
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line, x, y);
      line = words[n] + " ";
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, y);
}

// Download image
function downloadCard() {
  const link = document.createElement("a");
  link.download = "card.png";
  link.href = canvas.toDataURL();
  link.click();
}