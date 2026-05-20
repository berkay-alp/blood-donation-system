# 🩸 Kan Bağış Yönetim Sistemi

Bu proje, hastaneler ve kullanıcılar arasında kan bağışı süreçlerini yönetmek amacıyla geliştirilmiş web tabanlı bir CRUD uygulamasıdır.

## 🚀 Proje Özellikleri

* Kullanıcı kayıt ve giriş sistemi
* JWT tabanlı kimlik doğrulama
* Role-based authorization (Admin / User)
* Kan bağışı CRUD işlemleri
* Hastane bazlı bağış yönetimi
* Kullanıcı bağış geçmişi görüntüleme
* Kan stoğu görüntüleme sistemi
* Dashboard ve istatistik ekranı
* Filtreleme ve arama sistemi
* Swagger API dokümantasyonu
* RESTful API mimarisi

---

# 👤 Kullanıcı Rolleri

## User

* Kayıt olabilir
* Giriş yapabilir
* Kendi bağış geçmişini görüntüleyebilir

## Admin / Yetkili

* Bağış kaydı oluşturabilir
* Bağış kayıtlarını düzenleyebilir
* Bağış kayıtlarını silebilir
* Hastane bazlı bağışları yönetebilir
* Kullanıcı bilgilerini görüntüleyebilir

---

# 🛠️ Kullanılan Teknolojiler

## Frontend

* HTML5
* CSS3
* Vanilla JavaScript

## Backend

* Node.js
* Express.js

## Database

* SQLite
* Sequelize ORM

## Authentication

* JWT (JSON Web Token)

## API Documentation

* Swagger

---

# 📂 Proje Yapısı

```bash
backend/
 ├── controllers/
 ├── middleware/
 ├── models/
 ├── routes/
 ├── config/

frontend/
 ├── login.html
 ├── register.html
 ├── dashboard.html
 ├── style.css
 ├── app.js
```

---

# ⚙️ Kurulum

## 1. Projeyi Klonlayın

```bash
git clone REPO_LINK
```

---

## 2. Backend Kurulumu

```bash
cd backend
npm install
npm run dev
```

---

## 3. Frontend Çalıştırma

Frontend dosyalarını Live Server ile çalıştırabilirsiniz.

---

# 🔑 API Endpointleri

## Authentication

* POST `/api/auth/register`
* POST `/api/auth/login`

## Donations

* GET `/api/donations`
* POST `/api/donations`
* PUT `/api/donations/:id`
* DELETE `/api/donations/:id`

---

# 📘 Swagger Dokümantasyonu

```bash
http://localhost:5000/api-docs
```

---

# 📌 Proje Amacı

Bu proje, hastanelerdeki kan bağışı süreçlerini dijital ortamda yönetebilmek amacıyla geliştirilmiştir. Sistem sayesinde kullanıcılar bağış geçmişlerini görüntüleyebilir, yetkililer ise hastane bazlı bağış yönetimini gerçekleştirebilir.

---

# 👨‍💻 Geliştirici

Berkay Alp
