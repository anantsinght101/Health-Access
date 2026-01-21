document.addEventListener('DOMContentLoaded', function() {
    var statusList = document.getElementById('statusList');
    var fundraisers = JSON.parse(localStorage.getItem('fundraisers')) || [];

    fundraisers.forEach(function(fundraiser) {
        var div = document.createElement('div');
        div.className = 'fundraiser-item';
        div.innerHTML = `
            <h3>${fundraiser.title}</h3>
            <p>${fundraiser.description}</p>
            <p>Goal: ₹${fundraiser.goal}</p>
            <p>Status: ${fundraiser.status}</p>
        `;
        statusList.appendChild(div);
    });
});
