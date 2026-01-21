function openNav() {
    document.getElementById("myNav").style.left = "0";
}

function closeNav() {
    document.getElementById("myNav").style.left = "-250px";
}
function searchEvents() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    const cards = document.querySelectorAll('.event-card');

    cards.forEach(card => {
        const title = card.querySelector('h2').innerText.toLowerCase();
        const description = card.querySelector('p').innerText.toLowerCase();
        if (title.includes(input) || description.includes(input)) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}
