<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"></script>

// review
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('reviewForm');
    const reviewList = document.getElementById('reviewList');
    const submitButton = document.getElementById('submitButton');

    
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const newReview = {
            reviewer: document.getElementById('reviewer').value,
            rating: document.getElementById('rating').value,
            comments: document.getElementById('comments').value
        };

        
        const reviews = JSON.parse(localStorage.getItem('reviews')) || [];
        reviews.unshift(newReview);  
        localStorage.setItem('reviews', JSON.stringify(reviews));

        submitButton.textContent = 'Submitted';
        submitButton.disabled = true;

        form.reset();

        loadReviews();
    });

    const loadReviews = () => {
        const reviews = JSON.parse(localStorage.getItem('reviews')) || [];
        reviewList.innerHTML = reviews.map(review => `
            <div class="review-item">
                <p><strong>Reviewer:</strong> ${review.reviewer}</p>
                <p><strong>Rating:</strong> ${review.rating} / 5</p>
                <p><strong>Comments:</strong> ${review.comments}</p>
            </div>
        `).join('');
    };

    loadReviews();
});


// Carousel
$(document).ready(function(){
    $('#carouselExampleIndicators').carousel();

    $('.carousel-control-prev').on('click', function() {
        $('#carouselExampleIndicators').carousel(1); 
    });

    $('.carousel-control-next').on('click', function() {
        $('#carouselExampleIndicators').carousel('next');
    });
});










    
    


