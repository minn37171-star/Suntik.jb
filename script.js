let saldo = 0;

const NO_DANA = "083843066892";
const NO_GOPAY = "083843066892";
const QRIS_IMAGE = "qris.jpg";

const paketData = {
  tiktok: {
    Views: { harga: 10, max: 100000 },
    Like: { harga: 20, max: 50000 },
    Share: { harga: 15, max: 30000 },
    Comment: { harga: 50, max: 10000 },
    Followers: { harga: 100, max: 5000 }
  },
  youtube: {
    Views: { harga: 15, max: 100000 },
    Like: { harga: 25, max: 50000 },
    Share: { harga: 20, max: 30000 },
    Comment: { harga: 60, max: 10000 },
    Followers: { harga: 120, max: 3000 }
  },
  instagram: {
    Views: { harga: 12, max: 100000 },
    Like: { harga: 22, max: 50000 },
    Share: { harga: 18, max: 30000 },
    Followers: { harga: 110, max: 5000 }
  },
  discord: {
    "Member Online": { harga: 1, max: 2000 },
    "Member Offline": { harga: 150, max: 3000 }
  }
};

const layanan = document.getElementById("layanan");
const paket = document.getElementById("paket");
const saldoText = document.getElementById("saldo");
const riwayat = document.getElementById("riwayat");
const paymentInfo = document.getElementById("payment-info");

layanan.onchange = () => {
  paket.innerHTML = `<option value="">Pilih Paket</option>`;
  Object.entries(paketData[layanan.value]).forEach(([n, d]) => {
    paket.innerHTML += `<option value="${n}">
      ${n} | Rp${d.harga}/pcs | Max ${d.max}
    </option>`;
  });
};

paket.onchange = () => {
  const d = paketData[layanan.value][paket.value];
  document.getElementById("harga").innerText = `Harga: Rp${d.harga}/pcs`;
  document.getElementById("max").innerText = `Max: ${d.max}`;
};

async function buatOrder() {
  const jumlah = document.getElementById("jumlah").value;
  const link = document.getElementById("link").value;
  if (!jumlah || !link) return alert("Lengkapi data");

  riwayat.innerHTML += `<li>Order ${paket.value} - ⏳ <b>PENDING</b></li>`;

  const res = await apiRequest("add", {
    service: paket.value,
    link,
    quantity: jumlah
  });

  riwayat.innerHTML += res.error
    ? `<li>Order ${paket.value} - ❌ <b>GAGAL</b></li>`
    : `<li>Order ${paket.value} - ✅ <b>SUKSES</b></li>`;
}

function pilihBayar(m) {
  if (m === "DANA") paymentInfo.innerHTML = `💜 DANA:<br><b>${NO_DANA}</b>`;
  else if (m === "GOPAY") paymentInfo.innerHTML = `💚 GOPAY:<br><b>${NO_GOPAY}</b>`;
  else paymentInfo.innerHTML = `📱 Scan QRIS:<br><img src="${QRIS_IMAGE}">`;
}

function depositNow() {
  const n = Number(document.getElementById("deposit").value);
  if (n < 1) return alert("Minimal 1");
  riwayat.innerHTML += `<li>Deposit Rp${n} - ⏳ <b>PENDING</b></li>`;
}

function sudahTransfer() {
  if (!document.getElementById("bukti").files[0]) return alert("Upload bukti");
  const n = Number(document.getElementById("deposit").value);
  saldo += n;
  saldoText.innerText = "Rp" + saldo.toLocaleString("id-ID");
  riwayat.innerHTML += `<li>Deposit Rp${n} - ✅ <b>SUKSES</b></li>`;
}

function toggleMenu() {
  document.getElementById("sidebar").classList.toggle("active");
  document.getElementById("overlay").classList.toggle("active");
}