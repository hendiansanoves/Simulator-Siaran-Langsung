/* Mesin siaran: rundown, aba-aba, gambar, suara, grafis, waktu, gangguan, dan penilaian.
   Berkas ini tidak menyentuh layar, jadi aturannya bisa diubah dan diuji sendiri.
   t adalah detik sejak ON AIR. Nilai negatif berarti masih hitung mundur. */
(function (dunia) {
  "use strict";
  var R = {};
  R.SUMBER = { K1: "Kamera 1", K2: "Kamera 2", K3: "Kamera 3", VT: "Video", LAP: "Lapangan", HITAM: "Hitam" };
  R.PERAN = { pd: "Pengarah acara", switcher: "Switcher", vt: "Operator video", cg: "Operator grafis", audio: "Penata suara", waktu: "Pengatur waktu" };
  /* Isi berita. ucap = potongan suara di bahan/suara.js, lama = detik (diisi dari panjang suara + jeda napas),
     sumber = gambar yang boleh tayang (yang pertama paling tepat), cg = nama, judul = judul berita. */
  R.BUTIR = {
    pembuka: { nama: "Bumper pembuka", siapa: "VT", klip: "bumper", ucap: ["jingle"], sumber: ["VT"], lama: 6.2, teks: ["Musik pembuka"] },
    r1: { nama: "Rara menyapa", siapa: "Rara", ucap: ["r1", "r1b"], sumber: ["K1", "K3"], cg: "rara", teks: ["Selamat pagi, sobat Kabar Tujuh. Saya Rara.", "Ada beberapa kabar menarik untuk kamu hari ini."] },
    b1: { nama: "Bima menyapa", siapa: "Bima", ucap: ["b1"], sumber: ["K2", "K3"], cg: "bima", teks: ["Dan saya Bima. Inilah kabar sekolah hari ini."] },
    r2: { nama: "Festival film", siapa: "Rara", ucap: ["r2", "r2b"], sumber: ["K1", "K3"], judul: "festival", teks: ["Festival film pelajar resmi dibuka pagi ini.", "Selama tiga hari, penonton bisa bertemu langsung dengan para pembuatnya."] },
    v1: { nama: "Video festival", siapa: "VT", klip: "festival", ucap: ["v1"], sumber: ["VT"], teks: ["Dua puluh film karya siswa diputar. Semuanya dikerjakan sendiri, dari naskah sampai penyuntingan."] },
    b2: { nama: "Tim drone", siapa: "Bima", ucap: ["b2", "b2b"], sumber: ["K2", "K3"], judul: "drone", teks: ["Dari lapangan, tim drone sekolah bersiap ikut lomba.", "Lombanya digelar akhir pekan ini di lapangan kota."] },
    v2: { nama: "Video drone", siapa: "VT", klip: "drone", ucap: ["v2"], sumber: ["VT"], teks: ["Tim drone berlatih setiap sore. Mereka belajar mengambil gambar dari udara dengan aman."] },
    b3: { nama: "Cuaca", siapa: "Bima", ucap: ["b3", "b3b"], sumber: ["K2", "K3"], judul: "cuaca", teks: ["Cuaca hari ini cerah berawan. Jangan lupa membawa minum.", "Suhu siang nanti sekitar tiga puluh satu derajat."] },
    b4: { nama: "Perpustakaan", siapa: "Bima", ucap: ["b4", "b4b"], sumber: ["K2", "K3"], judul: "pustaka", opsi: true, teks: ["Perpustakaan kini buka sampai pukul lima sore.", "Kamu bisa membaca dan mengerjakan tugas di sana."] },
    r3: { nama: "Menyapa Nadia", siapa: "Rara", ucap: ["r3"], sumber: ["K1", "K3"], teks: ["Kita sapa reporter kami di halaman sekolah. Nadia, bagaimana persiapannya?"] },
    n: { nama: "Laporan Nadia", siapa: "Nadia", ucap: ["n1", "n2"], sumber: ["LAP"], cg: "nadia", teks: ["Halo, Rara! Panggung sudah berdiri, dan tim sedang mengecek suara.", "Acaranya dimulai pukul tiga sore, dan semua siswa boleh datang."] },
    r4: { nama: "Terima kasih, Nadia", siapa: "Rara", ucap: ["r4"], sumber: ["K1", "K3"], teks: ["Terima kasih, Nadia. Semoga acaranya lancar."] },
    r5: { nama: "Rara menutup gangguan", siapa: "Rara", ucap: ["r5"], sumber: ["K1", "K3"], sisipan: true, teks: ["Maaf, videonya terkendala. Kita lanjutkan ke berita berikutnya."] },
    r6: { nama: "Kabar terbaru", siapa: "Rara", ucap: ["r6"], sumber: ["K1", "K3"], judul: "pindah", sisipan: true, teks: ["Kabar terbaru. Pentas seni sore ini dipindah ke aula."] },
    b5: { nama: "Bima menutup", siapa: "Bima", ucap: ["b5b", "b5"], sumber: ["K2", "K3"], teks: ["Ikuti terus kabar sekolah kita, hanya di sini.", "Itulah kabar kami hari ini. Terima kasih."] },
    r7: { nama: "Salam penutup", siapa: "Rara", ucap: ["r7"], sumber: ["K3", "K1"], teks: ["Sampai jumpa besok pagi. Salam Kabar Tujuh!"] }
  };
  /* tulisan yang bisa ditampilkan; yang salah = true sengaja keliru */
  R.CG = {
    rara: ["Rara Ayuningtyas", "Penyiar"], bima: ["Bima Prakosa", "Penyiar"], nadia: ["Nadia Kusuma", "Reporter"],
    raraX: ["Rara Ayuningtiyas", "Penyiar", true], bimaX: ["Bima Prakasa", "Penyiar", true], nadiaX: ["Nadia Kusuma", "Penyiar", true],
    festival: ["Festival film pelajar dibuka", "Berlangsung tiga hari"], drone: ["Tim drone bersiap ikut lomba", "Akhir pekan di lapangan kota"], cuaca: ["Cerah berawan", "Suhu sekitar 31 derajat"], pustaka: ["Perpustakaan buka sampai sore", "Tutup pukul 17.00"], pindah: ["Pentas seni pindah ke aula", "Tetap mulai pukul 15.00"], cuacaX: ["Hujan sepanjang hari", "Suhu sekitar 31 derajat", true]
  };
  /* batas waktu dalam detik: gambar salah, siaran kosong, mikrofon tertutup, selisih durasi */
  R.TINGKAT = {
    Latihan: { gambar: 2.4, kosong: 3.4, mik: 1.1, waktu: 8, maks: 85, sorot: true, jeda: true, ket: "Tombol berikutnya disorot, waktu bisa dijeda. Nilai paling tinggi 85." },
    Siaran: { gambar: 1.5, kosong: 2.2, mik: .7, waktu: 5, maks: 100, ket: "Tanpa sorotan. Seperti siaran biasa." },
    Sibuk: { gambar: 1, kosong: 1.5, mik: .5, waktu: 3, maks: 100, ket: "Batas waktunya lebih ketat." }
  };
  R.TUNDA = 2; /* detik perjalanan sinyal ke lapangan */
  R.JEDA = .7; /* jeda napas setelah setiap ucapan */
  /* [potongan nilai, nama, alasan] */
  R.SALAH = {
    gambar: [8, "Gambar tidak sesuai", "Penonton mendengar satu orang tetapi melihat gambar lain. Siapkan sumber berikutnya di Preview sebelum gilirannya."],
    rusak: [10, "Gambar rusak tayang", "Kalau sumber di Program bermasalah, segera pindah ke kamera yang aman, biasanya kamera yang menampilkan semua penyiar."],
    kosong: [8, "Siaran kosong", "Tidak ada suara maupun kejadian di layar. Penonton mengira siarannya putus. Beri aba-aba tepat saat ucapan sebelumnya selesai."],
    miktutup: [7, "Mikrofon belum dibuka", "Suaranya tidak terdengar penonton. Buka mikrofon sesaat sebelum orangnya bicara."],
    mikbocor: [4, "Mikrofon bocor", "Mikrofon yang tidak dipakai menangkap batuk, obrolan, atau bunyi kertas. Tutup setelah orangnya selesai."],
    cgsalah: [8, "Tulisan salah", "Nama atau jabatan yang salah merugikan orangnya dan menurunkan kepercayaan penonton. Baca ulang sebelum ditampilkan."],
    cgtiada: [9, "Tulisan tidak muncul", "Penonton perlu tahu siapa yang bicara atau apa beritanya. Tampilkan di awal ucapan dan biarkan cukup lama untuk dibaca."],
    cgsisa: [4, "Tulisan tertinggal", "Nama yang masih tampil saat orangnya sudah berganti membuat penonton salah mengira."],
    tanpasiap: [4, "Aba-aba tanpa siap", "Kata siap memberi waktu kepada kru dan penyiar untuk bersiap sebelum kata masuk."],
    cepat: [4, "Aba-aba terlalu cepat", "Orang sebelumnya belum selesai bicara, jadi dua suara bisa bertabrakan."],
    orang: [5, "Aba-aba salah sasaran", "Cek rundown. Yang dipanggil bukan giliran berikutnya."],
    buru: [2, "Preview terburu-buru", "Gambarnya baru saja dipilih lalu langsung ditayangkan. Lihat dulu di Preview apakah sudah aman."],
    durasi: [8, "Durasi meleset", "Program sesudahnya sudah menunggu. Kalau waktunya kurang, lewati berita yang boleh dilewati."],
    putus: [60, "Siaran terputus", "Terlalu lama kosong, jadi siaran dihentikan. Panggil orang berikutnya dengan Siap lalu Masuk."],
    tutup: [4, "Siaran tidak ditutup", "Setelah salam penutup, akhiri dengan gambar hitam supaya kejadian di studio tidak ikut tayang."]
  };
  function lamaButir(b, D) { if (!D) return b.lama || 5; var s = 0; b.ucap.forEach(function (u) { s += D[u] || 0; }); return s + (b.ucap.length - 1) * .25 + (b.siapa === "VT" ? .15 : R.JEDA); }
  R.pasangLama = function (D) { Object.keys(R.BUTIR).forEach(function (k) { R.BUTIR[k].lama = Math.round(lamaButir(R.BUTIR[k], D) * 100) / 100; }); };
  R.rencanaLama = function (L) { return L.reduce(function (s, k) { return s + R.BUTIR[k].lama + .2; }, 0); };

  /* o: { rundown, peran, tingkat, hitung, target, gangguan, cg, pakaiJudul } */
  R.baru = function (o) {
    var S = { o: o, t: -(o.hitung || 5), i: -1, jalan: false, t0: 0, akhir: 0, pgm: "HITAM", pvw: o.rundown[0] && R.BUTIR[o.rundown[0]].sumber[0], pvwSejak: -99, mix: null, siap: {}, tunggu: null, mik: { Rara: false, Bima: false, Nadia: false, VT: false }, bocor: {}, cg: { pilih: -1, tampil: false, sejak: 0 }, E: [], P: [], kabar: [], rusak: {}, macet: false, B: [], selesai: false, f: {}, T: R.TINGKAT[o.tingkat || "Siaran"], dilewati: [], ganggu: (o.gangguan || []).map(function (g) { return Object.assign({}, g); }) };
    S.B = o.rundown.map(function (k) { return instan(S, k); }); S.target = o.target || R.rencanaLama(o.rundown); return S;
  };
  function instan(S, k) { var b = Object.assign({ id: k }, R.BUTIR[k]); b.tulis = b.cg || (S.o.pakaiJudul ? b.judul : null); return b; }
  R.pegang = function (S, p) { return S.o.peran.indexOf(p) >= 0; };
  R.kini = function (S) { return S.B[S.i] || null; };
  R.berikut = function (S) { return S.B[S.i + 1] || null; };
  R.sisa = function (S) { return S.jalan ? Math.max(0, R.kini(S).lama - (S.t - S.t0)) : 0; };
  R.perkiraan = function (S) { var s = Math.max(0, S.t) + R.sisa(S); for (var j = S.i + 1; j < S.B.length; j++) s += S.B[j].lama + .2; return s; };
  R.boleh = function (S, b) { return b.sumber.filter(function (s) { return !(S.rusak[s] > S.t); }); };
  function kabari(S, j, o) { S.kabar.push(Object.assign({ j: j }, o)); }
  function salah(S, j, ket) { var b = S.jalan ? R.kini(S) : R.berikut(S) || R.kini(S); S.E.push({ j: j, t: Math.max(0, S.t), ket: ket, butir: b ? b.nama : "" }); kabari(S, "salah", { k: j, ket: ket }); }
  function sekali(S, kunci, j, ket) { if (S.f[kunci]) return; S.f[kunci] = 1; salah(S, j, ket); }
  function nyala(S, a, b) { S.P.push({ t: S.t, s: a }); S.pgm = a; if (b) S.pvw = b; }

  /* ---------- tindakan; auto = dikerjakan komputer ---------- */
  R.laku = function (S, a, v, auto) {
    if (S.selesai) return; var n = R.berikut(S), kini = R.kini(S);
    if (a === "pvw") { if (S.pvw !== v) { S.pvw = v; S.pvwSejak = S.t; } }
    else if (a === "cut" || a === "mix") {
      if (S.mix || S.pvw === S.pgm) return; var q = S.pvw; if (!auto && !(S.rusak[S.pgm] > S.t) && !S.macet && S.t - S.pvwSejak < .35 && S.t > 0) salah(S, "buru", R.SUMBER[q]); S.mix = a === "mix" ? { dari: S.pgm, t: S.t } : null; nyala(S, q, S.pgm); S.pvwSejak = -99; kabari(S, "potong", { s: q });
    }
    else if (a === "siap") { S.siap[v] = S.t; kabari(S, "aba", { v: v, siap: 1, auto: !!auto }); }
    else if (a === "masuk") {
      if (S.tunggu || S.i >= S.B.length - 1) return; kabari(S, "aba", { v: v, siap: 0, auto: !!auto });
      if (!n || n.siapa !== v) return salah(S, "orang", "Dipanggil " + (v === "VT" ? "video" : v) + ", seharusnya " + (n.siapa === "VT" ? "video" : n.siapa));
      var td = v === "Nadia" ? R.TUNDA : .2, sisa = R.sisa(S); if (S.t < -.6) return salah(S, "cepat", "Belum ON AIR"); if (sisa > td + R.JEDA + .3) return salah(S, "cepat", kini.nama + " masih " + sisa.toFixed(1).replace(".", ",") + " detik lagi");
      if (S.siap[v] === undefined || S.t - S.siap[v] > 25) { if (!auto) salah(S, "tanpasiap", v === "VT" ? "Video" : v); } delete S.siap[v]; S.tunggu = { at: Math.max(S.t + td, S.t + Math.max(0, sisa - R.JEDA)) };
    }
    else if (a === "mik") { S.mik[v] = !S.mik[v]; S.bocor[v] = 0; kabari(S, "mik", { v: v }); }
    else if (a === "cgpilih") { S.cg.pilih = v; if (S.cg.tampil) S.cg.sejak = S.t; }
    else if (a === "cg") { if (S.cg.pilih < 0) return; S.cg.tampil = !S.cg.tampil; S.cg.sejak = S.t; kabari(S, "cg", {}); }
    else if (a === "lewati") { var j = S.B.findIndex(function (b, x) { return x > S.i && b.opsi; }); if (j < 0 || S.tunggu && j === S.i + 1) return; S.dilewati.push(S.B[j].nama); S.B.splice(j, 1); kabari(S, "rundown", {}); }
    if (!auto) S.aksi = (S.aksi || 0) + 1;
  };
  R.bisaLewati = function (S) { return S.B.some(function (b, x) { return x > S.i && b.opsi && !(S.tunggu && x === S.i + 1); }); };

  /* ---------- yang seharusnya dikerjakan tiap posisi saat ini ---------- */
  R.rencana = function (S, p) {
    var n = R.berikut(S), k = R.kini(S), sisa = R.sisa(S), A = [], buka = S.i < 0, nb = n && R.boleh(S, n)[0], kb = S.jalan && R.boleh(S, k);
    if (p === "pd" || p === "vt") {
      if (!n || S.tunggu) return A; var v = n.siapa, td = v === "Nadia" ? R.TUNDA : .2;
      if (S.siap[v] === undefined && p === "pd" && (buka ? S.t > -4 : sisa < Math.min(4, k.lama * .7))) A.push(["siap", v]);
      else if ((v === "VT") === (p === "vt") && S.siap[v] !== undefined && (buka ? S.t >= -.25 : sisa <= td + (v === "Nadia" ? R.JEDA - .1 : .1))) A.push(["masuk", v]);
    }
    if (p === "switcher") {
      if (S.jalan && kb.indexOf(S.pgm) < 0) { if (S.pvw !== kb[0]) A.push(["pvw", kb[0]]); else A.push(["cut"]); }
      else if (n && nb) { var kn = S.tunggu && S.tunggu.at - S.t < .25; if (n.sumber.indexOf(S.pgm) < 0 || n.sumber[0] !== S.pgm && k && n.siapa !== k.siapa) { if (S.pvw !== nb) A.push(["pvw", nb]); else if (kn || S.macet) A.push(["cut"]); } }
      else if (!n && !S.jalan && S.i >= 0) { if (S.pgm !== "HITAM") A.push(S.pvw === "HITAM" ? ["mix"] : ["pvw", "HITAM"]); }
      else if (!n && S.jalan && S.pvw !== "HITAM") A.push(["pvw", "HITAM"]);
    }
    if (p === "audio") Object.keys(S.mik).forEach(function (m) { var a = S.jalan && k.siapa === m, b = n && n.siapa === m && (buka ? S.t > -2 : sisa < 1.2) && !(S.jalan && k.siapa === m); if (!!(a || b) !== S.mik[m]) { if (S.mik[m] && !S.jalan && k && k.siapa === m && S.t - S.akhir < .3) return; A.push(["mik", m]); } });
    if (p === "cg") {
      var L = S.o.cg || [], tl = S.jalan && k.tulis, la = S.t - S.t0, ix;
      if (S.cg.tampil) { if (!tl || L[S.cg.pilih] !== tl || sisa < .9) A.push(["cg"]); }
      else if (tl && sisa > 1.6) { ix = L.indexOf(tl); if (S.cg.pilih !== ix) A.push(["cgpilih", ix]); else if (la > .3) A.push(["cg"]); }
      else if (n && n.tulis && !tl) { ix = L.indexOf(n.tulis); if (S.cg.pilih !== ix) A.push(["cgpilih", ix]); }
    }
    if (p === "waktu" && R.perkiraan(S) - S.target > S.T.waktu * .8 && R.bisaLewati(S)) A.push(["lewati"]);
    return A;
  };

  /* ---------- satu langkah waktu ---------- */
  R.langkah = function (S, dt) {
    if (S.selesai) return; var b, n, T = S.T, dulu = S.t; S.t += dt; if (dulu < 0 && S.t >= 0) kabari(S, "onair", {}); if (S.mix && S.t - S.mix.t > .8) S.mix = null;
    if (S.tunggu && S.t >= S.tunggu.at) { if (S.jalan) usai(S); S.tunggu = null; S.i++; S.jalan = true; S.t0 = S.t; S.macet = false; S.salahG = S.salahM = S.cgOk = S.cgX = 0; kabari(S, "mulai", { b: R.kini(S) }); (S.ganggu || []).forEach(function (g) { if (g.pada === R.kini(S).id && !g.at) g.at = S.t + g.d; }); }
    if (S.jalan && S.t - S.t0 >= R.kini(S).lama) usai(S);
    S.ganggu.forEach(function (g) { if (!g.at || g.sudah || S.t < g.at) return; g.sudah = 1; if (g.j === "kamera") { S.rusak[g.s] = S.t + (g.lama || 14); S.rusakT = 0; } if (g.j === "vt" && S.jalan) { S.jalan = false; S.akhir = S.t; S.macet = true; S.B.splice(S.i + 1, 0, instan(S, "r5")); } if (g.j === "kabar") S.B.splice(S.i + 1, 0, instan(S, "r6")); kabari(S, "ganggu", { g: g }); });
    b = R.kini(S); n = R.berikut(S);
    Object.keys(R.PERAN).forEach(function (p) { if (!R.pegang(S, p)) R.rencana(S, p).slice(0, 1).forEach(function (a) { R.laku(S, a[0], a[1], true); }); });
    if (S.t < 0) return;
    /* gambar */
    if (S.rusak[S.pgm] > S.t) { S.rusakT = (S.rusakT || 0) + dt; if (S.rusakT > T.gambar + .9) sekali(S, "rusak" + S.pgm, "rusak", R.SUMBER[S.pgm]); }
    if (S.jalan && !(S.rusak[S.pgm] > S.t)) { if (R.boleh(S, b).indexOf(S.pgm) < 0) { S.salahG += dt; if (S.salahG > T.gambar) sekali(S, "g" + S.i + b.id, "gambar", "Tayang " + R.SUMBER[S.pgm].toLowerCase() + ", seharusnya " + R.SUMBER[R.boleh(S, b)[0]].toLowerCase()); } else S.salahG = 0; }
    /* siaran kosong */
    if (!S.jalan && n) { var ks = S.t - Math.max(0, S.i < 0 ? 0 : S.akhir) - (S.macet ? 2.6 : 0), bt = T.kosong + (n.siapa === "Nadia" ? .5 : 0); if (ks > bt) sekali(S, "k" + S.i, "kosong", "Menunggu " + n.nama); if (ks > bt + 5) sekali(S, "kk" + S.i, "kosong", "Lebih dari " + Math.round(bt + 5) + " detik"); if (ks > 25) { salah(S, "putus", ""); S.putus = true; S.lama = S.t; S.selesai = true; return kabari(S, "selesai", {}); } }
    /* mikrofon */
    if (S.jalan) { if (!S.mik[b.siapa]) { S.salahM += dt; if (S.salahM > T.mik) sekali(S, "m" + S.i + b.id, "miktutup", b.siapa === "VT" ? "Suara video" : b.siapa); } else S.salahM = 0; Object.keys(S.mik).forEach(function (m) { if (S.mik[m] && m !== b.siapa && !(n && n.siapa === m && R.sisa(S) < 3)) { S.bocor[m] = (S.bocor[m] || 0) + dt; if (S.bocor[m] > 3.2) sekali(S, "b" + S.i + m, "mikbocor", m === "VT" ? "Suara video" : m); } else S.bocor[m] = 0; }); }
    /* grafis */
    if (S.jalan && S.cg.tampil) { var kt = (S.o.cg || [])[S.cg.pilih]; if (kt === b.tulis) { S.cgOk += dt; S.cgX = 0; } else { S.cgX += dt; var lama = S.cg.sejak < S.t0 && !(R.CG[kt] || [])[2]; if (S.cgX > (lama ? 1.4 : .5)) sekali(S, "c" + S.i + kt, lama ? "cgsisa" : "cgsalah", R.CG[kt][0]); } }
    /* penutup */
    if (!S.jalan && !n && S.i >= 0) { if (S.pgm === "HITAM" && !S.mix) return tamat(S); if (S.t - S.akhir > 5) { salah(S, "tutup", ""); tamat(S); } }
  };
  function usai(S) { var b = R.kini(S); S.jalan = false; S.akhir = S.t; if (b.tulis && S.cgOk < 1 && (S.o.cg || []).length) sekali(S, "ct" + S.i, "cgtiada", R.CG[b.tulis][0]); kabari(S, "usai", { b: b }); }
  function tamat(S) { S.lama = S.akhir; var d = S.lama - S.target; if (R.pegang(S, "waktu") && Math.abs(d) > S.T.waktu) salah(S, "durasi", (d > 0 ? "Lebih " : "Kurang ") + Math.round(Math.abs(d)) + " detik"); S.selesai = true; kabari(S, "selesai", {}); }
  R.nilai = function (S) { var s = 100; S.E.forEach(function (e) { s -= R.SALAH[e.j][0]; }); return Math.max(40, Math.min(S.T.maks, Math.round(s))); };
  dunia.Siaran = R;
})(typeof window === "undefined" ? globalThis : window);
