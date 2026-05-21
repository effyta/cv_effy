document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("toggleInfo").onclick = function () {
        const info = document.querySelector(".info");
        if (info.style.display === "none") {
            info.style.display = "block";
            this.textContent = "Ocultar Información Personal";
        } else {
            info.style.display = "none";
            this.textContent = "Mostrar Información Personal";
        }
    };
});