import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
function Faq() {
  return (
    <>
     <Navbar/> 
			<div class="page-title-area">
					<div class="breadcrumb-wrapper" style={{ backgroundImage: "url(../../../public/assets/img/page-title/page-title-bg.jpg)" }}>
						<div class="container">
							<div class="breadcrumb-content text-lg-start text-center">
								<h2 class="breadcrumb-title">faq</h2>
								<ul class="breadcumb-menu">
									<li><a href="index.html">Home</a></li>
									<li><a href="#">faq</a></li>
								</ul>
							
							</div>
						</div>

					</div>
				</div>
	

        <section class="faq-section pt-140 pb-95 pt-lg-100 pb-lg-55">
				<div class="container">
					<div class="row">
						<div class="col-lg-8">
							<div class="faq-que-list faq-style-5 mb-30 wow fadeInUp" data-wow-delay="0.1s">
								<div class="accordion accordion-one" id="accordion2">
									<div class="accordion-item">
										<h2 class="accordion-header" id="heading2s">
											<button class="accordion-button collapsed" type="button"
												data-bs-toggle="collapse" data-bs-target="#collapse2s"
												aria-expanded="false" aria-controls="collapse2s">
												What kinds of food do you have?
											</button>
										</h2>
										<div id="collapse2s" class="accordion-collapse collapse"
											aria-labelledby="heading2s" data-bs-parent="#accordion2">
											<div class="accordion-body">
												<p>My kitchen is stocked with fresh fruits, vegetables, grains, snacks,
													and a selection of frozen meals for convenience and variety.</p>
											</div>
										</div>
									</div>
									<div class="accordion-item">
										<h2 class="accordion-header" id="headingTwo2s">
											<button class="accordion-button collapsed" type="button"
												data-bs-toggle="collapse" data-bs-target="#collapseTwos"
												aria-expanded="false" aria-controls="collapseTwos">
												How to identify dog allergies?
											</button>
										</h2>
										<div id="collapseTwos" class="accordion-collapse collapse"
											aria-labelledby="headingTwo2s" data-bs-parent="#accordion2">
											<div class="accordion-body">
												<p>My kitchen is stocked with fresh fruits, vegetables, grains, snacks,
													and a selection of frozen meals for convenience and variety.</p>
											</div>
										</div>
									</div>
									<div class="accordion-item">
										<h2 class="accordion-header" id="headingThrees">
											<button class="accordion-button collapsed" type="button"
												data-bs-toggle="collapse" data-bs-target="#collapseThrees"
												aria-expanded="false" aria-controls="collapseThrees">
												How frequently should pets bathe?
											</button>
										</h2>
										<div id="collapseThrees" class="accordion-collapse collapse"
											aria-labelledby="headingThrees" data-bs-parent="#accordion2">
											<div class="accordion-body">
												<p>My kitchen is stocked with fresh fruits, vegetables, grains, snacks,
													and a selection of frozen meals for convenience and variety.</p>
											</div>
										</div>
									</div>
									<div class="accordion-item">
										<h2 class="accordion-header" id="headingFours">
											<button class="accordion-button collapsed" type="button"
												data-bs-toggle="collapse" data-bs-target="#collapseFours"
												aria-expanded="false" aria-controls="collapseFours">
												What types of pets do you treat?
											</button>
										</h2>
										<div id="collapseFours" class="accordion-collapse collapse"
											aria-labelledby="headingFours" data-bs-parent="#accordion2">
											<div class="accordion-body">
												<p>My kitchen is stocked with fresh fruits, vegetables, grains, snacks,
													and a selection of frozen meals for convenience and variety.</p>
											</div>
										</div>
									</div>
									<div class="accordion-item">
										<h2 class="accordion-header" id="headingFives">
											<button class="accordion-button collapsed" type="button"
												data-bs-toggle="collapse" data-bs-target="#collapseFives"
												aria-expanded="false" aria-controls="collapseFives">
												Do you provide boarding services?
											</button>
										</h2>
										<div id="collapseFives" class="accordion-collapse collapse"
											aria-labelledby="headingFives" data-bs-parent="#accordion2">
											<div class="accordion-body">
												<p>My kitchen is stocked with fresh fruits, vegetables, grains, snacks,
													and a selection of frozen meals for convenience and variety.</p>
											</div>
										</div>
									</div>
									<div class="accordion-item">
										<h2 class="accordion-header" id="headingSixes">
											<button class="accordion-button collapsed" type="button"
												data-bs-toggle="collapse" data-bs-target="#collapseSixes"
												aria-expanded="false" aria-controls="collapseSixes">
												Are there advantages to pet daycare?
											</button>
										</h2>
										<div id="collapseSixes" class="accordion-collapse collapse"
											aria-labelledby="headingSixes" data-bs-parent="#accordion2">
											<div class="accordion-body">
												<p>My kitchen is stocked with fresh fruits, vegetables, grains, snacks,
													and a selection of frozen meals for convenience and variety.</p>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div class="col-lg-4 ps-xxl-5">
							<div class="widget-contact black-bg mb-50 ms-xxl-5">
								<div class="content px-xxl-4">
									<h3 class="contact-title text-white mb-20">For Any Information,
										Call us.</h3>
									<a href="contact.html" class="ht-btn style-9">Send message</a>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

	<section class="theme-bg cta-section position-relative z-1 pt-100 pb-40">
				<img class="shape-1 position-absolute top-0 start-0" src="assets/img/shape/bg-shape-10.png" alt="shape"/>
				<div class="container">
					<div class="row align-items-center">
						<div class="col-lg-8">
							<div class="title-two text-lg-start text-center mb-30">
								<h2 class="title">Questions? We’re always here to assist.</h2>
							</div>
						</div>
						<div class="col-lg-4">
							<div class="right-btn text-lg-end text-center mb-30">
								<a href="contact.html" class="ht-btn style-17">contact us</a>
							</div>
						</div>
					</div>
				</div>
			</section>
      <Footer/>
      
    </>

)
}

export default Faq