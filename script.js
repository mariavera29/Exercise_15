document.addEventListener('DOMContentLoaded', () => {
    // 1. Definición de las Tarjetas
    const flashcards = [
        {
            question: "What is the difference between var, let, and const?",
            answer: "In JavaScript, var is function-scoped and can be re-declared; let and const are block-scoped, with let allowing re-assignment and const preventing it. However, const objects can have their contents modified."
        },
        {
            question: "What is the purpose of the 'use strict' directive in JavaScript?",
            answer: "It is a statement that enables strict mode. It helps write 'secure' JavaScript code by eliminating silent errors and making it easier to write 'debuggable' code."
        },
        {
            question: "What is a closure in JavaScript?",
            answer: "A closure is the combination of a function bundled together (enclosed) with references to its surrounding state (the lexical environment). It allows a function to access variables from an outer scope even after the outer function has finished execution."
        },
        // Aquí puedes agregar 17 tarjetas más para llegar a las 20 del mockup (5 de 20).
    ];

    // 2. Variables de Estado Global
    let currentCardIndex = 0; // Empieza en la primera tarjeta (índice 0)
    const totalCards = flashcards.length;

    // 3. Referencias a Elementos del DOM
    const flashcardElement = document.getElementById('flashcard');
    const frontContent = document.querySelector('.flashcard-front .card-content');
    const backContent = document.querySelector('.flashcard-back .card-content');
    const flipButton = document.getElementById('flip-btn');
    const previousButton = document.getElementById('previous-btn');
    const nextButton = document.getElementById('next-btn');
    const progressFill = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.progress-text');
    const cardCount = document.querySelector('.card-count');

    // 4. Funciones de Manejo del Estado y Renderizado

    /**
     * Carga el contenido (pregunta/respuesta) de la tarjeta actual.
     */
    function loadCard() {
        const card = flashcards[currentCardIndex];
        frontContent.textContent = card.question;
        backContent.textContent = card.answer;
        
        // Asegúrate de que la tarjeta no esté volteada al cargar una nueva
        flashcardElement.classList.remove('flipped');
        flipButton.textContent = 'Show Answer'; // Restablece el texto del botón
        
        updateProgress();
        updateNavigationButtons();
    }

    /**
     * Actualiza la barra de progreso y los textos de conteo.
     */
    function updateProgress() {
        const currentNumber = currentCardIndex + 1;
        const percentage = Math.round((currentNumber / totalCards) * 100);

        progressFill.style.width = `${percentage}%`;
        progressText.textContent = `${percentage}%`;
        cardCount.textContent = `${currentNumber} of ${totalCards}`;
    }

    /**
     * Habilita/deshabilita los botones de navegación.
     */
    function updateNavigationButtons() {
        previousButton.disabled = currentCardIndex === 0;
        nextButton.disabled = currentCardIndex === totalCards - 1;
    }

    // 5. Manejadores de Eventos

    // Evento para voltear la tarjeta
    flipButton.addEventListener('click', () => {
        const isFlipped = flashcardElement.classList.toggle('flipped');
        flipButton.textContent = isFlipped ? 'Hide Answer' : 'Show Answer';
    });

    // Evento para ir a la tarjeta anterior
    previousButton.addEventListener('click', () => {
        if (currentCardIndex > 0) {
            currentCardIndex--;
            loadCard();
        }
    });

    // Evento para ir a la tarjeta siguiente
    nextButton.addEventListener('click', () => {
        if (currentCardIndex < totalCards - 1) {
            currentCardIndex++;
            loadCard();
        }
    });

    // Carga la primera tarjeta al iniciar la aplicación
    if (totalCards > 0) {
        loadCard();
    }
});