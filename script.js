const compressBtn = document.getElementById('compressBtn');
const decompressBtn = document.getElementById('decompressBtn');
const imageBtn = document.getElementById('imageBtn');
const textBtn = document.getElementById('textBtn');
const qualityControl = document.getElementById('qualityControl');
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const actionButtons = document.getElementById('actionButtons');
const submitBtn = document.getElementById('submitBtn');
const downloadBtn = document.getElementById('downloadBtn');

let currentMode = "compress";
let currentType = "image";

// Mode selection
compressBtn.addEventListener('click', () => {
    compressBtn.classList.add('active');
    decompressBtn.classList.remove('active');
    currentMode = "compress";
    updateQualityControl();
});

decompressBtn.addEventListener('click', () => {
    decompressBtn.classList.add('active');
    compressBtn.classList.remove('active');
    currentMode = "decompress";
    updateQualityControl();
});

// Type selection
imageBtn.addEventListener('click', () => {
    imageBtn.classList.add('active');
    textBtn.classList.remove('active');
    currentType = "image";
    updateQualityControl();
});

textBtn.addEventListener('click', () => {
    textBtn.classList.add('active');
    imageBtn.classList.remove('active');
    currentType = "text";
    updateQualityControl();
});

function updateQualityControl() {
    // Show quality slider only for image + compress mode
    if (currentType === "image" && currentMode === "compress") {
        qualityControl.style.display = 'block';
    } else {
        qualityControl.style.display = 'none';
    }
}

// Drop zone behavior
dropZone.addEventListener('click', () => fileInput.click());

dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.style.backgroundColor = '#b2dfdb';
});

dropZone.addEventListener('dragleave', () => {
    dropZone.style.backgroundColor = '';
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.style.backgroundColor = '';
    const file = e.dataTransfer.files[0];
    if (file) {
        alert(`File "${file.name}" uploaded!`);
        actionButtons.style.display = 'flex';
    }
});

fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        alert(`File "${file.name}" selected!`);
        actionButtons.style.display = 'flex';
    }
});

// Button actions (simulate)
submitBtn.addEventListener('click', () => {
    alert(`Processing ${currentMode} for ${currentType} file...`);
    setTimeout(() => {
        alert('Process completed! You can download your file.');
        downloadBtn.style.display = 'block';
    }, 1000);
});
 