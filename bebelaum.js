
// =========================================
// 1. ELEMENTOS DA PÁGINA
// =========================================

const welcomeScreen = document.getElementById("welcome");
const openButton = document.getElementById("openLetter");
const pageContent = document.getElementById("pageContent");


// =========================================
// 2. ABRIR A CARTA
// =========================================

openButton.addEventListener("click", () => {

    // Esconde a tela inicial
    welcomeScreen.classList.add("hide");

    // Mostra o conteúdo principal
    pageContent.classList.add("opened");

    // Aguarda a transição da página para iniciar as animações
    setTimeout(() => {
        startRevealAnimation();
    }, 500);

});


// =========================================
// 3. ANIMAÇÃO AO ROLAR A PÁGINA
// =========================================

function startRevealAnimation() {

    const elements = document.querySelectorAll(".reveal");

    // Verifica se o navegador suporta IntersectionObserver
    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    // Para de observar depois que o elemento aparece
                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.15
        });

        elements.forEach((element) => {
            observer.observe(element);
        });

    } else {

        // Alternativa para navegadores antigos
        elements.forEach((element) => {
            element.classList.add("visible");
        });

    }

}
