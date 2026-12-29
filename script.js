// İletişim Formu Doğrulama
const form = document.getElementById("iletisimFormu");
const bildirim = document.getElementById("formMesaji");

if (form && bildirim) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const adSoyad = document.getElementById("adsoyad").value.trim();
        const eposta = document.getElementById("eposta").value.trim();
        const konu = document.getElementById("konu").value.trim();
        const mesaj = document.getElementById("mesaj").value.trim();

        if (adSoyad === "" || eposta === "" || konu === "" || mesaj === "") {
            bildirim.textContent = "Lütfen tüm alanları doldurun.";
            bildirim.className = "form-bildirim form-hata";
            return;
        }

        const epostaDesen = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!epostaDesen.test(eposta)) {
            bildirim.textContent = "Lütfen geçerli bir e-posta adresi girin.";
            bildirim.className = "form-bildirim form-hata";
            return;
        }

        bildirim.textContent = `Teşekkürler ${adSoyad}, mesajınız başarıyla alındı!`;
        bildirim.className = "form-bildirim form-basari";
        form.reset();
    });
}

// Yukarı Çık Butonu
const yukariBtn = document.getElementById("yukariCik");

if (yukariBtn) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            yukariBtn.style.display = "block";
        } else {
            yukariBtn.style.display = "none";
        }
    });

    yukariBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}
