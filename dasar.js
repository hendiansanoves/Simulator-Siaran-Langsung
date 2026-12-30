/* Warna cat dan kayu yang dipakai semua barang. */
(function () {
  "use strict";
  var WARNA = {
    Putih: ["#efece4", "netral", "putih"], Krem: ["#dfcfae", "netral", "krem"], Abu: ["#8e9395", "netral", "abu"], Hitam: ["#2b2c2f", "netral", "hitam"], Kuning: ["#dea62f", "hangat", "kuning"], Jingga: ["#cf662d", "hangat", "jingga"], Merah: ["#a92f2a", "hangat", "merah"], "Merah muda": ["#d9939d", "hangat", "merah"],
    "Hijau muda": ["#a6bf9b", "dingin", "hijau"], Hijau: ["#41724f", "dingin", "hijau"], "Biru muda": ["#9dbcd1", "dingin", "biru"], Biru: ["#2d547f", "dingin", "biru"], Ungu: ["#67497a", "dingin", "ungu"],
    Jati: ["#a86f3c", "hangat", "kayu"], Mahoni: ["#6a3524", "hangat", "kayu"], Pinus: ["#d6ae74", "hangat", "kayu"], "Kayu gelap": ["#3a2c24", "netral", "kayu"]
  };
  window.Tata = { WARNA: WARNA, jepit: function (v, a, b) { return Math.max(a, Math.min(b, v)); } };
})();
