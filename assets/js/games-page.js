
document.addEventListener("DOMContentLoaded", () => {
    const gamesGrid = document.getElementById("gamesGrid");
    const searchInput = document.getElementById("searchGame");
    const categoryFilter = document.getElementById("filterCategory");
    const gameCount = document.getElementById("gameCount");

    // Kiểm tra dữ liệu và các thành phần giao diện
    if (!gamesGrid || !searchInput || !categoryFilter || !gameCount) {
        console.error("Không tìm thấy các thành phần thư viện game!");
        return;
    }

    if (typeof games === "undefined") {
        console.error("Không tìm thấy dữ liệu games.js!");
        return;
    }

    // Hiển thị danh sách game
    function renderGames() {
        const keyword = searchInput.value.toLowerCase().trim();
        const category = categoryFilter.value;

        const filteredGames = games.filter(game => {
            const matchesName = game.name
                .toLowerCase()
                .includes(keyword);

            const matchesCategory =
                category === "all" || game.category === category;

            return matchesName && matchesCategory;
        });

        gameCount.textContent = `${filteredGames.length} games`;

        if (filteredGames.length === 0) {
            gamesGrid.innerHTML = `
                <p class="no-games">
                    Không tìm thấy trò chơi phù hợp.
                </p>
            `;
            return;
        }

        gamesGrid.innerHTML = filteredGames.map(game => `
            <article class="game-card">
                <div
                    class="game-card-image"
                    style="background: ${game.background}"
                >
                    <span>${game.icon}</span>
                </div>

                <div class="game-card-content">
                    <span class="game-category">
                        ${game.category}
                    </span>

                    <h3>${game.name}</h3>

                    <p>${game.description}</p>

                    <div class="game-card-footer">
                        <span>${game.platform}</span>
                        <span>${game.status}</span>
                    </div>

                    <a
                        href="detail.html?id=${encodeURIComponent(game.id)}"
                        class="btn btn-primary"
                    >
                        VIEW DETAILS
                    </a>
                </div>
            </article>
        `).join("");
    }

    // Sự kiện tìm kiếm
    searchInput.addEventListener("input", renderGames);

    // Sự kiện lọc thể loại
    categoryFilter.addEventListener("change", renderGames);

    // Khởi tạo danh sách game
    renderGames();
});
