<style>
  /* Overlay */
  .popup-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 99999;
  }

  /* Popup Box */
  .popup-box {
    background: #fff;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.35);
    width: 90%;
    max-width: 900px;
    position: relative;
    animation: fadeInUp 0.5s ease;
    box-shadow:
      rgba(240, 240, 240, 0.25) 0px 54px 55px,
      rgba(230, 230, 230, 0.12) 0px -12px 30px,
      rgba(245, 245, 245, 0.12) 0px 4px 6px,
      rgba(255, 255, 255, 0.17) 0px 12px 13px,
      rgba(224, 224, 224, 0.09) 0px -3px 5px;

  }

  /* Popup Content Layout */
  .popup-content {
    display: flex;
    flex-direction: row;
  }

  /* Left Image */
  .popup-left {
    flex: 1;
    min-width: 40%;
  }

  .popup-left img {
    width: 100%;
    height: 100%;
    border-radius: 20x;
    object-fit: cover;
  }

  /* Right Side - Form and Messages */
  .popup-right {
    flex: 1;
    padding: 25px 30px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    text-align: center;
  }

  /* Heading */
  .popup-title {
    font-size: 40px;
    font-weight: 800;
    line-height: 45px;
    text-transform: uppercase;
    color: #000;
    margin-bottom: 15px;
  }

  /* Key Message */
  .popup-desc {
    font-size: 24px;
    margin-bottom: 25px;
  }

  .highlight {
    color: #000;
    font-size: 50px;
    font-weight: bolder;
    text-transform: uppercase;
  }

  /* Form */
  #popupForm {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 15px;
  }

  #popupForm input {
    width: 80%;
    max-width: 400px;
    padding: 12px;
    border-radius: 8px;
    border: 1px solid #ccc;
    font-size: 15px;
  }

  #popupForm button {
    padding: 15px 30px;
    border: none;
    border-radius: 50px;
    background: #ffaf00;
    color: #fff;
    font-size: 15spx;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;

  }

  #popupForm button:hover {
    background: #000;

  }

  /* Bottom Note */
  .popup-note {
    margin-top: 15px;
    font-size: 24px;

  }

  /* Close Button */
  .close-btn {
    position: absolute;
    top: 10px;
    right: 10px;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    color: #000000;
    font-size: 28px;
    font-weight: bold;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }

  .close-btn:hover {
    transform: rotate(90deg) scale(1.15);
    box-shadow: 0 0 25px rgba(255, 175, 0, 0.8);
  }

  /* Animation */
  @keyframes fadeInUp {
    from {
      transform: translateY(40px);
      opacity: 0;
    }

    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  /* Responsive */
  @media (max-width: 768px) {
    .popup-content {
      flex-direction: column;
    }

    .popup-left {
      height: 200px;
    }

    .popup-right {
      padding: 20px;
    }

    .popup-title {
      font-size: 26px;
    }

    .highlight {
      font-size: 28px;
    }
  }
</style><!-- Popup Overlay -->
<div class="popup-overlay" id="popupOverlay">
  <div class="popup-box">
    <button class="close-btn" onclick="closePopup()">×</button>

    <div class="popup-content">
      <!-- Left: Image -->
      <div class="popup-left">
        <img src="image/abt/pop.png" alt="Promo Image">
      </div>

      <!-- Right: Form and Key Messages -->
      <div class="popup-right">
        <!-- Heading -->
        <h2 class="popup-title font-instrumentsans">Give Your Product Image</h2>

        <!-- Key Message -->
        <p class="popup-desc text-dark">Take Your Creatives In 7 Days!</p>

        <!-- Email Form -->
        <form id="popupForm">

          <input type="email" placeholder="Enter your email" required>
          <button type="submit">Share Details</button>
        </form>

        <!-- Bottom Note -->
        <p class="popup-note text-dark mt-4">Concept to Launch in <span class="highlight">7 </span>days</p>
      </div>
    </div>
  </div>
</div>
<script>
  // Move popup to body to avoid scrolling issues with GSAP transforms
  document.addEventListener("DOMContentLoaded", function () {
    document.body.appendChild(document.getElementById("popupOverlay"));
  });

  // Show popup after 10 seconds
  window.addEventListener("load", function () {
    setTimeout(() => {
      document.getElementById("popupOverlay").style.display = "flex";
    }, 10000);
  });

  // Close popup
  function closePopup() {
    document.getElementById("popupOverlay").style.display = "none";
  }
</script>