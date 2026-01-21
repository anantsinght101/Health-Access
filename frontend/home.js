document.addEventListener('DOMContentLoaded', function() {
    var featuredList = document.getElementById('featuredList');

    // Sample data for featured fundraisers
    var featuredFundraisers = [
        { title: "Featured Fundraiser 1", description: "Description of Featured Fundraiser 1", goal: "₹75,000", image: "./assets/fund-1.jpg" },
        { title: "Featured Fundraiser 2", description: "Description of Featured Fundraiser 2", goal: "₹50,000", image: "./assets/fund-2.jpg" }
    ];

    // Add featured data to the featured list
    featuredFundraisers.forEach(function(fundraiser) {
        var div = document.createElement('div');
        div.className = 'fundraiser-item';
        div.innerHTML = `
            <img src="${fundraiser.image}" alt="${fundraiser.title}">
            <h3>${fundraiser.title}</h3>
            <p>${fundraiser.description}</p>
            <p>Goal: ₹${fundraiser.goal}</p>
        `;
        featuredList.appendChild(div);
    });
});
