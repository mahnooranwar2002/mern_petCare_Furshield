import React from 'react'

import Navbar from './Navbar'
import Footer from './Footer'
import axios from "axios";
import { Link, Links, useNavigate } from "react-router-dom";

function Home() {
  return (
<>
<Navbar/>
		<main>
			<section class="theme-banner-five border-rad">
				<img class="card-shape img-fluid d-none d-xxl-inline-block" src="assets/img/hero/hero-shape-2.png"
					alt="shape"/>
				<img class="card-shape-2 img-fluid d-none d-xxl-inline-block" src="assets/img/hero/hero-shape-3.png"
					alt="shape"/>
				<div class="container-fluid px-lg-0">
					<div class="row align-items-center gx-lg-0">
						<div class="col-lg-6 pe-lg-0">
							<h1 class="main-title wow fadeInUp">Quality Service with Heart</h1>
							<p class="hero-description me-xxl-5 pe-xxl-5 wow fadeInUp" data-wow-delay="0.1s">Provide a
								happy, healthy life for your pet by focusing their well-being comfort.</p>

							<div class="d-md-flex align-items-center mb-70 mb-lg-50  wow fadeInUp"
								data-wow-delay="0.4s">
								<a   class="ht-btn bstyle me-xxl-4"><Link to={"/contact"} className='text-white'>Get in touch</Link></a>
								<a href="#" class="ht-btn bstyle-2 d-none d-xl-inline-block">
									<Link to={"/adoption"} className='text-black'>make appointment</Link>
									<span class="btn-icon"><img src="assets/img/icon/arrow-5.svg"
											alt="arrow"/></span></a>
							</div>
						

						</div>
						<div class="col-lg-6 d-flex justify-content-lg-end">
							<div class="hero-img position-relative d-inline-block">
								<img class="main-img" src="assets/img/hero/hero-img-9.png" alt="Hero"/>
							</div>
						</div>
					</div>
				</div>
			</section>

				<section class="about-section border-rad space-20 mt-20 mb-20 pt-180 pb-120 pt-lg-60 pb-lg-10"
				data-bg-color="#E7D8FF">
				<div class="container custom-container">
					<div class="row align-items-center">
						<div class="col-lg-6 mb-45">
							<div class="img-wrapper-eight pe-xxl-5 me-xxl-4 position-relative">
								<img class="main-img img-fluid" src="/images/media-50.webp" alt="About"/>
								<div class="float-content-5 jump d-none d-md-inline-block">
									<img class="img-shape-2 position-relative img-fluid"
										src="assets/img/shape/shape-27.png" alt="shape"/>
									<div class="call-box d-flex align-items-center position-absolute">
										<div class="icon">
											<img src="assets/img/icon/icon-5.svg" alt="icon"/>
										</div>
										<div class="call-content">
											<h4 class="call-title">Call Us Anytime</h4>
											<h4 class="call-number"><a href="#">+86-085-550-1539</a></h4>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div class="col-lg-6 ps-xxl-4 wow fadeInRight mb-45">
							<div class="title-two mb-20">
								<h2 class="title">Trusted provider of pet care</h2>
								<p>The top agency offering exceptional services to cater to every aspect of your pet’s
									care and comfort.</p>
							</div>
							<div class="faq-que-list faq-style-3 mb-90">
								<div class="accordion accordion-one" id="accordion5">
									<div class="accordion-item">
										<h2 class="accordion-header" id="heading5s">
											<button class="accordion-button collapsed" type="button"
												data-bs-toggle="collapse" data-bs-target="#collapse5s"
												aria-expanded="false" aria-controls="collapse5s">
												Who We Are
											</button>
										</h2>
										<div id="collapse5s" class="accordion-collapse collapse"
											aria-labelledby="heading5s" data-bs-parent="#accordion5">
											<div class="accordion-body">
												<p>We are passionate pet caregivers, providing love, safety, and expert
													care to ensure your pets stay happy, healthy, and comfortable.</p>
											</div>
										</div>
									</div>
									<div class="accordion-item">
										<h2 class="accordion-header" id="headingTwo5s">
											<button class="accordion-button collapsed" type="button"
												data-bs-toggle="collapse" data-bs-target="#collapseTwo5s"
												aria-expanded="false" aria-controls="collapseTwo5s">
												Customize Attention & care
											</button>
										</h2>
										<div id="collapseTwo5s" class="accordion-collapse collapse"
											aria-labelledby="headingTwo5s" data-bs-parent="#accordion5">
											<div class="accordion-body">
												<p>We are passionate pet caregivers, providing love, safety, and expert
													care to ensure your pets stay happy, healthy, and comfortable.</p>
											</div>
										</div>
									</div>
								</div>
							</div>

							<a class="ht-btn style-13" href="about.html">more About Us <span class="btn-icon"><img
										src="assets/img/icon/arrow-8.svg" alt="arrow"/></span></a>
						</div>
					</div>
					<div class="mt-65 row row-cols-lg-3 row-cols-md-3 row-cols-1">
						<div class="col">
							<div class="counter-wrap-4 text-md-start text-center">
								<h3 class="number"><span class="counter">15</span>+</h3>
								<p class="counter-title">Years of experience</p>
							</div>
						</div>
						<div class="col d-md-flex justify-content-center text-center">
							<div class="counter-wrap-4">
								<h3 class="number"><span class="counter">75</span>k+</h3>
								<p class="counter-title">Adopted Animals</p>
							</div>
						</div>
						<div class="col d-md-flex justify-content-md-end justify-content-center">
							<div class="counter-wrap-4">
								<h3 class="number"><span class="counter">150</span>+</h3>
								<p class="counter-title">Total Professional Experts</p>
							</div>
						</div>
					</div>
				</div>
			</section>	


<div class="cta-section theme-bg space-20 mb-20 border-rad pt-85 pb-55">
				<div class="container custom-container">
					<div class="row align-items-center ">
						<div class="col-md-7">
							<div class="title-two text-md-start text-center mb-30">
								<h2 class="title">Questions? We’re always here to assist.</h2>
							</div>
						</div>
						<div class="col-md-5">
							<div class="right-btn text-center text-md-end mb-30">
								<a class="ht-btn style-15" href="contact.html">Book now <span class="btn-icon"><img
											src="assets/img/icon/arrow-8.svg" alt="arrow"/></span></a>
							</div>
						</div>
					</div>
				</div>
			</div>
		</main>
		
			<section class="about-section pt-140 pb-95 pt-lg-100 pb-lg-15">
				<div class="container">
					<div class="row justify-content-between">
						<div class="col-lg-6">
							<div class="img-wrapper-six mb-45">
								<div class="main-img-1">
									<img class="img-fluid" src="/images/media-36.webp" alt="media"/>
								</div>
								<div class="main-img-2 d-none d-md-inline-block">
									<img src="/images/media-37.webp" alt="media"/>
								</div>
								
							</div>
						</div>
						<div class="col-lg-6 ps-xxl-5">
							<div class="ps-xxl-5 mb-45">
								<div class="title-one mb-45">
									<h2 class="title">Reliable pet care provider</h2>
									<p>The top agency offering exceptional services to cater to every aspect of your
										pet’s
										care and comfort.</p>
								</div>

								<div class="counter-list mb-60">
									<div class="counter-wrap-1 d-md-flex align-items-center mb-50">
										<h3 class="number"><span class="counter">98</span>%</h3>
										<p class="counter-title">Customer satisfaction</p>
									</div>
									<div class="counter-wrap-1 d-md-flex align-items-center mb-50">
										<h3 class="number"><span class="counter">7</span>k+</h3>
										<p class="counter-title">Adopted Pets</p>
									</div>
								</div>

								<a class="ht-btn style-4" href="about.html">About Us</a>
							</div>
						</div>
					</div>
				</div>
			</section>
			
      <section class="team-section position-relative z-1 pt-140 pt-lg-80 pb-95 pb-lg-55" style={{backgroundColor:"#EAEAFF"}}>
				<img class="shape-1 position-absolute top-0 start-0" src="assets/img/shape/bg-shape-2.png" alt="shape"/>
				<img class="shape-2 position-absolute z-1 bottom-0" src="assets/img/shape/bg-shape-9.png" alt="shape"/>
				<div class="container custom-container">
					<div class="d-md-flex align-items-center justify-content-between text-center mb-40">
						<div class="title-two mb-30">
							<h2 class="title wow fadeInLeft">Meet Our Experts</h2>
						</div>
						<div class="right-btn mb-30">
							<a class="ht-btn style-4 wow fadeInRight" href="team.html">see all members</a>
						</div>
					</div>
					<div class="row align-items-center justify-content-center">
						<div class="col-xl-3 col-md-6">
							<div class="team-wrap-2 wow fadeInUp">
								<div class="team-thumb">
									<img class="img-fluid" src="images/team-5.webp" alt="team"/>
									<div class="team-social">
										<a href="#"><i class="bi bi-twitter"></i></a>
										<a href="#"><i class="bi bi-instagram"></i></a>
										<a href="#"><i class="bi bi-facebook"></i></a>
									</div>
								</div>
								<div class="content">
									<h4 class="name"><a href="team-details.html">Rashed kabir</a></h4>
									<p class="designation">Founder of CreativeGigs</p>
								</div>
								<img class="bg-shape" src="assets/img/shape/shape-28.png" alt="shape"/>
							</div>
						</div>
						<div class="col-xl-3 col-md-6">
							<div class="team-wrap-2 wow fadeInUp" data-wow-delay="0.1s">
								<div class="team-thumb">
									<img class="img-fluid" src="images/team-5.webp" alt="team"/>
									<div class="team-social">
										<a href="#"><i class="bi bi-twitter"></i></a>
										<a href="#"><i class="bi bi-instagram"></i></a>
										<a href="#"><i class="bi bi-facebook"></i></a>
									</div>
								</div>
								<div class="content">
									<h4 class="name"><a href="team-details.html">Rohim Khan</a></h4>
									<p class="designation">Veterinarian</p>
								</div>
								<img class="bg-shape" src="images/team-5.webp" alt="shape"/>
							</div>
						</div>
						<div class="col-xl-3 col-md-6">
							<div class="team-wrap-2 wow fadeInUp" data-wow-delay="0.2s">
								<div class="team-thumb">
									<img class="img-fluid" src="images/team-5.webp" alt="team"/>
									<div class="team-social">
										<a href="#"><i class="bi bi-twitter"></i></a>
										<a href="#"><i class="bi bi-instagram"></i></a>
										<a href="#"><i class="bi bi-facebook"></i></a>
									</div>
								</div>
								<div class="content">
									<h4 class="name"><a href="team-details.html">Mahmud</a></h4>
									<p class="designation">Training Manager</p>
								</div>
								<img class="bg-shape" src="assets/img/shape/shape-28.png" alt="shape"/>
							</div>
						</div>
						<div class="col-xl-3 col-md-6">
							<div class="team-wrap-2 wow fadeInUp" data-wow-delay="0.2s">
								<div class="team-thumb">
									<img class="img-fluid" src="images/team-5.webp" alt="team"/>
									<div class="team-social">
										<a href="#"><i class="bi bi-twitter"></i></a>
										<a href="#"><i class="bi bi-instagram"></i></a>
										<a href="#"><i class="bi bi-facebook"></i></a>
									</div>
								</div>
								<div class="content">
									<h4 class="name"><a href="team-details.html">Ronathan</a></h4>
									<p class="designation">Professional Care Tacker</p>
								</div>
								<img class="bg-shape" src="assets/img/shape/shape-28.png" alt="shape"/>
							</div>
						</div>
					</div>
				</div>
			</section>
				<section class="chose-us-section pt-140 pt-lg-30 pb-95 pb-lg-15">
				<div class="container">
					<div class="row align-items-center justify-content-lg-between justify-content-center">
						<div class="col-lg-6 mb-45 fadeInUp">
							<div class="pe-xxl-5 me-xxl-2">
								<div class="title-two mb-45 pe-xxl-4">
									<h2 class="title">Why trust Petzo
										for pets</h2>
									<p>Petzo guarantees a safe and loving environment, ensuring your
										pet thrives under expert care.</p>
								</div>
								<div class="row row-cols-md-2 row-cols-1 mb-1">
									<div class="col d-flex justify-content-xl-start justify-content-center">
										<div class="feature-wrap-4">
											<div class="icon">
												<img src="assets/img/icon/icon-10.svg" alt="icon"/>
											</div>
											<h4 class="feature-title">Expert Team</h4>
											<p class="description">Trusted experts offering top-notch pet care services.
											</p>
										</div>
									</div>
									<div class="col d-flex justify-content-xl-end justify-content-center">
										<div class="feature-wrap-4">
											<div class="icon">
												<img src="assets/img/icon/icon-11.svg" alt="icon"/>
											</div>
											<h4 class="feature-title">Support 24/7</h4>
											<p class="description">Trusted experts offering top-notch pet care services.
											</p>
										</div>
									</div>
								</div>

								<a class="ht-btn style-16" href="about.html">explore all details</a>
							</div>
						</div>
						<div class="col-xxl-5 col-lg-6 fadeInUp">
							<div class="img-wrapper-seven text-lg-end text-center mb-45">
								<div class="main-img-1">
									<img class="img-fluid" src="images/media-39.webp" alt="media"/>
								</div>
								<div class="main-img-2 d-none d-xl-inline-block">
									<img src="images/media-40.webp" alt="shape"/>
								
								</div>
								
							</div>
						</div>
					</div>
				</div>
			</section>
<Footer/>

</> 
 )
}

export default Home