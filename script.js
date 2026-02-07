// LOGIN
document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function(e) {
            e.preventDefault();
            const user = document.getElementById("username").value;
            const pass = document.getElementById("password").value;

            if (user === "admin" && pass === "admin") {
                localStorage.setItem("login", "true");
                window.location.href = "dashboard.html";
            } else {
                document.getElementById("error").innerText = "Login gagal!";
            }
        });
    }

    const barangForm = document.getElementById("barangForm");
    if (barangForm) {
        barangForm.addEventListener("submit", function(e) {
            e.preventDefault();
            const data = {
                resi: resi.value,
                pengirim: pengirim.value,
                penerima: penerima.value,
                alamat: alamat.value,
                tanggal: tanggal.value,
                status: "Disimpan"
            };

            let barang = JSON.parse(localStorage.getItem("barang")) || [];
            barang.push(data);
            localStorage.setItem("barang", JSON.stringify(barang));
            alert("Data barang berhasil disimpan!");
            barangForm.reset();
        });
    }

    const table = document.getElementById("dataTable");
    if (table) {
        let barang = JSON.parse(localStorage.getItem("barang")) || [];
        barang.forEach(item => {
            let row = `<tr>
                <td>${item.resi}</td>
                <td>${item.pengirim}</td>
                <td>${item.penerima}</td>
                <td>${item.alamat}</td>
                <td>${item.tanggal}</td>
                <td>${item.status}</td>
            </tr>`;
            table.innerHTML += row;
        });
    }
});

function logout() {
    localStorage.removeItem("login");
    window.location.href = "login.html";
}
