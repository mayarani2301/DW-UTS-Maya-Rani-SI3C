document.addEventListener("DOMContentLoaded", () => {
  const welcomeBox = document.getElementById("welcometext");

  // RESET highlight
  function resetHighlight() {
    document.querySelectorAll(".active-section").forEach(el => {
      el.classList.remove("active-section");
    });
  }

  // Ubah isi welcome box
  function updateWelcome(j1, j2, i1, i2) {
    welcomeBox.innerHTML = `
      <h1>${j1}</h1>
      <h1>${j2}</h1>
      <p>${i1}</p>
      <p>${i2}</p>
    `;
  }

  document.querySelectorAll("nav a").forEach(menu => {
    menu.addEventListener("click", () => {

      let text = menu.textContent.trim();
      resetHighlight();

      switch (text) {
        case "Home":
          updateWelcome("Selamat Datang, Nama Mahasiswa","Kelas SI-3C",
            "Kamu Memiliki Statistik, 3 Progres Kelas, 4 Aktifitas Selanjutnya dan 3 Lampiran",
            "Dokumen Yang Ada Pada Aplikasi Ini"
          );
          break;

        case "Mahasiswa":
          updateWelcome("Selamat Datang, MAYA RANI","Mahasiswa Aktif",
            "Data akademik berhasil dimuat",
            "Silahkan lanjutkan aktifitas belajar"
          );
          break;

        case "Kelas":
          updateWelcome("Informasi Kelas Kamu","Kelas: SI-3C",
            "Jumlah Mahasiswa: 32",
            "Perkuliahan Aktif & Dokumen Kelas"
          );
          break;


        case "Aktifitas":
          updateWelcome("Menu Aktifitas Dibuka","Agenda Kuliah",
            "Lihat jadwal perkuliahan kamu",
            "Semester berjalan aktif"
          );
          
          document.getElementById("activitybox").classList.add("active-section");
          document.getElementById("activitybox").scrollIntoView({ behavior: "smooth" });
          break;

        case "Statistik":
          updateWelcome("Statistik Mahasiswa","Progress Akademik",
            "Grafik nilai & kehadiran tersedia",
            "Data update setiap minggu"
          );

          document.getElementById("statistik").classList.add("active-section");
          document.getElementById("statistik").scrollIntoView({ behavior: "smooth" });
          break;

        case "Dokumen":
          updateWelcome("Manajemen Dokumen","Lampiran Perkuliahan",
            "Semua materi ada dalam folder kelas",
            "Klik untuk membuka dokumen"
          );

          document.getElementById("documentbox").classList.add("active-section");
          document.getElementById("documentbox").scrollIntoView({ behavior: "smooth" });
          break;

        case "Pengaturan":
          updateWelcome("Pengaturan Akun","Preferensi & Profil",
            "Atur tampilan dashboard",
            "Setelan otomatis tersimpan"
          );
          break;

        case "Keluar":
          updateWelcome("Anda Telah Logout","Sampai Jumpa!",
            "Silakan login kembali untuk melanjutkan",
            "Keamanan akun selalu dijaga"
          );
          break;
      }
    });
  });
});
