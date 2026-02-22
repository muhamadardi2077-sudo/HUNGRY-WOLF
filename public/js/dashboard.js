document.addEventListener("DOMContentLoaded", function () {
    const elemenGrafik = document.getElementById("myChart");

    if (elemenGrafik) {
        new Chart(elemenGrafik, {
            type: "line",
            data: {
                labels: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"],
                datasets: [
                    {
                        label: "Kehadiran",
                        data: [200, 250, 220, 280, 300],
                        borderColor: "#254894",
                        backgroundColor: "rgba(37, 99, 235, 0.1)",
                        tension: 0.4,
                    },
                ],
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                },
                scales: {
                    y: { beginAtZero: true },
                },
            },
        });
    } else {
        console.error(
            "Gak ketemu elemen dengan ID 'myChart'! Cek lagi di file Blade kamu.",
        );
    }
});
