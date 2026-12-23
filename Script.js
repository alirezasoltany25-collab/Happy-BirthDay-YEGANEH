document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       ستاره‌ها
    ========================= */

    const starsContainer = document.getElementById("stars");

    function createStar() {

        const star = document.createElement("div");

        star.classList.add("star");
        star.textContent = "✦";

        star.style.left = Math.random() * 100 + "vw";

        const size = Math.random() * 15 + 10;
        star.style.fontSize = size + "px";

        const duration = Math.random() * 5 + 5;
        star.style.animationDuration = duration + "s";

        star.style.animationDelay =
            Math.random() * 2 + "s";

        starsContainer.appendChild(star);

        setTimeout(function () {
            star.remove();
        }, (duration + 3) * 1000);
    }

    setInterval(createStar, 350);


    /* =========================
       عناصر نامه
    ========================= */

    const letterButton =
        document.getElementById("letterButton");

    const envelopeContainer =
        document.getElementById("envelopeContainer");

    const envelope =
        document.getElementById("envelope");

    const letterPaper =
        document.getElementById("letterPaper");


    /* =========================
       دکمه «نامه‌ای برای شما»
    ========================= */

    if (letterButton && envelopeContainer) {

        letterButton.addEventListener("click", function () {

            envelopeContainer.classList.add("show");

        });

    }


    /* =========================
       کلیک روی پاکت
    ========================= */

    if (envelope) {

        envelope.addEventListener("click", function (event) {

            event.stopPropagation();

            envelope.classList.add("open");

        });

    }


    /* =========================
       کلیک روی نامه
    ========================= */

    if (letterPaper) {

        letterPaper.addEventListener("click", function (event) {

            event.stopPropagation();

            envelope.classList.remove("open");

        });

    }


    /* =========================
       کلیک بیرون از پاکت
    ========================= */

    if (envelopeContainer) {

        envelopeContainer.addEventListener(
            "click",
            function (event) {

                if (event.target === envelopeContainer) {

                    envelope.classList.remove("open");

                    envelopeContainer.classList.remove("show");

                }

            }
        );

    }

});