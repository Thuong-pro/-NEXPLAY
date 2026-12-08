
document.addEventListener("DOMContentLoaded", () => {

    // Lấy ID game từ URL
    const params = new URLSearchParams(window.location.search);
    const gameId = params.get("id");

    // Tìm game trong dữ liệu
    const game = games.find(item => item.id === gameId);

    // Nếu không tìm thấy game
    if (!game) {
        document.querySelector("main").innerHTML = `
            <section class="container" style="padding:100px 0">
                <h1>Game không tồn tại!</h1>
                <p>Không tìm thấy thông tin trò chơi.</p>
                <a href="games.html" class="btn btn-primary">
                    Quay lại thư viện game
                </a>
            </section>
        `;

        return;
    }

    // Cập nhật tiêu đề trình duyệt
    document.title = `${game.name} - NEXPLAY`;

    // Cập nhật nút tải game
    const downloadButton = document.getElementById("downloadButton");

    if (downloadButton) {
        downloadButton.addEventListener("click", (event) => {
            event.preventDefault();

            alert("Phiên bản Windows của game sẽ được cập nhật sau!");
        });
    }

});
