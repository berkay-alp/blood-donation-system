# Kan Bagis Takip Sistemi

Bu proje Sistem Analizi ve Tasarımı dersi kapsamında geliştirilmiştir.

## Proje Özellikleri

- Kullanıcı kayıt sistemi
- Kullanıcı giriş sistemi
- JWT Authentication
- Kullanıcıya özel veri yönetimi
- Kan bağış kayıt sistemi
- Full CRUD işlemleri
- REST API yapısı
- Swagger API dokümantasyonu
- Vanilla JavaScript SPA frontend

---

# Kullanılan Teknolojiler

## Backend
- Node.js
- Express.js
- Sequelize
- SQLite
- JWT
- bcryptjs

## Frontend
- HTML
- CSS
- Vanilla JavaScript

---

# Kurulum

## 1. Projeyi İndir

```bash
git clone GITHUB_LINKI
```

---

## 2. Backend Kurulumu

```bash
cd backend
npm install
npm run dev
```

Backend:
```txt
http://localhost:5000
```

Swagger:
```txt
http://localhost:5000/api-docs
```

---

## 3. Frontend Çalıştırma

frontend klasöründe:

index.html dosyasını Live Server ile çalıştırın.

---

# API Endpointleri

## Auth

### Register
```txt
POST /api/auth/register
```

### Login
```txt
POST /api/auth/login
```

---

## Donations

### Bağış Ekle
```txt
POST /api/donations
```

### Bağışları Listele
```txt
GET /api/donations
```

### Güncelle
```txt
PUT /api/donations/:id
```

### Sil
```txt
DELETE /api/donations/:id
```

---

# Proje Yapısı

```txt
backend/
frontend/
```

---

# Güvenlik

- Şifreler bcrypt ile hashlenmiştir
- JWT authentication kullanılmıştır
- Kullanıcılar sadece kendi verilerine erişebilir

---

# Geliştirici

Berkay Alp