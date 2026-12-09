// Ждем загрузки страницы
document.addEventListener('DOMContentLoaded', () => {
    
    // Плавная прокрутка
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    const snowContainer = document.getElementById('snow-container');
    const snowCountEl = document.getElementById('snow-count');
    const giftModal = document.getElementById('gift-modal');

    if (!snowContainer) {
        console.error("Контейнер #snow-container не найден в HTML!");
        return;
    }

    let collected = 0;
    const MAX = 100;

    function createSnowflake() {
        if (collected >= MAX) return;

        const flake = document.createElement('div');
        flake.className = 'snowflake';
        flake.innerHTML = '❄';
        
        // Случайная позиция по горизонтали
        flake.style.left = Math.random() * 100 + 'vw';
        flake.style.top = '-50px'; // Старт выше экрана
        
        // Случайный размер от 10 до 30px
        const size = Math.random() * 20 + 10;
        flake.style.fontSize = size + 'px';
        
        // Случайная скорость падения от 4 до 8 секунд
        const duration = Math.random() * 4 + 4;
        flake.style.animation = `fall ${duration}s linear forwards`;

        // Обработчик клика
        flake.addEventListener('click', (e) => {
            e.stopPropagation(); // Чтобы клик не уходил на фон
            if (collected >= MAX) return;
            
            collected++;
            snowCountEl.textContent = collected;
            
            // Анимация исчезновения
            flake.style.transform = 'scale(0)';
            flake.style.opacity = '0';
            setTimeout(() => flake.remove(), 100);

            if (collected >= MAX) {
                giftModal.style.display = 'flex';
            }
        });

        snowContainer.appendChild(flake);

        // Удаление, если снежинка упала за экран
        setTimeout(() => {
            if (flake.parentNode) flake.remove();
        }, duration * 1000 + 1000);
    }

    // Создаем снежинки каждые 250 мс
    setInterval(createSnowflake, 250);
    
    // Заполняем экран при старте
    for (let i = 0; i < 10; i++) {
        setTimeout(createSnowflake, i * 100);
    }
});

// Функция для закрытия модального окна (вызывается из HTML)
function closeModal() {
    const modal = document.getElementById('gift-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}
