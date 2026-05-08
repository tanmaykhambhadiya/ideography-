<!DOCTYPE html>
<html lang="en">

<head>
  <?php include 'app_top.php'; ?>
  <meta charset="UTF-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Contact Form with Video Background</title>

  <style>
    /* ==========================================================
       GENERAL PAGE STYLING
    ========================================================== */
    body,
    input,
    textarea,
    select,
    button {
      font-family: var(--font_instrumentsans);
      color: #fff;
    }

    /* ================= MAIN CONTAINER ================= */
    .main-container {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 100px;
      min-height: 100vh;
      overflow: hidden;
    }

    /* 🎥 Background Video */
    .main-container video.bg-video {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      z-index: 0;
    }

    /* Overlay for better text contrast */
    .main-container::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(14, 10, 10, 0.4));
      z-index: 1;
    }

    /* ================= FORM WRAPPER ================= */
    .form-wrapper-two-col {
      position: relative;
      z-index: 2;
      width: 100%;
      max-width: 700px;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.25);
      border-radius: 16px;
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.4);
      margin-top: 40px;
      padding: 3rem;
    }

    /* ================= FORM HEADER ================= */
    .form-header {
      text-align: center;
      margin-bottom: 2rem;
    }

    .form-title {
      font-size: 2.2rem;
      text-transform: uppercase;
      font-weight: 700;
      margin-bottom: 0.5rem;
      color: #fff;
    }

    .form-description {
      text-align: center;
      font-weight: 300;
      font-size: 1rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: rgba(255, 255, 255, 0.7);
    }

    /* ================= INPUTS & FIELDS ================= */
    .form-label {
      display: block;
      font-size: 0.9rem;
      color: #fff;
      margin-bottom: 0.6rem;
    }

    .form-group {
      margin-bottom: 0.6rem;
    }

    .form-input,
    .form-textarea,
    .form-select {
      width: 100%;
      background: transparent !important;
      border: 1px solid rgba(255, 255, 255, 0.25);
      padding: 0.9rem 1rem;
      border-radius: 6px;
      font-size: 1rem;
      color: #fff;
      outline: none;
      transition: all 0.3s ease;
    }

    .form-input::placeholder,
    .form-textarea::placeholder {
      color: rgba(255, 255, 255, 0.6);
    }

    .form-input:focus,
    .form-textarea:focus,
    .form-select:focus {
      border-color: #ffaf00;
      box-shadow: 0 0 8px rgba(255, 175, 0, 0.6);
    }

    /* ================= GRID LAYOUT ================= */
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
      margin-bottom: 1rem;
    }

    @media (max-width: 768px) {
      .form-row {
        grid-template-columns: 1fr;
      }
    }

    /* ================= CONSENT & CHECKBOX ================= */
    .consent-group {
      display: flex;
      align-items: center;
      margin-bottom: 1rem;
    }

    .form-checkbox {
      accent-color: #ffaf00;
      transform: scale(1.2);
    }

    .consent-label {
      margin-left: 0.5rem;
      color: #fff;
      font-size: 0.9rem;
    }

    /* ================= BUTTON ================= */
    .button-wrapper {
      display: flex;
      margin-top: 30px;
      justify-content: center;
    }

    .submit-btn {
      width: 270px;
      border-radius: 50px;
      background: #ffaf00;
      padding: 1rem 1.5rem;
      font-weight: 600;
      color: #fff;
      border: none;
      cursor: pointer;
      transition: all 0.3s ease;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .submit-btn:hover {
      background: #000;
    }

    /* ================= RESPONSIVE ================= */
    @media (max-width: 640px) {
      .main-container {
        padding: 2rem 1rem;
      }

      .form-wrapper-two-col {
        padding: 2rem 1.5rem;
      }

      .form-title {
        font-size: 1.6rem;
      }
    }
  </style>
</head>

<body class="body-wrapper dark body-digital-agency font-heading-instrumentsans-medium">

  <!-- ================= HEADER ================= -->
  <?php include 'header.php'; ?>
  <!-- ================= HEADER END ================= -->

  <!-- ================= MAIN CONTENT ================= -->
  <main>
    <div class="main-container">

      <!-- 🎥 Background Video -->
      <video autoplay muted loop playsinline preload="metadata" poster="image/vi.jpg" class="bg-video">
        <source src="image/video.mp4" type="video/mp4">
        Your browser does not support the video tag.
      </video>

      <!-- 💬 Contact Form -->
      <div class="form-wrapper-two-col">

        <form action="https://formbold.com/s/FORM_ID" method="POST" enctype="multipart/form-data">

          <!-- Row 1 -->
          <div class="form-row">
            <div class="form-group">
              <label for="fullname" class="form-label">Full Name*</label>
              <input type="text" name="fullname" id="fullname" class="form-input" required />
            </div>
            <div class="form-group">
              <label for="email" class="form-label">Email Address*</label>
              <input type="email" name="email" id="email" class="form-input" required />
            </div>
          </div>

          <!-- Row 2 -->
          <div class="form-row">
            <div class="form-group">
              <label for="phone" class="form-label">Phone Number (Optional)</label>
              <input type="text" name="phone" id="phone" class="form-input" />
            </div>
            <div class="form-group">
              <label for="company" class="form-label">Company / Institution (Optional)</label>
              <input type="text" name="company" id="company" class="form-input" />
            </div>
          </div>

          <!-- Subject -->
          <div class="form-group">
            <label for="subject" class="form-label">Subject / Topic*</label>
            <input type="text" name="subject" id="subject" class="form-input" required />
          </div>

          <!-- Message -->
          <div class="form-group">
            <label for="message" class="form-label">Message / Question*</label>
            <textarea name="message" id="message" rows="3" class="form-textarea" required></textarea>
          </div>

          <!-- File Upload -->
          <div class="form-group">
            <label for="attachment" class="form-label">Attachment (Optional)</label>
            <input type="file" name="attachment" id="attachment" accept=".jpg,.jpeg,.png,.pdf,.docx" class="form-input" />
          </div>

          <!-- Consent -->
          <div class="consent-group">
            <input type="checkbox" id="consentCheckbox" class="form-checkbox" required />
            <label for="consentCheckbox" class="consent-label">
              I agree to be contacted regarding my inquiry.
            </label>
          </div>

          <!-- Submit -->
          <div class="button-wrapper">
            <button type="submit" class="submit-btn">Submit Inquiry</button>
          </div>

        </form>
      </div>
    </div>

    <?php include 'app_footer2.php'; ?>
  </main>
  <!-- ================= MAIN CONTENT END ================= -->

  <!-- ================= FOOTER SCRIPTS ================= -->
  <script src="js/jquery-3.7.1.min.js"></script>
  <script src="js/bootstrap.bundle.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/swiper@10/swiper-bundle.min.js"></script>
  <script src="js/jquery.meanmenu.min.js"></script>
  <script src="js/main.js"></script>

</body>

</html>
