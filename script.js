document.addEventListener('DOMContentLoaded', () => {
    
    // Inicializar AOS
    AOS.init({ duration: 1000, once: true });

    // Función para el efecto 3D
    const initTilt = () => {
        VanillaTilt.init(document.querySelectorAll(".product-card"), {
            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.2,
        });
    }
    initTilt();

    // Lógica de Filtros
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.product-card');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.filter-btn.active').classList.remove('active');
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            cards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
            
            // Reiniciar efecto 3D tras filtrar
            initTilt();
        });
    });
});