import React from "react";
import {
  bgjournals,
  service1,
  service2,
  service3,
  service4,
} from "../../assets";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    img: service1,
    title: "Expert Research Writing Support ", // 30 chars
    desc: "Receive professional assistance in academic writing, statistical analysis (SPSS/R), and journal-ready formatting.", // 90 chars
  },
  {
    img: service2,
    title: "Manuscript Editing   ", // 30 chars
    desc: "We refine your paper with technical editing, plagiarism checks, and compliance with international standards.", // 90 chars
  },
  {
    img: service3,
    title: "Smart Journal Matching System   ", // 30 chars
    desc: "Our experts identify ideal journals for your research and optimize your paper for higher acceptance rates.", // 90 chars
  },
  {
    img: service4,
    title: "End-to-End Publication Support ", // 30 chars
    desc: "Complete guidance from journal selection to final submission, including peer review response handling.", // 90 chars
  },
];

const VideoSection = () => {
  return (
    <section className="sm:px-4 mt-[4%]">
      <section
        style={{ backgroundImage: `url(${bgjournals})` }}
        className="custom-padding py-10 bg-no-repeat bg-cover bg-center rounded-lg"
      >
        <div>
          <p className="text-primary-blue font-semibold uppercase tracking-wider">
            Our Services
          </p>
          <h1 className="font-bold text-white mb-12">
            Comprehensive{" "}
            <span className="text-primary-blue">Publishing Solutions</span>
          </h1>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10  mt-10   ">
          {services.map((service, index) => (
            <div key={index} className="flex flex-col justify-end items-end">
              <img
                src={service.img}
                alt={service.title}
                className="w-full rounded-lg"
              />
              <div className="bg-white w-[96%] h-40 lg:h-70 2xl:h-70 overflow-auto -mt-8 grid grid-cols-5 rounded-l-xl p-3 rounded-br-lg rounded-r-0">
                <div className="col-span-4 flex flex-col">
                  <h3 className="text-xl md:text-2xl font-bold text-primary-blue mb-3 ">
                    {service.title}
                  </h3>
                  <p className="text-sm md:text-base">{service.desc}</p>
                </div>
                <div className="flex justify-center cursor-pointer items-end">
                  <div className="w-10 h-10 rounded-xl bg-primary-blue flex items-center justify-center">
                    <ArrowUpRight size={30} className="text-white" />
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div></div>
        </div>
      </section>
    </section>
  );
};

export default VideoSection;
