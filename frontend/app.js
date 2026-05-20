let toastTimeout; 
const API_URL = "http://localhost:5000";

let token = localStorage.getItem("token") || "";
let currentUser = null;
const savedUser = localStorage.getItem("user");

if (savedUser && savedUser !== "undefined") {
  currentUser = JSON.parse(savedUser);
}

// Sayfa yüklendiğinde çalışacak kontroller
window.onload = () => {
  // Dashboard kontrolü
  if (window.location.pathname.includes("dashboard.html")) {
    
    // Token yoksa login'e at
    if (!token) {
      window.location.href = "login.html";
      return;
    }

    // Kullanıcı / Hastane bilgileri ve Yetki Kontrolü
    if (currentUser) {
      const adminPanel = document.getElementById("adminPanel");
      console.log(currentUser);

      // Admin değilse panel gizlenir
      if (currentUser.role !== "admin" && adminPanel) {
        adminPanel.style.display = "none";
      }

      const hospitalInput = document.getElementById("hospitalName");
      const cityInput = document.getElementById("cityName");

      if (hospitalInput) hospitalInput.value = currentUser.hospital || "";
      if (cityInput) cityInput.value = currentUser.city || "";
    }

    // Kayıtları getir
    getDonations();
  }
};

// Çıkış Yap
function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "login.html";
}

// Kayıt Ol
async function register() {
  const name = document.getElementById("name").value;
  
  if (!name.includes(" ")) {
    alert("Lütfen ad ve soyad girin");
    return;
  }

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const response = await fetch(`${API_URL}/api/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, email, password }),
  });

  const data = await response.json();
  showToast(data.message);
  getDonations();

  if (response.ok) {
    alert(data.message || "Kayıt başarılı");
    window.location.href = "login.html"; // Login sayfasına yönlendir
  } else {
    alert(data.message || "Kayıt oluşturulamadı");
  }
}

// Giriş Yap
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const response = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  // Hata kontrolü
  if (!data.token) {
    alert(data.message || "Email veya şifre hatalı");
    return;
  }

  token = data.token;
  currentUser = data.user;

  // Bilgileri LocalStorage'a kaydet
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(currentUser));

  // Dashboard'a git
  window.location.href = "dashboard.html";
}

// Bağış Ekleme
async function createDonation() {
  const userEmail = document.getElementById("userEmail").value;
  const bloodType = document.getElementById("bloodType").value;
  const note = document.getElementById("note").value;

  const response = await fetch(`${API_URL}/api/donations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ userEmail, bloodType, note }),
  });
  
  const data = await response.json();

  if (!response.ok) {
    alert(data.message || "Bağış eklenemedi");
    return;
  }
  
  showToast(data.message);
  getDonations();
}

// Bağışları Listeleme ve Filtreleme
async function getDonations() {
  const response = await fetch(`${API_URL}/api/donations`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const donations = await response.json();
  const donationList = document.getElementById("donationList");

  if (!donationList) return;

  donationList.innerHTML = "";

  if (!Array.isArray(donations)) {
    donationList.innerHTML = "<p>Kayıt bulunamadı</p>";
    return;
  }

  // Bağışları Ekrana Yazdır
  donations.forEach((donation) => {
    donationList.innerHTML += `
      <div class="donation-item">
        <h3>${donation.bloodType}</h3>
        ${
          currentUser.role === "admin"
            ? `
            <p>Kullanıcı: ${donation.User?.name || ""}</p>
            <p>Email: ${donation.User?.email || ""}</p>
            `
            : ""
        }
        <p>Hastane: ${donation.hospital}</p>
        <p>Şehir: ${donation.city}</p>
        <p>Tarih: ${new Date(donation.createdAt).toLocaleDateString("tr-TR")}</p>
        <p>Not: ${donation.note || ""}</p>
        
        ${
          currentUser.role === "admin"
            ? `
            <button onclick="deleteDonation(${donation.id})">Sil</button>
            <button onclick="editDonation(${donation.id})">Düzenle</button>
            `
            : ""
        }
      </div>
    `;
  });

  // Arama / Filtreleme İşlemi
  const searchInput = document.getElementById("searchInput");

  if (searchInput) {
    searchInput.onkeyup = function () {
      const value = searchInput.value.toLowerCase();
      const items = document.querySelectorAll(".donation-item");

      items.forEach((item) => {
        const text = item.innerText.toLowerCase();
        if (text.includes(value)) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    };
  }
}

// Bağış Silme
window.deleteDonation = async function (id) {
  await fetch(`${API_URL}/api/donations/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  getDonations();
};

// Bağış Güncelleme
window.editDonation = async function (id) {
  const note = prompt("Yeni not gir:");
  
  if (note !== null) { // Kullanıcı iptale basarsa diye kontrol ekledik
    await fetch(`${API_URL}/api/donations/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ note }),
    });

    getDonations();
  }
};

// Toast (Bildirim) Gösterme
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  // Eğer önceki bildirimden kalan bir geri sayım varsa, onu durdur
  clearTimeout(toastTimeout);

  toast.innerText = message;
  toast.classList.add("show");

  // Yeni geri sayımı başlat
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 5000); 
}