document.addEventListener('DOMContentLoaded', function() {
    var statusList = document.getElementById('fundraiserList');

    // Sample data for active fundraisers
    var sampleFundraisers = [
        { title: "Support Rahul's Cancer Treatment", description: "I am raising funds for Rahul's cancer treatment. The funds will be used to cover chemotherapy, radiation, and other necessary medical expenses. Your support will make a difference and help Rahul fight this disease. Thank you for your generosity", goal: "₹1200,000", status: "Active" },
        { title: "Help Anjali's Kidney Transplant", description: " I am raising funds for Anjali's kidney transplant. The funds will be used for surgery, post-operative care, and medication. Your support will make a difference and give Anjali a chance at a healthier life. Thank you for your generosity.", goal: "₹1,00,000", status: "Active" },
        { title: "Support Manish's Heart Surgery", description: " I am raising funds for Manish's heart surgery. The funds will be used to cover the cost of the procedure and post-surgery rehabilitation. Your support will make a difference and help Manish recover his health. Thank you for your generosity.", goal: "₹1000,000", status: "Active" }
    ];

    // Add sample data to the fundraiser list
    sampleFundraisers.forEach(function(fundraiser) {
        var div = document.createElement('div');
        div.className = 'fundraiser-item';
        div.innerHTML = `
            <h3>${fundraiser.title}</h3>
            <p>${fundraiser.description}</p>
            <p>Goal: ${fundraiser.goal}</p>
            <p>Status: ${fundraiser.status}</p>
        `;
        statusList.appendChild(div);
    });

    // Handle form submission
    document.getElementById('fundraiserForm').addEventListener('submit', function(e) {
        e.preventDefault();

        // Gather form data
        var title = document.getElementById('title').value;
        var description = document.getElementById('description').value;
        var goal = document.getElementById('goal').value;
        var image = document.getElementById('image').value;

        // Store data in localStorage with default status "Pending"
        var fundraisers = JSON.parse(localStorage.getItem('fundraisers')) || [];
        fundraisers.push({ title, description, goal, image, status: 'Pending' });
        localStorage.setItem('fundraisers', JSON.stringify(fundraisers));

        // Redirect to the status page
        window.location.href = 'status.html';
    });
});
