import { ShieldCheck, Eye, Target, Heart } from "lucide-react";

const About = () => (
  <div>
    {/* Header */}
    <section className="bg-[#0066cc]/5 py-14">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-2xl md:text-4xl font-bold text-[#1e293b]">About Us</h1>
        <p className="text-slate-500 mt-2 text-sm md:text-base">Comprehensive Healthcare Excellence at Sukoon Health Centre</p>
      </div>
    </section>

    {/* Overview */}
    <section className="py-16">
      <div className="container mx-auto px-4 max-w-4xl space-y-6 text-slate-600 leading-relaxed text-base md:text-lg">
        <p>
          <strong className="text-[#1e293b]">Sukoon Health Centre</strong> is a leading medical institution dedicated to providing compassionate, world-class healthcare with a focus on patient recovery and wellbeing.
        </p>
        <p>
          Led by <strong className="text-[#0066cc]">Dr Vamshi Bharadwaj</strong>, our clinic specializes in the diagnosis and management of complex medical conditions, including advanced spine care and specialized pain management. We utilize cutting-edge technology and evidence-based practices to ensure the best possible outcomes.
        </p>
        <p>
          Located in the heart of Kokapet, Hyderabad, Sukoon Health Centre combines clinical expertise with compassionate care, providing a welcoming environment for your healing journey.
        </p>
      </div>
    </section>

    {/* Vision / Mission */}
    <section className="py-16 bg-white border-y border-slate-100">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl">
        {[
          { icon: Eye, title: "Our Vision", text: "To be the leading center for pain management and spine care, recognized for innovation and clinical success in transforming lives." },
          { icon: Target, title: "Our Mission", text: "To provide world-class, affordable spine care and pain management through specialized treatments tailored to each patient's unique needs." },
        ].map((item) => (
          <div key={item.title} className="bg-slate-50 rounded-2xl p-10 shadow-sm border border-slate-100 group hover:border-[#0066cc]/30 transition-colors duration-300">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-[#0066cc]/10 text-[#0066cc] p-3 rounded-xl group-hover:bg-[#0066cc] group-hover:text-white transition-colors duration-300">
                <item.icon size={26} />
              </div>
              <h3 className="font-bold text-2xl text-[#1e293b]">{item.title}</h3>
            </div>
            <p className="text-slate-500 leading-relaxed">{item.text}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Values */}
    <section className="py-16">
      <div className="container mx-auto px-4 text-center max-w-3xl">
        <h2 className="text-3xl font-bold text-[#1e293b] mb-12">Our Core Values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            { icon: Heart, title: "Compassion", text: "Individualized care for every patient." },
            { icon: ShieldCheck, title: "Integrity", text: "Honest and ethical medical practice." },
            { icon: Target, title: "Innovation", text: "Adopting the latest in medical tech." },
          ].map((v) => (
            <div key={v.title} className="flex flex-col items-center group">
              <div className="bg-[#0066cc]/10 text-[#0066cc] p-5 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                <v.icon size={28} />
              </div>
              <h4 className="font-bold text-xl text-[#1e293b]">{v.title}</h4>
              <p className="text-slate-500 mt-2">{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default About;
