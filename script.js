document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('name-input');
    const sendButton = document.getElementById('send-button');
    const errorMessage = document.getElementById('error-message');
    const initialContainer = document.getElementById('initial-container');
    const flowersMessageContainer = document.getElementById('flowers-message-container');
    const showBouquetButton = document.getElementById('show-bouquet-button');
    const bouquetContainer = document.getElementById('bouquet-container');
    const bouquetDiv = bouquetContainer.querySelector('.bouquet');

    // Primera pantalla: pedir el nombre
    sendButton.addEventListener('click', () => {
        const name = nameInput.value.trim().toLowerCase();
        if (name === 'maryorie') {
            initialContainer.classList.add('hidden');
            flowersMessageContainer.classList.remove('hidden');
            createFloatingAnimations();
        } else {
            errorMessage.textContent = 'Lo siento, este mensaje es solo para Maryorie. 😔';
        }
    });

    // Segunda pantalla: el mensaje y el botón para ver el ramo
    showBouquetButton.addEventListener('click', () => {
        flowersMessageContainer.classList.add('hidden');
        bouquetContainer.classList.remove('hidden');
        createBouquet();
    });

    function createFloatingAnimations() {
        const heartsContainer = document.getElementById('hearts-container');
        const flowersAnimation = document.getElementById('flowers-animation');
        
        heartsContainer.innerHTML = '';
        flowersAnimation.innerHTML = '';

        for (let i = 0; i < 20; i++) {
            const heart = document.createElement('span');
            heart.textContent = '❤️';
            heart.classList.add('heart');
            heart.style.left = `${Math.random() * 100}vw`;
            heart.style.animationDelay = `${Math.random() * 10}s`;
            heart.style.animationDuration = `${10 + Math.random() * 5}s`;
            heartsContainer.appendChild(heart);
        }
        for (let i = 0; i < 30; i++) {
            const flower = document.createElement('div');
            flower.classList.add('flower');
            flower.style.left = `${Math.random() * 100}vw`;
            flower.style.animationDelay = `${Math.random() * 15}s`;
            flower.style.animationDuration = `${15 + Math.random() * 5}s`;
            flowersAnimation.appendChild(flower);
        }
    }

    function createBouquet() {
        bouquetDiv.innerHTML = ''; 

        // Creamos la base del ramo
        const base = document.createElement('div');
        base.classList.add('bouquet-base');
        bouquetDiv.appendChild(base);

        // Posiciones de los grupos de girasoles
        const sunflowerGroupsData = [
            // Fila superior
            { x: -80, y: -70, rot: 15, zIndex: 5, stemH: 100, leaves: [{ rot: 20, top: 40 }] },
            { x: 0, y: -90, rot: -5, zIndex: 4, stemH: 120, leaves: [{ rot: -10, top: 50 }] },
            { x: 80, y: -80, rot: 10, zIndex: 6, stemH: 110, leaves: [{ rot: 30, top: 45 }] },
            
            // Fila central
            { x: -50, y: -40, rot: -10, zIndex: 7, stemH: 90, leaves: [{ rot: -25, top: 30 }] },
            { x: 50, y: -50, rot: 5, zIndex: 8, stemH: 95, leaves: [{ rot: 15, top: 35 }] },
            
            // Fila inferior
            { x: 0, y: -10, rot: 0, zIndex: 9, stemH: 80, leaves: [{ rot: 0, top: 25 }] }
        ];

        sunflowerGroupsData.forEach(data => {
            const sunflowerGroup = document.createElement('div');
            sunflowerGroup.classList.add('sunflower-group');
            sunflowerGroup.style.transform = `translate(${data.x}px, ${data.y}px) rotate(${data.rot}deg)`;
            sunflowerGroup.style.zIndex = data.zIndex;
            bouquetDiv.appendChild(sunflowerGroup);

            // Tallo (que sale desde debajo de la cabeza)
            const stem = document.createElement('div');
            stem.classList.add('sunflower-stem');
            stem.style.height = `${data.stemH}px`;
            sunflowerGroup.appendChild(stem);

            // Hojas (posicionadas a lo largo del tallo)
            data.leaves.forEach(leafData => {
                const leaf = document.createElement('div');
                leaf.classList.add('sunflower-leaf');
                leaf.style.transform = `rotate(${leafData.rot}deg)`;
                leaf.style.top = `${leafData.top}px`;
                sunflowerGroup.appendChild(leaf);
            });

            // Cabeza de la flor
            const head = document.createElement('div');
            head.classList.add('sunflower-head');
            sunflowerGroup.appendChild(head);
        });
    }
});