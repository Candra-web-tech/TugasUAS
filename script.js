// awal ambil elemen DOM
const formBelanja = document.getElementById("formBelanja");

const inputNamaPelanggan = document.getElementById("namaPelanggan");
const inputNamaProduk = document.getElementById("namaProduk");
const inputHargaProduk = document.getElementById("hargaProduk");
const inputJumlahPembelian = document.getElementById("jumlahPembelian");

const errorNamaPelanggan = document.getElementById("errorNamaPelanggan");
const errorNamaProduk = document.getElementById("errorNamaProduk");
const errorHargaProduk = document.getElementById("errorHargaProduk");
const errorJumlahPembelian = document.getElementById("errorJumlahPembelian");

const btnHitung = document.getElementById("btnHitung");
const btnReset = document.getElementById("btnReset");

const emptyState = document.getElementById("emptyState");
const cardContent = document.getElementById("cardContent");

const hasilNamaPelanggan = document.getElementById("hasilNamaPelanggan");
const hasilNamaProduk = document.getElementById("hasilNamaProduk");
const hasilTotalBelanja = document.getElementById("hasilTotalBelanja");
const hasilPotongan = document.getElementById("hasilPotongan");
const hasilTotalBayar = document.getElementById("hasilTotalBayar");
// akhir ambil elemen DOM

// awal helper format rupiah
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

// format input harga otomatis jadi "50.000" saat diketik
function formatInputRibuan(value) {
  const angkaSaja = value.replace(/\D/g, "");
  if (angkaSaja === "") return "";
  return Number(angkaSaja).toLocaleString("id-ID");
}

// ambil angka murni dari string berformat "50.000" -> 50000
function parseAngka(value) {
  return Number(value.replace(/\D/g, ""));
}
// akhir helper format rupiah

// awal event auto-format saat mengetik harga
inputHargaProduk.addEventListener("input", function () {
  inputHargaProduk.value = formatInputRibuan(inputHargaProduk.value);
});

// jumlah pembelian hanya boleh angka bulat (cegah huruf/koma saat mengetik)
inputJumlahPembelian.addEventListener("input", function () {
  inputJumlahPembelian.value = inputJumlahPembelian.value.replace(/\D/g, "");
});
// akhir event auto-format saat mengetik harga

// awal validasi input
function validasiForm() {
  let valid = true;

  // reset semua pesan error & border error sebelumnya
  [inputNamaPelanggan, inputNamaProduk, inputHargaProduk, inputJumlahPembelian].forEach(el => {
    el.classList.remove("input-error");
  });
  [errorNamaPelanggan, errorNamaProduk, errorHargaProduk, errorJumlahPembelian].forEach(el => {
    el.textContent = "";
  });

  // validasi nama pelanggan
  if (inputNamaPelanggan.value.trim() === "") {
    errorNamaPelanggan.textContent = "Nama pelanggan wajib diisi.";
    inputNamaPelanggan.classList.add("input-error");
    valid = false;
  }

  // validasi nama produk
  if (inputNamaProduk.value.trim() === "") {
    errorNamaProduk.textContent = "Nama produk wajib diisi.";
    inputNamaProduk.classList.add("input-error");
    valid = false;
  }

  // validasi harga produk
  const hargaAngka = parseAngka(inputHargaProduk.value);
  if (inputHargaProduk.value.trim() === "") {
    errorHargaProduk.textContent = "Harga produk wajib diisi.";
    inputHargaProduk.classList.add("input-error");
    valid = false;
  } else if (isNaN(hargaAngka) || hargaAngka <= 0) {
    errorHargaProduk.textContent = "Harga produk harus berupa angka valid.";
    inputHargaProduk.classList.add("input-error");
    valid = false;
  }

  // validasi jumlah pembelian (wajib bilangan bulat)
  const jumlahValue = inputJumlahPembelian.value.trim();
  if (jumlahValue === "") {
    errorJumlahPembelian.textContent = "Jumlah pembelian wajib diisi.";
    inputJumlahPembelian.classList.add("input-error");
    valid = false;
  } else if (!Number.isInteger(Number(jumlahValue)) || Number(jumlahValue) <= 0) {
    errorJumlahPembelian.textContent = "Jumlah pembelian harus bilangan bulat lebih dari 0.";
    inputJumlahPembelian.classList.add("input-error");
    valid = false;
  }

  return valid;
}
// akhir validasi input

// awal proses perhitungan
function hitungBelanja() {
  if (!validasiForm()) {
    return; // hentikan proses jika ada input tidak valid
  }

  const namaPelanggan = inputNamaPelanggan.value.trim();
  const namaProduk = inputNamaProduk.value.trim();
  const hargaProduk = parseAngka(inputHargaProduk.value);
  const jumlahPembelian = Number(inputJumlahPembelian.value);

  // rumus total belanja
  const totalBelanja = hargaProduk * jumlahPembelian;

  // ketentuan bonus / potongan
  let potongan = 0;
  if (totalBelanja >= 400000) {
    potongan = 50000;
  } else {
    potongan = 0;
  }

  // rumus total bayar
  const totalBayar = totalBelanja - potongan;

  tampilkanHasil(namaPelanggan, namaProduk, totalBelanja, potongan, totalBayar);
}
// akhir proses perhitungan

// awal manipulasi DOM tampilkan hasil
function tampilkanHasil(namaPelanggan, namaProduk, totalBelanja, potongan, totalBayar) {
  emptyState.style.display = "none";
  cardContent.style.display = "flex";

  hasilNamaPelanggan.textContent = namaPelanggan;
  hasilNamaProduk.textContent = namaProduk;
  hasilTotalBelanja.textContent = formatRupiah(totalBelanja);
  hasilPotongan.textContent = formatRupiah(potongan);
  hasilTotalBayar.textContent = formatRupiah(totalBayar);
}
// akhir manipulasi DOM tampilkan hasil

// awal reset form
function resetForm() {
  formBelanja.reset();

  [inputNamaPelanggan, inputNamaProduk, inputHargaProduk, inputJumlahPembelian].forEach(el => {
    el.classList.remove("input-error");
  });
  [errorNamaPelanggan, errorNamaProduk, errorHargaProduk, errorJumlahPembelian].forEach(el => {
    el.textContent = "";
  });

  emptyState.style.display = "block";
  cardContent.style.display = "none";
}
// akhir reset form

// awal event listener tombol
btnHitung.addEventListener("click", hitungBelanja);
btnReset.addEventListener("click", resetForm);
// akhir event listener tombol