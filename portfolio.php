<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <?php include 'app_top.php'; ?>
    <style>
  .masonry-section {
  width: 100%;
  padding: 20px 0;
  box-sizing: border-box;
  overflow: hidden;
}

.masonry-row {
  display: flex;
  gap: 20px;
  justify-content: center;
}

.masonry-column {
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex-shrink: 0;
}

.masonry-box {
  position: relative;
  width: 300px;
  border-radius: 15px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.masonry-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: opacity 0.3s ease;
}

.masonry-box.tall {
  height: 450px;
}

.masonry-box.short {
  height: 300px;
}

/* Button style */
.masonry-btn {
  position: absolute;
  bottom: 15px;
  right: 15px;
  background: #ffaf00;
  color: #fff;
  padding: 8px 16px;
  border-radius: 8px;
  text-decoration: none;
  font-size: 14px;
  opacity: 0;
  transform: translateY(10px);
  transition: all 0.3s ease;
  font-weight: 500;
}

/* Hover effects */
.masonry-box:hover {
  transform: scale(1.03);
}

.masonry-box:hover img {
  opacity: 0.8;
}

.masonry-box:hover .masonry-btn {
  opacity: 1;
  transform: translateY(0);
}

/* Responsive design */
@media (max-width: 1200px) {
  .masonry-row {
    flex-wrap: wrap;
    justify-content: center;
  }
  .masonry-column {
    flex-basis: calc(50% - 20px);
  }
}

@media (max-width: 768px) {
  .masonry-column {
    flex-basis: 100%;
  }
  .masonry-box {
    width: 100%;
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
        <section class="abt-banner p-5 "   style="background-image:url(image/Behance-Banner.jpg);background-repeat:no-repeat;background-position:center center;background-size:cover; height:300px">
           
            <div class="container mt-5 pt-5 mb- pb-5">
                <div class="row">
                   
                </div>
            </div>

        </section>


        <!-- gallery section -->
        <section>
            <div class="py-5 bg-white">
                <div class="container py-5">
                    <div class="row mb-4">
                        <!-- Left Side Heading -->
                        <div class="col-md-6">
                            <div class="portfolio-heading char-anim">

                                LIVE IN A <span
                                    style="font-family: 'Times New Roman', serif; font-style: italic; color:#ffaf00;">World</span>
                                <br>
                                OF CREATIVE <br>DESIGNS
                            </div>
                        </div>
                        <!-- Right Side Small Heading -->
                        <div class="col-md-6 d-flex justify-content-md-end align-items-center">
                            <div class="portfolio-sub "><a href="#">Creative portfolio</a> </div>

                        </div>

                    </div>
                </div>
                <div class="container-fluid">

                    <!-- Masonry Grid -->
                    <div class="masonry-section">
                        <div class="masonry-row">
                            <!-- Column 1 -->
                            <div class="masonry-column">
                                <div class="masonry-box tall">
                                    <img src="image/Ayu-resize_.jpg" alt="">
                                    <a href="#" class="masonry-btn">Visit Now</a>
                                </div>
                                <div class="masonry-box short">
                                    <img src="image/Cavins-Butter.jpg" alt="">
                                    <a href="#" class="masonry-btn">Visit Now</a>
                                </div>
                            </div>

                            <!-- Column 2 -->
                            <div class="masonry-column">
                                <div class="masonry-box short">
                                    <img src="image/Cavin-Kart-This-Summer-Creative.jpg" alt="">
                                    <a href="#" class="masonry-btn">Visit Now</a>
                                </div>
                                <div class="masonry-box tall">
                                    <img src="image/Launch-Ads.png" alt="">
                                    <a href="#" class="masonry-btn">Visit Now</a>
                                </div>
                            </div>

                            <!-- Column 3 -->
                            <div class="masonry-column">
                                <div class="masonry-box tall">
                                    <img src="image/Artboard-2.jpg" alt="">
                                    <a href="#" class="masonry-btn">Visit Now</a>
                                </div>
                                <div class="masonry-box short">
                                    <img src="image/Racket-Frame-3.jpg" alt="">
                                    <a href="#" class="masonry-btn">Visit Now</a>
                                </div>
                            </div>

                            <!-- Column 4 -->
                            <div class="masonry-column">
                                <div class="masonry-box short">
                                    <img src="image/Frame.png" alt="">
                                    <a href="#" class="masonry-btn">Visit Now</a>
                                </div>
                                <div class="masonry-box tall">
                                    <img src="image/racket.jpg" alt="">
                                    <a href="#" class="masonry-btn">Visit Now</a>
                                </div>
                            </div>
                        </div>
                    </div>


                </div>

            </div>
        </section>






        <!-- service area end  -->
        <?php include 'app_footer2.php'; ?>
    </main>
    <!-- ================= MAIN CONTENT END ================= -->

    <!-- ================= FOOTER ================= -->

    <?php include 'app_bottom.php'; ?>

    <!-- ================= FOOTER END ================= -->

    <!-- Vendor JS -->

    <!-- Swiper Config -->


</body>

</html>