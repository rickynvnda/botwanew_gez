/* 

   ####### Selfbot Version 2 ########
   
   Developer: 
   - Skyzopedia (+6283181145670)
   
   Recode:
   - Isi namamu (sosmed)
   
   # Penting
   Jangan hapus credits atau nama developer
   hargai pembuat script ini!

*/

✅ CARA MENGAMBIL API PAYMENT ORDER KUOTA

1. Hubungi admin Order Kuota melalui Telegram untuk meminta dibuatkan akun H2H.
Jika ditanya tujuan integrasi, jawab:
“Untuk integrasi dengan aplikasi Bukaolshop.”


2. Setelah akun berhasil dibuat, login ke website OkeConnect.


3. Masuk ke menu Payment H2H, lalu pilih Integrasi API.


4. Salin Merchant ID dan API Token, lalu simpan di tempat yang aman.




---

⚙️ CARA SETTING H2H ORDER KUOTA

1. Login ke OkeConnect.


2. Masuk ke menu Integrasi Transaksi.


3. Pilih opsi Transaksi via IP.


4. Masukkan IP Panel ke kolom IP Address.
(Untuk melihat IP panel, gunakan perintah .ip di SC Selfbot.)


5. Buat dan masukkan Password H2H pada kolom Password.


6. Isi kolom URL Callback dengan:
https://h2h.okeconnect.com/trx


7. Buat dan isi PIN H2H pada kolom PIN Transaksi.




---

🧾 CARA MEMBUAT URL QRIS ORDER KUOTA

Gunakan fitur .readqr dari SC Selfbot.

> Catatan: Pastikan QRIS dari OrderKuota sudah tercetak sebelum digunakan.




---

🤖 CARA SETTING FITUR BUY OTOMATIS DI SCRIPT BOT

1. Buka file settings.js.


2. Isi variabel berikut dengan data yang sudah Anda dapatkan:



global.merchantIdOrderKuota = "ISI_DENGAN_MERCHANT_ID";
global.apiOrderKuota        = "ISI_DENGAN_API_TOKEN";
global.qrisOrderKuota       = "ISI_DENGAN_URL_QRIS";
global.pinH2H               = "ISI_DENGAN_PIN_H2H";
global.passwordH2H          = "ISI_DENGAN_PASSWORD_H2H";


📦 CARA AMBIL TOKEN ORDERKUOTA

1. Web Rest API 
https://api-simplebot.vercel.app/
Apikey: free

2. Vidio Tutorial Ambil Token
https://video-link-generator.replit.app/v/qxdaiekiap7olsr0agybk