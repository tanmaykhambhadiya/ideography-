<style>
/* Outer container: completely transparent and invisible */
.header-area {
  position: fixed;
  top: 25px;
  left: 50%;
  transform: translateX(-50%);
  width: 95%;
  max-width: 1300px;
  z-index: 1030 !important;
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  pointer-events: none; /* Let clicks pass through empty spaces between capsules */
  transition: transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1), opacity 0.4s ease;
}

.header-area.header-hidden {
  transform: translate(-50%, -150%);
  opacity: 0;
}

/* Reactivate pointer events for inner elements */
.header-area__inner > div {
  pointer-events: auto;
}

/* Spread inner elements */
.header-area__inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

/* Glassmorphism Capsule styles for the individual inner components */
.header-area .header__logo,
.header-area .header__nav {
  background: rgba(15, 15, 15, 0.65) !important;
  backdrop-filter: blur(16px) !important;
  -webkit-backdrop-filter: blur(16px) !important;
  border: 1px solid rgba(255, 255, 255, 0.08) !important;
  border-radius: 50px !important;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.4) !important;
}

/* Ensure padding and layout of inner capsules */
.header-area .header__logo {
  padding: 12px 30px !important; /* Increased from 8px for slightly taller pill */
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 !important;
}

.header-area .header__logo img {
  padding: 5px 0px;
}

.header-area .header__nav {
  padding: 10px 30px !important; /* Increased from 5px for slightly taller pill */
  margin: 0 !important;
}

/* Ensure CTA button wrapper doesn't get pill style, rely on the inner rr-btn */
.header-area .header__button {
  background: transparent !important;
  backdrop-filter: none !important;
  border: none !important;
  box-shadow: none !important;
  margin: 0 !important;
}

.header-area .rr-btn {
  border-radius: 30px !important;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

/* Nav Hover effects */
.header-area .main-menu > ul > li > a {
  position: relative;
  transition: all 0.3s ease;
  padding: 10px 20px !important; 
  border-radius: 30px;
  display: inline-block;
}

.header-area .main-menu > ul > li > a:hover {
  background: rgba(255, 255, 255, 0.08);
  transform: scale(1.05);
}

/* Dropdown capsule adjustments */
.header-area .main-menu .dropdown-menu {
  border-radius: 20px;
  background: rgba(15, 15, 15, 0.95);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.5);
  margin-top: 20px; 
  padding: 10px;
}

.header-area .main-menu .dropdown-item {
  border-radius: 12px;
  transition: background 0.3s ease, padding-left 0.3s ease;
  margin-bottom: 5px;
}
.header-area .main-menu .dropdown-item:last-child {
  margin-bottom: 0;
}
.header-area .main-menu .dropdown-item:hover {
  background: rgba(255, 255, 255, 0.1);
  padding-left: 22px; 
}

/* Responsive adjustments */
@media (max-width: 991px) {
  .header-area {
    width: 95%;
    top: 15px;
  }
}
</style>
<header class="header-area">
  <div class="header-main">
    <div class="container large">
      <div class="header-area__inner">
        <!-- Logo -->
        <div class="header__logo">
          <a href="index.php">
            <img src="image/clients/logo.png" class="normal-logo" alt="Site Logo">
          </a>
        </div>

        <!-- Navigation -->
        <?php include 'navbar.php'; ?>

        <!-- Button -->
        <div class="header__button">
          <a href="tel:+91 9555761953" class="rr-btn bg-white hover-bg-theme">
            <span class="btn-wrap">
              <span class="text-one">Let’s Talk</span>
              <span class="text-two">Let’s Talk</span>
            </span>
          </a>
        </div>

        <!-- Mobile Menu Icon -->
        <div class="header__navicon d-xl-none">
          <button class="side-toggle"><i class="fa-solid fa-bars"></i></button>
        </div>
      </div>
    </div>
  </div>
</header>

<script>
document.addEventListener("DOMContentLoaded", function() {
  let lastScrollY = window.scrollY;
  const header = document.querySelector('.header-area');

  window.addEventListener("scroll", () => {
    // Only hide if we scrolled down past 100px
    if (window.scrollY > 100) {
      if (window.scrollY > lastScrollY) {
        // Scrolling down
        header.classList.add("header-hidden");
      } else {
        // Scrolling up
        header.classList.remove("header-hidden");
      }
    } else {
      // Top of page
      header.classList.remove("header-hidden");
    }
    lastScrollY = window.scrollY;
  });
});
</script>
