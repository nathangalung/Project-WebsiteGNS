# Website PT Global Niaga Sakti

Situs company profile dalam Bahasa Indonesia (`/`) dan Inggris (`/en`). Dibuat dengan Hugo 0.172.4 tanpa Node.js.

## Menjalankan Situs

```sh
hugo server
```

Situs terbuka di `http://localhost:1313`.

## Build

```sh
hugo --gc --panicOnWarning --printI18nWarnings
```

Vercel menjalankan perintah yang sama. Versi Hugo diatur di `vercel.json`. Build gagal jika ada halaman, label, atau gambar yang belum lengkap.

## Lokasi Konten

| Yang Diubah | Lokasi |
| :---: | :---: |
| Teks halaman | `content/id` dan `content/en` |
| Alamat, telepon, email, dan jam kerja | `data/company.yaml` |
| Produk | `data/products.yaml` |
| Klien | `data/customers.yaml` |
| Label tombol, formulir, dan cookie | `i18n/id.yaml` dan `i18n/en.yaml` |
| Gambar asli | `assets/images` |

Setiap halaman harus tersedia dalam dua bahasa dengan nama file yang sama. Hugo mengubah gambar asli menjadi WebP dalam beberapa ukuran saat build.
