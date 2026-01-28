import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import keyinsi1 from "../assets/images/businessv/businessownercapitalimg1.webp";
import keyinsi2 from "../assets/images/businessv/businessownercapitalimg2.webp";
import keyinsi3 from "../assets/images/businessv/businessownercapitalimg3.webp";

import branddigonalarw from "../assets/images/investbank/rightdarkarw.svg";
import brandleftarw from "../assets/images/home/brand-left-arw.svg";
import brandrightarw from "../assets/images/home/brand-right-arw.svg";

const data = [
  {
    image: keyinsi1,
    categ: "Advisor to the Company",
    title: "FEMA / RBI Approvals for Complex Cross-Border Transaction",
    description: "Assisted a leading conglomerate in obtaining regulatory approval from RBI for further investment of USD 50 MN+ in a foreign subsidiary, including creation of charge over current assets and pledge of shares for fund-based facilities.",
  },
  {
    image: keyinsi2,
    categ: "Sole Growth Banker to the Company",
    title: "Growth Banking: Our Strategic and Management Consultancy Offering",
    description: "Deep engagement with a leading industrial retail chain, driving operational improvement, product innovation, and modern sales channel expansion for sustainable value creation.",
  },
  {
    image: keyinsi3,
    categ: "Fueling Consumer Growth",
    title: "Consumer & Trade",
    description: "FMCG, retail, D2C, and distribution-focused strategies across Tier II–III and metro markets, with expertise in capital structuring and private equity.",
  }
];

export default function BusinessOwnerlandpagecoverage () {
  return (
    <section className="insights-wrapper topgap100 bottomgap100">
      <div className="cust-container">
        <h2 className="common-sec-title mt-2">Glimpses of Our Value Added Services</h2>
        <span class="comon-desc">Glimpses of Our Value Added Services</span>

        <Swiper
          loop={true}
          loopAdditionalSlides={2}
          modules={[Navigation, Pagination, Autoplay]}
          slidesPerView={3}
          slidesPerGroup={1}
          spaceBetween={24}
          watchSlidesProgress
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          navigation={{
            nextEl: ".swiper-next",
            prevEl: ".swiper-prev",
          }}
          pagination={{
            type: "fraction",
            el: ".swiper-fraction",
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
              spaceBetween: 8,
              loop: true
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 20,
              loop: true
            },
            1025: {
              slidesPerView: 3,
              spaceBetween: 24,
              loop: false
            },
          }}
          onSlideChange={(swiper) => {
            const total = swiper.slides.length;
            const current = swiper.realIndex + 1;
            const progress = (current / total) * 100;

            const bar = document.querySelector(".swiper-progress span");
            if (bar) bar.style.width = `${progress}%`;
          }}
          onSwiper={(swiper) => {
            const bar = document.querySelector(".swiper-progress span");
            if (bar) {
              bar.style.width = `${(1 / swiper.slides.length) * 100}%`;
            }
          }}
          className="insights-swiper"
        >
          {data.map((item, i) => (
            <SwiperSlide key={i}>
              <article className="insight-card investbank-insgihtcard">
                <div className="image-wrap">
                  <img src={item.image} alt={item.title} />
                  <span>{item.categ}</span>
                </div>

                <div className="card-content">
                  {/* <span className="date">{item.date}</span> */}
                  <h4 className="title">{item.title}</h4>
                  <p className="description">{item.description}</p>

                  <a href="#" className="learn-more">
                    Indian Public Offering
                  </a>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Controls */}
        <div className="swiper-controls">
          <div className="swiper-fraction d-none"></div>

          <div className="swiper-progress d-none">
            <span />
          </div>

          <div className="nav-buttons" style={{width:"100%", justifyContent:"center"}}>
            <button className="swiper-prev"><img src={brandleftarw} /></button>
            <button className="swiper-next"><img src={brandrightarw} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
