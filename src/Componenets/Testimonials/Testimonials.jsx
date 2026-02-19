import { ArrowLeft, ArrowRight } from "lucide-react";
import React, { useRef } from "react";
import { inh, tat1, testimanials1, TestimanialsOneImg } from "../../assets";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const testimonialsData = [
  {
    id: 1,
    image: inh,
    description:
      "Elite Publication transformed my publishing experience with their expert guidance. Their team helped me select the perfect journal and provided detailed editorial feedback to enhance my manuscript. From formatting to submission, every step was seamless and professional. Their deep understanding of academic standards ensured my paper met journal requirements, leading to faster acceptance. The editorial team refined my arguments, improved clarity, and offered insights into the peer-review process, helping me address reviewer comments effectively. Their transparent communication kept me informed throughout. Elite Publication’s commitment to quality and personalized support sets them apart. I highly recommend their services to researchers seeking a reliable publishing partner. Their expertise made my publication journey stress-free and successful, ensuring my work reached the right audience with maximum impact.",
    authorImage: tat1,
    authorName: "Dr. Albert Flores",
    authorTitle: "Lecturer, Department of Social Sciences",
  },
  {
    id: 2,
    image: inh,
    description:
      "Working with Elite Publication was a game-changer for my research career. Their team offered exceptional support, from manuscript preparation to journal submission. Their thorough editorial feedback strengthened my paper, ensuring it met high academic standards. They guided me in choosing a journal aligned with my research, boosting acceptance chances. The process was smooth, with clear communication at every step. Their expertise in formatting and citation styles saved me time, while their advice on handling reviewer feedback improved my manuscript’s quality. Elite Publication’s attention to detail and dedication to excellence made publishing rewarding. I was impressed by their ability to navigate complex submission guidelines effortlessly. For academics seeking a stress-free publishing experience, I recommend Elite Publication as a trusted partner to share their work globally.",
    authorImage: TestimanialsOneImg,
    authorName: "Dr. Jane Smith",
    authorTitle: "Professor, Department of Biology",
  },
  {
    id: 3,
    image: inh,
    description:
      "Elite Publication exceeded expectations during my publication journey. Their team provided personalized support, making the process efficient and stress-free. Their insightful editorial feedback enhanced my manuscript’s clarity and impact, while their journal selection advice ensured maximum visibility. They anticipated challenges, addressing them proactively, and their knowledge of formatting and journal guidelines saved me significant effort. Their guidance on navigating peer-review was invaluable, helping me respond to reviewer comments effectively. Elite Publication’s transparent communication kept me updated at every stage. Their professionalism and commitment to quality made my paper’s acceptance seamless. I highly recommend their services to researchers seeking a reliable publishing partner. Elite Publication sets the standard for excellence in academic publishing, ensuring a smooth and successful experience for researchers aiming to share their work.",
    authorImage: tat1,
    authorName: "Dr. Michael Chen",
    authorTitle: "Associate Professor, Department of Engineering",
  },
];

const Testimonials = () => {
  const sliderRef = useRef(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    adaptiveHeight: true,
    appendDots: (dots) => (
      <div className="mt-4">
        <ul className="flex justify-center gap-2">{dots}</ul>
      </div>
    ),
    customPaging: () => (
      <div className="w-3 h-3  rounded-full cursor-pointer hover:  bg-primary-blue"></div>
    ),
  };

  const nextSlide = () => {
    sliderRef.current.slickNext();
  };

  const prevSlide = () => {
    sliderRef.current.slickPrev();
  };

  return (
    <section className="py-10 px-4 custom-padding mt-[4%]">
      <div className="">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
          <div className="text-center sm:text-left mb-4 sm:mb-0">
            <p className="font-semibold text-white tracking-wider text-sm sm:text-base">
              Testimonials
            </p>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl text-white font-bold">
              What are{" "}
              <span className="  text-primary-blue">Customers Say?</span>
            </h1>
          </div>
          <div className="flex items-center gap-3 sm:gap-5">
            <div
              className="w-10 h-10 sm:w-12 sm:h-12 border border-white flex items-center justify-center rounded-full cursor-pointer hover:   transition-colors"
              onClick={prevSlide}
            >
              <ArrowLeft className="text-white w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div
              className="w-10 h-10 sm:w-12 sm:h-12   bg-primary-blue flex items-center justify-center rounded-full cursor-pointer  transition-colors"
              onClick={nextSlide}
            >
              <ArrowRight className="text-white w-5 h-5 sm:w-6 sm:h-6" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 max-w-8xl mx-auto lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2  flex items-center  ">
            <img
              src={testimanials1}
              className=" w-full lg:w-auto rounded-lg"
              alt="Testimonial visual"
            />
          </div>
          <div className="lg:col-span-3">
            <Slider ref={sliderRef} {...settings}>
              {testimonialsData.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className=" border border-primary-blue p-6 sm:p-8 flex flex-col justify-center items-start gap-6 rounded-xl"
                >
                  <img
                    src={testimonial.image}
                    alt="Quote icon"
                    className="w-8 h-8 sm:w-10 sm:h-10 mb-2"
                  />
                  <p className="text-[#BEAF75] text-sm sm:text-base leading-relaxed mb-3 ">
                    {testimonial.description}
                  </p>
                  <div className="h-1 w-1/2   bg-primary-blue mb-4"></div>
                  <div className="flex items-center gap-4 sm:gap-6">
                    <img
                      src={testimonial.authorImage}
                      alt="Author avatar"
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-full"
                    />
                    <div>
                      <h3 className="text-white text-lg sm:text-xl font-bold">
                        {testimonial.authorName}
                      </h3>
                      <p className="text-white text-sm sm:text-base">
                        {testimonial.authorTitle}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
