"use strict";

const byId = id => document.getElementById(id);
const fanpage = byId("fanpage");
const draw = byId("draw");
const hint = byId("hint");
const welcome = byId("welcome");
const main = document.querySelector("main");
const params = new URLSearchParams(location.search);
const qrMode = params.get("tao-qr") === "1";
const welcomePreview = params.get("chao") === "1";
const sessionKey = "gieo-que:" + eventConfig.facebook + location.pathname;
const resultKey = "loi-chuc:" + eventConfig.eventId;

byId("year").textContent = new Date().getFullYear();
byId("company").textContent = eventConfig.company;
document.title += " | " + eventConfig.company;
fanpage.href = eventConfig.facebook;

// Lưu cả nội dung để quẻ đã nhận vẫn giữ nguyên khi danh sách được chỉnh sửa.
let result;

function loadResult() {
  for (const storage of ["localStorage", "sessionStorage"]) {
    try {
      const saved = JSON.parse(window[storage].getItem(resultKey));
      if (saved && ["number", "title", "message", "code"].every(key => typeof saved[key] === "string")) {
        return saved;
      }
    } catch {
      // Bỏ qua dữ liệu lỗi hoặc bộ nhớ bị trình duyệt chặn.
    }
  }
}

function drawOnce() {
  const index = Math.floor(Math.random() * wishes.length);
  const number = String(index + 1).padStart(2, "0");
  const [title, message] = wishes[index];
  const code = eventConfig.giftCode.replace("{so}", number);
  const first = { number, title, message, code };
  for (const storage of ["localStorage", "sessionStorage"]) {
    try {
      window[storage].setItem(resultKey, JSON.stringify(first));
      break;
    } catch {
      // Nếu cả hai bộ nhớ đều bị chặn, giữ quẻ trong trang đang mở.
    }
  }
  return first;
}

// Ghi nhận việc rời trang và quay lại, không xác minh lượt theo dõi.
let step = history.state?.[sessionKey];
let redirectTimer;
let fallbackTimer;

try {
  if (sessionStorage.getItem(sessionKey) === "ready") step = "ready";
} catch {
  // Một số trình duyệt trong ứng dụng chặn sessionStorage.
}

function remember(value) {
  step = value;
  try {
    history.replaceState({ ...history.state, [sessionKey]: value }, "");
  } catch {
    // Trình duyệt có thể đã đưa trang vào bộ nhớ đệm khi pagehide chạy.
  }
  try {
    if (value === "ready") sessionStorage.setItem(sessionKey, value);
  } catch {
    // Vẫn dùng được trạng thái của trang trong bộ nhớ.
  }
}

function manualOpen(value = "manual") {
  clearTimeout(redirectTimer);
  clearTimeout(fallbackTimer);
  remember(value);
  hint.textContent = "Nếu Facebook chưa mở, hãy nhấn nút phía trên.";
}

function opening() {
  clearTimeout(redirectTimer);
  clearTimeout(fallbackTimer);
  remember("opening");
  hint.textContent = "Đang mở Facebook…";
  // Khi trình duyệt chặn chuyển trang, giữ nút mở thủ công.
  fallbackTimer = setTimeout(() => manualOpen("delayed"), 5000);
}

fanpage.addEventListener("click", opening);

function leavePage(event) {
  clearTimeout(redirectTimer);
  // Mạng chậm có thể hoàn tất chuyển trang sau khi đã hiện gợi ý mở thủ công.
  if (step !== "opening" && !(step === "delayed" && event.type === "pagehide")) return;
  clearTimeout(fallbackTimer);
  remember("away");
}

let welcomeTimer;
let stopFireworks;

function finishWelcome() {
  clearTimeout(welcomeTimer);
  stopFireworks?.();
  welcome.hidden = true;
  main.hidden = false;
  showPage();
}

byId("skip").addEventListener("click", () => {
  finishWelcome();
  (draw.hidden ? fanpage : draw).focus({ preventScroll: true });
});

function showPage() {
  if (document.hidden || !welcome.hidden) return;
  result ??= loadResult();
  // Màn chào chỉ chạy trước khi mở Fanpage, không chen vào lúc quay lại.
  if (main.hidden && !qrMode && step !== "away" && (welcomePreview || (!step && !result))) {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reducedMotion ? 1500 : 3600;
    welcome.style.setProperty("--duration", duration + "ms");
    welcome.hidden = false;
    welcomeTimer = setTimeout(finishWelcome, duration);
    if (!reducedMotion) stopFireworks = playFireworks(byId("fireworks"), duration);
    return;
  }
  main.hidden = false;
  if (result) {
    clearTimeout(redirectTimer);
    clearTimeout(fallbackTimer);
    step = "ready";
  }
  if (step === "away") remember("ready");
  if (step === "ready") {
    fanpage.hidden = true;
    hint.textContent = "";
    draw.querySelector("span").textContent = result ? "Xem lại lời chúc" : "Xem lời chúc";
    byId("intro").textContent = result
      ? "Bạn đã nhận quẻ số " + result.number + ". Mời bạn xem lại lời chúc và mã quà tặng nhé!"
      : "Mời bạn gieo một quẻ để nhận lời chúc đầu năm và mã quà tặng từ " + eventConfig.company + "!";
    draw.hidden = false;
    draw.disabled = false;
    return;
  }
  if (step || qrMode || welcomePreview || location.protocol === "file:") return;
  hint.textContent = "Trang sẽ tự mở Facebook trong giây lát…";
  clearTimeout(redirectTimer);
  // Chờ trang tải xong để thao tác Quay lại có thể khôi phục trang gieo quẻ.
  redirectTimer = setTimeout(() => {
    opening();
    try {
      location.assign(fanpage.href);
    } catch {
      manualOpen();
    }
  }, 1500);
}

window.addEventListener("pagehide", leavePage);
window.addEventListener("pageshow", showPage);
document.addEventListener("visibilitychange", event => {
  if (document.hidden) leavePage(event);
  else showPage();
});

draw.addEventListener("click", () => {
  if (draw.disabled) return;
  result ??= loadResult() ?? drawOnce();
  showPage();
  byId("number").textContent = "Quẻ số " + result.number;
  byId("wish-title").textContent = result.title;
  byId("wish").textContent = result.message;
  byId("code").textContent = result.code;
  byId("copy-status").textContent = "";
  byId("result").showModal();
});

byId("copy").addEventListener("click", async () => {
  const code = byId("code");
  try {
    await navigator.clipboard.writeText(code.textContent);
    byId("copy-status").textContent = "Đã sao chép mã!";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    byId("copy-status").textContent = document.execCommand("copy")
      ? "Đã sao chép mã!" : "Nhấn giữ mã để sao chép.";
  }
});

function showQR(address) {
  byId("qr-preview").hidden = true;
  byId("qr-error").textContent = "";
  const urlForm = byId("url-form");
  urlForm.hidden = false;

  let url;
  try {
    url = new URL(address);
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) {
      throw new Error("Invalid URL");
    }
  } catch {
    byId("qr-info").textContent = "Nhập đường dẫn web để khách quét mã và mở trang này.";
    if (address) byId("qr-error").textContent = "Vui lòng nhập địa chỉ HTTP hoặc HTTPS hợp lệ.";
    return;
  }

  const host = url.hostname;
  if (/^(localhost|.*\.localhost|127\..*|0\.0\.0\.0|\[::1\])$/.test(host)) {
    byId("qr-info").textContent = "Điện thoại không mở được localhost. Hãy nhập địa chỉ web công khai hoặc địa chỉ IP của máy trong mạng Wi-Fi.";
    return;
  }
  const local = /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host) || host.endsWith(".local");
  byId("qr-info").textContent = local
    ? "Mã thử dùng trong cùng mạng Wi-Fi. Hãy giữ máy chủ đang chạy khi quét."
    : "Quét mã bằng camera điện thoại để mở trang gieo quẻ.";

  try {
    const qr = qrcode(0, "M");
    qr.addData(url.href);
    qr.make();
    // Chừa viền trắng 4 ô xung quanh mã và vẽ theo bội số nguyên để in rõ.
    const count = qr.getModuleCount();
    const cell = Math.ceil(1024 / (count + 8));
    const canvas = byId("qr-image");
    canvas.width = canvas.height = cell * (count + 8);
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#18110e";
    for (let row = 0; row < count; row++) {
      for (let col = 0; col < count; col++) {
        if (qr.isDark(row, col)) ctx.fillRect((col + 4) * cell, (row + 4) * cell, cell, cell);
      }
    }
    byId("download").href = canvas.toDataURL("image/png");
    byId("destination").textContent = url.href;
    urlForm.hidden = true;
    byId("qr-preview").hidden = false;
  } catch {
    byId("qr-error").textContent = "Chưa tạo được mã QR. Hãy thử một đường dẫn ngắn hơn.";
  }
}

function openQRDialog() {
  const page = new URL(location.href);
  page.hash = "";
  page.search = "";
  showQR(eventConfig.publicUrl || (page.protocol === "file:" ? "" : page.href));
  byId("qr").showModal();
}

byId("url-form").addEventListener("submit", event => {
  event.preventDefault();
  showQR(byId("url").value.trim());
});

const navigation = performance.getEntriesByType("navigation")[0]?.type;
if (step === "opening" || step === "away" || step === "delayed") {
  // Khi không có bộ nhớ đệm, phân biệt thao tác Quay lại và tải lại trang.
  if (navigation === "back_forward") remember("away");
  else manualOpen();
}
if (qrMode && navigation !== "back_forward") openQRDialog();
