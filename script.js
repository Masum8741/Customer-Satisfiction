let count = 5;

let timer = setInterval(() => {
    document.getElementById("gif-container").innerHTML = count;

    count--;
if (count < 1) {
    clearInterval(timer);

    document.getElementById("gif-container").innerHTML =
        '<img src="https://pyxis.nymag.com/v1/imgs/0fb/4fa/532bb3a274464688b9fecbb7bcb9e256a0-world-cup-crying-woman.w710.gif">';
}
}, 1000);

const counters = document.querySelectorAll(".counter");

const duration = 3000; // 3 seconds

counters.forEach(counter => {

    const target = Number(counter.dataset.target);

    let start = 0;

    const increment = target / (duration / 16);

    const updateCounter = () => {

        start += increment;

        if (start >= target) {
            counter.textContent = target;
            return;
        }

        counter.textContent = Math.floor(start);

        requestAnimationFrame(updateCounter);
    };

    updateCounter();

});