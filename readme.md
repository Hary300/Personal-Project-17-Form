# Preview

![mobile](./images/mobile.png)
![desktop](./images/desktop.png)

# State

State:

- idle:
  semua field kosong, belum ada error, tombol aktif

- typing:
  user mengubah nilai input (nama/email/pesan mulai terisi)

- submitting:
  tombol submit disabled, bisa tampil loading

- success:
  form di-reset, tampil pesan sukses

- error:
  tampil pesan error (misal field kosong / email tidak valid / gagal kirim)

# Cara mengambil element

| Kebutuhan                  | Perintah JavaScript                                    |
| -------------------------- | ------------------------------------------------------ |
| Elemen tepat setelahnya    | `el.nextElementSibling`                                |
| Elemen tepat sebelumnya    | `el.previousElementSibling`                            |
| Semua elemen di parent     | `el.parentElement.children`                            |
| Cari elemen lain di parent | `el.closest('.parent-class').querySelector('.target')` |
