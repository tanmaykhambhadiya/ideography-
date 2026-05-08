<?php include "app_modal.php"; ?>

<!-- jQuery -->
<script src="js/jquery-3.7.1.min.js"></script>

<!-- Bootstrap -->
<script src="js/bootstrap.bundle.min.js"></script>

<!-- Plugins -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/wow/1.0.2/wow.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/owl.carousel.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/fancybox/3.1.20/jquery.fancybox.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.13/js/intlTelInput-jquery.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jquery-validate/1.9.0/jquery.validate.min.js"></script>

<!-- Custom Scripts -->
<script src="designer/js/themes.js"></script>
<script src="js/swiper-bundle.min.js"></script>
<script src="js/gsap.min.js"></script>
<script src="js/ScrollTrigger.min.js"></script>
<script src="js/ScrollSmoother.min.js"></script>
<script src="js/ScrollToPlugin.min.js"></script>
<script src="js/SplitText.min.js"></script>
<script src="js/customEase.js"></script>
<script src="js/jquery.meanmenu.min.js"></script>
<script src="js/matter.js"></script>
<script src="js/throwable.js"></script>
<script src="js/main.js"></script>

<!-- Inline JS -->
<script>

    // -------------------------------------
    // LIGHTBOX JAVASCRIPT
    // -------------------------------------
    const lightbox = document.getElementById('myLightbox');
    const lightboxImage = document.getElementById('lightboxImage');

    function openLightbox(imgSrc) {
        lightbox.style.display = 'flex'; // Show the lightbox
        lightboxImage.src = imgSrc;      // Set the image source
    }

    function closeLightbox() {
        lightbox.style.display = 'none'; // Hide the lightbox
        lightboxImage.src = '';          // Clear the image source
    }

    // Attach click listeners to all gallery items
    const items = document.querySelectorAll('.masonry-item');
    if (lightbox) {
        items.forEach(item => {
            const img = item.querySelector('img');
            item.addEventListener('click', () => {
                if (img) openLightbox(img.src);
            });
        });

        // Close lightbox with the ESC key
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && lightbox.style.display === 'flex') {
                closeLightbox();
            }
        });

        // Close lightbox if the user clicks outside the image (on the overlay)
        // The onclick="closeLightbox()" on the .lightbox div also handles this
        // but this JS listener is safer.
        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // -------------------------------------


</script>