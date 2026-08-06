import {
  FaStar,
  FaQuoteLeft,
  FaUserCircle,
} from "react-icons/fa";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Aria Whitmore",
      company: "Insight Labs",
      review:
        "ThinkPad AI transformed the way our team creates notes and summarizes content. The interface is clean, the AI responses are fast, and the overall experience feels modern and intuitive. It's a well-crafted application with excellent usability",
    },
    {
      name: "Sophia Bennett",
      company: "BrightEdge Consulting",
      review:
        "SpendWise has an excellent user interface with a clean layout and smooth navigation. The dashboard is intuitive, and managing expenses feels effortless. The overall design is modern, responsive, and performs flawlessly across devices."
    },
    {
      name: "Julian Mercer",
      company: "CipherTech Solutions",
      review:
        "The login page has a sleek, modern design with excellent attention to detail. The layout is clean, responsive, and provides a smooth user experience. It gives a professional first impression and reflects high-quality frontend development.",
    },
    {
      name: "Sophia Bennett",
      company: "BrightEdge Consulting",
      review:
        "Working with NovaWeb Studio was a fantastic experience. They transformed our ideas into a professional business website that perfectly represents our brand. The project was completed on schedule, and the quality of work was exceptional.",
    },
  ];

  return (
    <section className="bg-slate-950 py-24 text-white">

      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div
          data-aos="fade-up" data-aos-duration="600"
        >
          <div className="text-center">
            <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-cyan-400">
              💬 Testimonials
            </span>

            <h2 className="mt-6 text-5xl font-bold">
              What Our Clients Say
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-400">
              We help businesses build modern websites that deliver real
              results. Here's what some of our clients have to say.
            </p>
          </div>
        </div>
        {/* Cards */}
        <div
          data-aos="fade-up" data-aos-duration="600"
        >
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">


            {testimonials.map((item, index) => (
              <div
                key={index}
                className="rounded-3xl border border-slate-800 bg-slate-900 p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20"
              >
                <FaQuoteLeft className="mb-5 text-4xl text-cyan-400" />

                <p className="leading-8 text-slate-400">
                  "{item.review}"
                </p>

                <div className="mt-6 flex text-yellow-400">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>

                <div className="mt-8 flex items-center gap-4">

                  <FaUserCircle className="text-6xl text-cyan-400" />

                  <div>
                    <h3 className="text-xl font-bold">
                      {item.name}
                    </h3>

                    <p className="text-slate-400">
                      {item.company}
                    </p>
                  </div>

                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Bottom Trust Section */}
        <div
          data-aos="fade-up" data-aos-duration="600"
        >
          <div className="mt-20 rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-slate-900 to-slate-800 p-10 text-center">

            <h3 className="text-3xl font-bold">
              ⭐ Trusted by Businesses Across Industries
            </h3>

            <p className="mx-auto mt-4 max-w-3xl text-slate-400">
              From startups to established companies, NovaWeb Studio builds
              websites that are modern, responsive, secure, and designed to
              help businesses grow online.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-3">

              <div>
                <h2 className="text-5xl font-bold text-cyan-400">
                  50+
                </h2>
                <p className="mt-2 text-slate-400">
                  Completed Projects
                </p>
              </div>

              <div>
                <h2 className="text-5xl font-bold text-cyan-400">
                  20+
                </h2>
                <p className="mt-2 text-slate-400">
                  Happy Clients
                </p>
              </div>

              <div>
                <h2 className="text-5xl font-bold text-cyan-400">
                  100%
                </h2>
                <p className="mt-2 text-slate-400">
                  Client Satisfaction
                </p>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}