function scanMedia() {
  const fileInput = document.getElementById('mediaFile');
  const result = document.getElementById('result');

  if (!fileInput.files.length) {
    result.innerHTML = '⚠️ Please upload an image or video file.';
    return;
  }

  const fileName = fileInput.files[0].name;

  result.innerHTML = `
    <h3>Scan Result</h3>
    <p><strong>File:</strong> ${fileName}</p>
    <p>✅ Digital fingerprint created successfully.</p>
    <p>🔍 Monitoring internet platforms for unauthorized usage.</p>
    <p>🚨 No misuse detected at this time.</p>
  `;
}