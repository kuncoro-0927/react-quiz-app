🟣 Elingo – Aplikasi Kuis Interaktif

Elingo adalah aplikasi kuis berbasis web yang dibangun menggunakan React.
Pengguna dapat login, mengerjakan soal pilihan ganda dari Open Trivia DB, dan melihat hasil akhir secara interaktif dengan tampilan yang modern dan responsif.

🚀 Fitur Utama:

🔐 Validasi login (nama & email)
📝 Soal pilihan ganda dari Open Trivia DB API
⏱ Timer selama kuis berlangsung
📊 Progress bar untuk melihat perkembangan pengerjaan
🎯 Indikator tingkat kesulitan soal
📈 Ringkasan hasil (jumlah jawab, benar, dan salah)
🔒 Protected Route (halaman quiz & result hanya bisa diakses setelah login)
💾 Penyimpanan state menggunakan localStorage
🎨 Desain responsif

🛠 Teknologi yang Digunakan

React.js
React Router DOM
Axios
Tailwind CSS
Lottie Animation
React Icons

Struktur Folder
src/
│
├── components/      # Komponen reusable (Navbar, ProtectedRoute, dll)
├── context/         # Global state menggunakan Context API
├── hooks/           # Custom hooks (useQuiz, useLocalStorage, dll)
├── pages/           # Halaman utama (Login, Quiz, Result)
├── routes/          # Konfigurasi routing aplikasi
├── utils/           # Helper & API function
└── App.jsx

⚙️ Cara Menjalankan Project

1. Clone repository
git clone <repository-url>

2. Masuk ke folder project
cd react-quiz-app

3. Install dependencies
npm install

4. Jalankan aplikasi
npm run dev

🌐 API yang Digunakan

Open Trivia Database
https://opentdb.com/
