
const gameGrid = document.getElementById("gameGrid");

// Hiển thị danh sách game
function renderGames() {

    if (!gameGrid) return;

    gameGrid.innerHTML = games.map(game => `
        <article class="game-card">

            <div class="game-image"
                 style="background: ${game.background}">

                ${game.icon}

                <span>${game.category}</span>
            </div>

            <div class="game-card-info">

                <h3>${game.name}</h3>

                <p>${game.description}</p>

                <div class="card-bottom">

                    <small>${game.status}</small>

                    <a href="pages/detail.html?id=${game.id}"
                       class="text-link">
                        Chi tiết →
                    </a>

                </div>

            </div>

        </article>
    `).join("");
}

// Menu trên điện thoại
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("show");
    });

}

// Tự động cập nhật năm
const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// Khởi chạy
renderGames();
