let jenisZakat = '';

function pilihZakat(jenis) {
  jenisZakat = jenis;
  document.getElementById('step1').classList.add('hidden');
  document.getElementById('step2').classList.remove('hidden');

  if (jenis === 'fitrah') {
    document.getElementById('fitrahInputs').classList.remove('hidden');
    document.getElementById('malInputs').classList.add('hidden');
  } else {
    document.getElementById('malInputs').classList.remove('hidden');
    document.getElementById('fitrahInputs').classList.add('hidden');
  }
}

function kembali() {
  document.getElementById('step1').classList.remove('hidden');
  document.getElementById('step2').classList.add('hidden');
  document.getElementById('hasil').innerHTML = '';
  document.getElementById('status').innerHTML = '';
  document.getElementById('distribusi').innerHTML = '';
  document.getElementById('penjelasan').innerHTML = '';
}

function refreshHalaman() {
  location.reload();
}

function cekZakat() {
  let total = 0;
  let status = '';
  let penjelasan = '';
  const hargaBeras = 15000;
  const hargaEmas = 1200000;
  const nisabEmas = 85 * hargaEmas;

  if (jenisZakat === 'fitrah') {
    const jiwa = parseFloat(document.getElementById('jiwa').value) || 0;
    total = jiwa * 2.5 * hargaBeras;
    status = jiwa > 0 ? 'WAJIB ZAKAT' : 'TIDAK WAJIB ZAKAT';
    penjelasan = `
      <b>Penjelasan Zakat Fitrah:</b><br>
      - Wajib bagi setiap jiwa muslim.<br>
      - Jumlah = jumlah jiwa × 2,5 kg beras × harga beras.<br>
      - Tidak tergantung nisab atau haul.
    `;
  } 
  else {
    const emas = parseFloat(document.getElementById('emas').value) || 0;
    const haul = parseFloat(document.getElementById('haul').value) || 0;
    const gaji = parseFloat(document.getElementById('gaji').value) || 0;
    const perniagaan = parseFloat(document.getElementById('perniagaan').value) || 0;
    const ternak = parseFloat(document.getElementById('ternak').value) || 0;
    const investasi = parseFloat(document.getElementById('investasi').value) || 0;
    const tabungan = parseFloat(document.getElementById('tabungan').value) || 0;
    const rikaz = parseFloat(document.getElementById('rikaz').value) || 0;

    const zakatEmas = (emas * hargaEmas >= nisabEmas && haul >= 1) ? emas * hargaEmas * 0.025 : 0;
    const zakatGaji = gaji >= 7000000 ? gaji * 0.025 : 0;
    const zakatPerniagaan = perniagaan >= 7000000 ? perniagaan * 0.025 : 0;
    const zakatTernak = ternak >= 5000000 ? ternak * 0.025 : 0;
    const zakatInvestasi = investasi >= 5000000 ? investasi * 0.05 : 0;
    const zakatTabungan = tabungan >= nisabEmas ? tabungan * 0.025 : 0;
    const zakatRikaz = rikaz > 0 ? rikaz * 0.2 : 0;

    total = zakatEmas + zakatGaji + zakatPerniagaan + zakatTernak + zakatInvestasi + zakatTabungan + zakatRikaz;

    status = total > 0 ? 'WAJIB ZAKAT' : 'TIDAK WAJIB ZAKAT';
    penjelasan = `
      <b>Penjelasan Zakat Mal:</b><br>
      - Wajib jika harta ≥ nisab dan dimiliki ≥ 1 tahun.<br>
      - Logika AND: emas ≥ 85 gram AND haul ≥ 1 tahun.<br>
      - Logika OR: beberapa jenis harta lain bisa jadi alternatif.<br>
      - IF digunakan untuk menentukan wajib/tidaknya zakat.
    `;
  }

  const selected = Array.from(document.querySelectorAll('.mustahik input:checked')).map(cb => cb.value);
  const distribusi = document.getElementById('distribusi');
  distribusi.innerHTML = '';

  if (selected.length > 0 && total > 0) {
    const perOrang = total / selected.length;
    distribusi.innerHTML = `<b>Distribusi Mustahik:</b><br>`;
    selected.forEach(m => {
      distribusi.innerHTML += `${m}: Rp ${perOrang.toLocaleString()}<br>`;
    });
  }

  document.getElementById('status').innerHTML = `<b>Status:</b> ${status}`;
  document.getElementById('hasil').innerHTML = `<b>Total Zakat:</b> Rp ${total.toLocaleString()}`;
  document.getElementById('penjelasan').innerHTML = penjelasan;
}
