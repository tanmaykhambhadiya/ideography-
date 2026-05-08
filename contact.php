<!DOCTYPE html>
<html lang="en">

<head>
    <?php include 'app_top.php'; ?>
    <meta charset="UTF-8">


    <style>
        /* ================= BASE ================= */
        body,
        input,
        textarea,
        select,
        button {
            font-family: var(--font_instrumentsans);
            color: #fff;
        }

         body{
            background-image:
                linear-gradient(rgba(0, 0, 0, 0.87), rgba(14, 10, 10, 0.3)),
                url('image/bg-contact.jpg');
            background-size:cover;
            background-repeat: no-repeat;
            /* evenly spaced repetition */
           
           
        }


        /* ================= MAIN CONTAINER ================= */
        .main-container {

            display: flex;
            align-items: center;
            justify-content: center;
            padding: 100px;
            min-height: 100vh;
            position: relative;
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
            padding: 3rem;
        }

        /* ================= HEADINGS ================= */
        .form-title {


            font-weight: 700;

            margin-bottom: 0.5rem;
            color: #fff;
        }

        .form-description {

            font-weight: 300;
            font-size: 16px;
            color: rgba(255, 255, 255, 0.7);
            margin-bottom: 2rem;
        }

        /* ================= INPUTS ================= */
        .form-label {
            display: block;
            font-size: 0.9rem;
            color: #fff;
            margin-bottom: 0.6rem;
        }

        .form-input,
        .form-textarea {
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
        .form-textarea:focus {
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

        /* ================= CONSENT & BUTTON ================= */
        .consent-group {
            display: flex;
            align-items: center;
            margin-bottom: 1.2rem;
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

        .button-wrapper {
            display: flex;
            justify-content: center;
            margin-top: 30px;
        }

        .submit-btn {
            width: 280px;
            border-radius: 50px;
            background: #ffaf00;
            padding: 1.2rem 1.2rem;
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

        /* ================= CONTACT INFO ================= */
        .contact-info-title {
            color: #ffaf00;
            font-weight: 600;
            margin-bottom: 4px;
        }

        .address-line {
            display: flex;
            align-items: flex-start;
            margin-top: 25px;
        }

        .icon {
            width: 45px;
            height: 45px;
            background: white;
            border-radius: 50%;
            padding: 10px;
            margin-right: 15px;
        }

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



    <?php include 'header.php'; ?>
    <!-- ================= HEADER END ================= -->

    <!-- ================= CONTACT PAGE ================= -->

    <section class="service-area mt-5">
        <div class="container large">
            <div class="service-area-inner section-spacing">
                <div class="section-header">
                    <div class="section-title-wrapper fade-anim">
                        <div class="title-wrapper">
                            <h2 class="service-heading  char-anim text-center">Contact Us
                            </h2>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>
    <div class="main-container">
        <div class="container">
            <div class="row align-items-center g-5">

                <!-- LEFT COLUMN -->
                <div class="col-lg-5">
                    <h2 class="form-title text-white char-anim text-start pb-5">Let’s Connect</h2>
                    <p class="text-white pb-5 fade-anim">
                        We’re excited to hear your ideas! Whether you’re looking for a new website, branding strategy,
                        or digital marketing support — our team is ready to bring your vision to life.
                    </p>

                    <div class="address-line fade-anim">
                        <img src="image/map.png" alt="Location" class="icon">
                        <div>
                            <div class="contact-info-title">Address</div>
                            <div class="text-white">1002 West 5th Ave, Alaska, New York, 55060</div>
                        </div>
                    </div>

                    <div class="address-line fade-anim">
                        <img src="image/phone-call.png" alt="Phone" class="icon">
                        <div>
                            <div class="contact-info-title">Phone</div>
                            <a href="tel:+919555761953" class="text-white text-decoration-none">+91 95557 61953</a>
                        </div>
                    </div>

                    <div class="address-line fade-anim">
                        <img src="image/email.png" alt="Mail" class="icon">
                        <div>
                            <div class="contact-info-title">Email</div>
                            <a href="mailto:contactemail@gmail.com"
                                class="text-white text-decoration-none">contactemail@gmail.com</a>
                        </div>
                    </div>
                </div>

                <!-- RIGHT COLUMN (FORM) -->
                <div class="col-lg-7">
                    <div class="form-wrapper-two-col fade-anim">
                        <form action="https://formbold.com/s/FORM_ID" method="POST" enctype="multipart/form-data">

                            <div class="form-row fade-anim">
                                <div class="form-group">
                                    <label class="form-label">Full Name*</label>
                                    <input type="text" name="fullname" class="form-input" required>
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Email Address*</label>
                                    <input type="email" name="email" class="form-input" required>
                                </div>
                            </div>

                            <div class="form-row fade-anim">
                                <div class="form-group">
                                    <label class="form-label">Phone Number</label>
                                    <input type="text" name="phone" class="form-input">
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Company / Institution</label>
                                    <input type="text" name="company" class="form-input">
                                </div>
                            </div>

                            <div class="form-group mt-2 fade-anim">
                                <label class="form-label">Subject / Topic*</label>
                                <input type="text" name="subject" class="form-input" required>
                            </div>

                            <div class="form-group mt-4 fade-anim">
                                <label class="form-label">Message / Question*</label>
                                <textarea name="message" rows="3" class="form-textarea" required></textarea>
                            </div>

                            <div class="button-wrapper fade-anim">
                                <button type="submit" class="submit-btn">Submit Inquiry</button>
                            </div>
                        </form>
                    </div>
                </div>

            </div>
        </div>
    </div>

    <?php include 'app_footer2.php'; ?>
    <?php include 'app_bottom.php'; ?>


</body>

</html>