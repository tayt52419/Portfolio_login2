// Rainbow Cursor + Particle Effect
const cursor = document.querySelector(".cursor");

if (cursor) {

    let hue = 0;

    document.addEventListener("mousemove", (e) => {

        hue = (hue + 2) % 360;
        const color = `hsl(${hue}, 100%, 60%)`;

        // Cursor
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
        cursor.style.borderColor = color;
        cursor.style.boxShadow = `0 0 15px ${color}`;

        // Particles
        for (let i = 0; i < 2; i++) {

            const particle = document.createElement("div");
            particle.classList.add("particle");

            particle.style.background = color;

            const size = Math.random() * 6 + 4;

            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;

            particle.style.left = `${e.clientX}px`;
            particle.style.top = `${e.clientY}px`;

            document.body.appendChild(particle);

            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 30;

            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;

            particle.animate(
                [
                    {
                        transform: "translate(0,0)",
                        opacity: 1
                    },
                    {
                        transform: `translate(${x}px, ${y}px)`,
                        opacity: 0
                    }
                ],
                {
                    duration: 1000,
                    easing: "ease-out"
                }
            );

            setTimeout(() => {
                particle.remove();
            }, 1000);
        }
    });
}

// Loader
window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (!loader) return;

    setTimeout(() => {

        loader.classList.add("hide");

        setTimeout(() => {
            loader.remove();
        }, 500);

    }, 1000);

});

const text = "It's My Portfolio";
const typing = document.getElementById("typing");

let i = 0;

function type(){
    if(i < text.length){
        typing.textContent += text.charAt(i);
        i++;
        setTimeout(type,100);
    }
}

type();

