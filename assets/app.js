'use strict';

let currentQRColor = '#111827';
let timerSeconds = 300;
let initialTimerSeconds = 300;
let timerInterval = null;

const $ = (id) => document.getElementById(id);

window.addEventListener('DOMContentLoaded', () => {
  bindNavigation();
  bindQRControls();
  bindPicker();
  bindTimer();
  waitForQRCodeLibrary();
});

function bindNavigation() {
  document.querySelectorAll('.tab').forEach((button) => {
    button.addEventListener('click', () => showSection(button.dataset.section));
  });
}

function showSection(section) {
  ['qr', 'picker', 'timer'].forEach((name) => {
    $(`section-${name}`).classList.toggle('hidden', name !== section);
    $(`btn-${name}`).classList.toggle('is-active', name === section);
  });
}

function bindQRControls() {
  $('target-url').addEventListener('input', generateQR);
  $('label-input').addEventListener('input', (event) => updateLabel(event.target.value));
  $('copy-btn').addEventListener('click', copyToClipboard);
  $('download-btn').addEventListener('click', downloadQR);
  document.querySelectorAll('.color-swatch').forEach((button) => {
    button.addEventListener('click', () => changeColor(button.dataset.color));
  });
}

function waitForQRCodeLibrary(attempt = 0) {
  if (typeof window.QRCode !== 'undefined') {
    $('qr-library-warning').classList.add('hidden');
    generateQR();
    return;
  }
  if (attempt >= 30) {
    $('qr-library-warning').classList.remove('hidden');
    return;
  }
  setTimeout(() => waitForQRCodeLibrary(attempt + 1), 100);
}

function generateQR() {
  if (typeof window.QRCode === 'undefined') return;
  const url = $('target-url').value.trim();
  const qrContainer = $('qrcode');
  qrContainer.innerHTML = '';
  if (!url) return;
  new QRCode(qrContainer, {
    text: url,
    width: 240,
    height: 240,
    colorDark: currentQRColor,
    colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.H
  });
}

function changeColor(hexColor) {
  currentQRColor = hexColor;
  document.querySelectorAll('.color-swatch').forEach((button) => {
    button.classList.toggle('is-selected', button.dataset.color === hexColor);
  });
  $('qr-label').style.color = hexColor;
  generateQR();
}

function updateLabel(text) {
  $('qr-label').textContent = text.trim() ? text.toUpperCase() : '';
}

async function copyToClipboard() {
  const url = $('target-url').value.trim();
  if (!url) return;
  try {
    await navigator.clipboard.writeText(url);
  } catch {
    const input = $('target-url');
    input.select();
    document.execCommand('copy');
  }
  const toast = $('copy-toast');
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 2200);
}

function downloadQR() {
  const qrVisual = document.querySelector('#qrcode img, #qrcode canvas');
  if (!qrVisual) return;

  const labelText = $('qr-label').textContent.trim();
  const fileName = ($('file-name').value.trim() || 'codigo-qr-clase')
    .replace(/[^a-z0-9-_]/gi, '-')
    .replace(/-+/g, '-')
    .toLowerCase();

  const canvas = $('canvas-export');
  const ctx = canvas.getContext('2d');
  const qrSize = 420;
  const padding = 48;
  const extraBottom = labelText ? 82 : 20;
  canvas.width = qrSize + padding * 2;
  canvas.height = qrSize + padding * 2 + extraBottom;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const finishExport = (source) => {
    ctx.drawImage(source, padding, padding, qrSize, qrSize);
    if (labelText) {
      ctx.fillStyle = currentQRColor;
      ctx.font = '700 28px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(labelText, canvas.width / 2, qrSize + padding + 52);
    }
    const link = document.createElement('a');
    link.download = `${fileName}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  if (qrVisual.tagName === 'CANVAS') {
    finishExport(qrVisual);
  } else {
    const tempImg = new Image();
    tempImg.onload = () => finishExport(tempImg);
    tempImg.src = qrVisual.src;
  }
}

function bindPicker() {
  $('demo-btn').addEventListener('click', () => {
    $('participants').value = 'Grupo 1\nGrupo 2\nGrupo 3\nGrupo 4\nGrupo 5';
  });
  $('pick-btn').addEventListener('click', () => {
    const items = $('participants').value
      .split('\n')
      .map((item) => item.trim())
      .filter(Boolean);
    if (!items.length) return;
    const winner = items[Math.floor(Math.random() * items.length)];
    $('winner').textContent = winner;
    $('winner-box').classList.remove('hidden');
  });
}

function bindTimer() {
  document.querySelectorAll('.preset').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.preset').forEach((item) => item.classList.remove('is-selected'));
      button.classList.add('is-selected');
      setTimer(Number(button.dataset.minutes));
    });
  });
  $('start-btn').addEventListener('click', startTimer);
  $('pause-btn').addEventListener('click', pauseTimer);
  $('reset-btn').addEventListener('click', resetTimer);
}

function formatSeconds(total) {
  const minutes = Math.floor(total / 60).toString().padStart(2, '0');
  const seconds = (total % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
}

function setTimer(minutes) {
  pauseTimer();
  timerSeconds = minutes * 60;
  initialTimerSeconds = timerSeconds;
  $('timer-display').textContent = formatSeconds(timerSeconds);
  $('timer-status').textContent = `Configurado en ${minutes} minutos`;
}

function startTimer() {
  if (timerInterval || timerSeconds <= 0) return;
  $('timer-status').textContent = 'En ejecución';
  timerInterval = setInterval(() => {
    timerSeconds = Math.max(0, timerSeconds - 1);
    $('timer-display').textContent = formatSeconds(timerSeconds);
    if (timerSeconds === 0) {
      pauseTimer();
      $('timer-status').textContent = 'Tiempo finalizado';
    }
  }, 1000);
}

function pauseTimer() {
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = null;
  if (timerSeconds > 0 && timerSeconds < initialTimerSeconds) $('timer-status').textContent = 'Pausado';
}

function resetTimer() {
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = null;
  timerSeconds = initialTimerSeconds;
  $('timer-display').textContent = formatSeconds(timerSeconds);
  $('timer-status').textContent = 'Listo para iniciar';
}
