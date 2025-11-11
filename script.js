document.addEventListener('DOMContentLoaded', function() {

    // --- КОД ДЛЯ ВИПАДАЮЧОГО МЕНЮ ---
    const doctorsToggle = document.getElementById('doctors-toggle');
    const dropdownMenu = document.querySelector('.dropdown-menu');

    if (doctorsToggle && dropdownMenu) {
        doctorsToggle.addEventListener('click', function(event) {
            event.preventDefault();
            dropdownMenu.classList.toggle('show');
        });

        window.addEventListener('click', function(event) {
            if (!doctorsToggle.contains(event.target) && !dropdownMenu.contains(event.target)) {
                dropdownMenu.classList.remove('show');
            }
        });
    }

    // --- НОВИЙ КОД ДЛЯ ВСІХ СЛАЙДЕРІВ ---
    
    /**
     * Функція ініціалізації слайдера
     * @param {string} containerSelector - Селектор всієї секції (наприклад, '.doctors-section')
     */
    function initializeSlider(containerSelector) {
        const sliderContainer = document.querySelector(containerSelector);
        if (!sliderContainer) return; 

        const wrapper = sliderContainer.querySelector('.slider-wrapper');
        const track = sliderContainer.querySelector('.slider-track');
        const prevButton = sliderContainer.querySelector('.prev-arrow');
        const nextButton = sliderContainer.querySelector('.next-arrow');
        const cards = Array.from(track.children);

        if (!track || !prevButton || !nextButton || cards.length === 0) return;

        let currentIndex = 0;
        let cardWidth = cards[0].offsetWidth;
        let cardGap = parseInt(window.getComputedStyle(track).gap) || 30;
        let slideWidth = cardWidth + cardGap;
        let cardsToShow = 0;
        const totalCards = cards.length;

        function updateSliderParams() {
            // Оновлюємо ширину картки та відступу
            cardWidth = cards[0].offsetWidth;
            cardGap = parseInt(window.getComputedStyle(track).gap) || 30;
            slideWidth = cardWidth + cardGap;
            
            // Динамічно розраховуємо, скільки карток видно
            const wrapperWidth = wrapper.offsetWidth;
            // Використовуємо Math.floor для надійності
            cardsToShow = Math.floor((wrapperWidth + cardGap) / slideWidth);
            if (cardsToShow <= 0) cardsToShow = 1; // Завжди показувати хоча б 1
            
            // Виправляємо індекс, якщо він вийшов за межі
            if (currentIndex > totalCards - cardsToShow) {
                currentIndex = totalCards - cardsToShow;
            }
            if (currentIndex < 0) {
                currentIndex = 0;
            }

            updateSliderPosition(false); // Оновлюємо позицію без анімації
            updateArrows();
        }


        nextButton.addEventListener('click', () => {
            const totalCards = cards.length; 
            if (currentIndex < (totalCards - cardsToShow)) {
                currentIndex++;
                updateSliderPosition();
            }
        });

        prevButton.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateSliderPosition();
            }
        });

        function updateSliderPosition(animate = true) {
            if (animate) {
                track.style.transition = 'transform 0.5s ease';
            } else {
                track.style.transition = 'none';
            }
            track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
            updateArrows();
        }

        function updateArrows() {
            const totalCards = cards.length;
            prevButton.classList.toggle('hidden', currentIndex === 0);
            nextButton.classList.toggle('hidden', currentIndex >= totalCards - cardsToShow);
        }
        
        // Використовуємо 'load', щоб переконатися, що всі зображення завантажені
        // і `offsetWidth` розраховано правильно.
        window.addEventListener('load', () => {
             setTimeout(updateSliderParams, 100); // Невелика затримка для надійності
        });
       
        // Перераховуємо при зміні розміру вікна
        window.addEventListener('resize', updateSliderParams);
    }

    // Ініціалізуємо всі наші слайдери
    initializeSlider('.doctors-section');
    initializeSlider('.team-section');
    initializeSlider('.testimonials-section');
});