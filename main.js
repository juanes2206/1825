document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Lógica de Interacción (Botones y Transiciones) ---
    const homeScreen = document.getElementById("home-screen");
    const letterScreen = document.getElementById("letter-screen");
    const openBtn = document.getElementById("open-button");
    const closeBtn = document.getElementById("close-button");

    openBtn.addEventListener("click", () => {
        // Ocultar pantalla principal
        homeScreen.classList.add("hidden");
        // Mostrar carta después de un pequeño retraso para fluidez
        setTimeout(() => {
            letterScreen.classList.remove("hidden");
        }, 500);
    });

    closeBtn.addEventListener("click", () => {
        letterScreen.classList.add("hidden");
        setTimeout(() => {
            homeScreen.classList.remove("hidden");
        }, 500);
    });

    // --- 2. Creador de Estrellas Estáticas (Fondo del universo) ---
    function createStars() {
        const universe = document.getElementById("universe-background");
        const starCount = 150; // Cantidad de estrellas

        for (let i = 0; i < starCount; i++) {
            let star = document.createElement("div");
            star.classList.add("star");
            
            // Posición aleatoria
            let x = Math.random() * 100;
            let y = Math.random() * 100;
            
            // Tamaño aleatorio (entre 1px y 3px)
            let size = Math.random() * 2 + 1;
            
            // Duración de la animación aleatoria
            let duration = Math.random() * 3 + 1;

            star.style.left = `${x}vw`;
            star.style.top = `${y}vh`;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.animationDuration = `${duration}s`;
            star.style.animationDelay = `${Math.random() * 2}s`;

            universe.appendChild(star);
        }
    }

    // --- 3. Generador de Corazones y Luces Flotantes ---
    function createFloatingElements() {
        const floatingContainer = document.getElementById("floating-elements");
        
        // Símbolos a flotar (puedes agregar "✨", "🌸")
        const symbols = ["❤", "💖", "✨"]; 

        setInterval(() => {
            let element = document.createElement("div");
            element.classList.add("floating-heart");
            element.innerText = symbols[Math.floor(Math.random() * symbols.length)];

            // Posición horizontal aleatoria
            element.style.left = `${Math.random() * 100}vw`;
            
            // Tamaño aleatorio
            let size = Math.random() * 15 + 10; // entre 10px y 25px
            element.style.fontSize = `${size}px`;

            // Velocidad aleatoria (entre 5s y 10s)
            let duration = Math.random() * 5 + 5;
            element.style.animationDuration = `${duration}s`;

            floatingContainer.appendChild(element);

            // Eliminar el elemento cuando termine su animación para evitar lag
            setTimeout(() => {
                element.remove();
            }, duration * 1000);

        }, 400); // Crea un elemento nuevo cada 400ms
    }

    // Inicializar el universo
    createStars();
    createFloatingElements();
});