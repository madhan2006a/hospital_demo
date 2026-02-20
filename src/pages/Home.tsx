import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, CheckCircle2, Award, Users, BookOpen, Activity, ArrowRight, MousePointer2 } from "lucide-react";

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[700px] flex items-center overflow-hidden">
        {/* Background image mockup with gradient overlay */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 transform hover:scale-105"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2000")' }}
        ></div>
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#1e293b]/95 via-[#1e293b]/70 to-transparent"></div>

        <div className="container mx-auto px-4 relative z-10 py-12 md:py-20 lg:py-32">
          <div className="max-w-2xl text-white">
            <div className="inline-flex items-center gap-2 bg-[#0066cc] text-white px-3 py-1 sm:px-4 sm:py-1.5 rounded-full text-[10px] sm:text-sm font-bold uppercase tracking-widest mb-4 sm:mb-6 animate-fade-in">
              <Activity size={14} /> Trusted Medical Excellence
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-7xl font-extrabold leading-tight mb-4 sm:mb-6">
              Welcome to <br />
              <span className="text-[#60a5fa]">Sukoon</span> Health Centre
            </h1>
            <h2 className="text-xl md:text-3xl font-bold text-white/90 mb-6 sm:mb-8">
              Expert Spine Care. Pain-Free Living.
            </h2>
            <p className="text-base sm:text-lg text-white/80 mb-8 sm:mb-10 leading-relaxed max-w-xl">
              Experience world-class healthcare with specialized treatments and expert physicians.
              Advanced techniques for back pain, neck pain, and spine conditions in Kokapet, Hyderabad.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10 sm:mb-14">
              <Link to="/appointment" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto bg-[#0066cc] hover:bg-[#0052a3] text-white px-8 h-12 sm:h-14 text-base sm:text-lg font-bold rounded-xl shadow-xl shadow-[#0066cc]/30 transition-all hover:-translate-y-1">
                  <BookOpen className="mr-2 h-5 w-5 sm:h-6 sm:w-6" /> Book Appointment
                </Button>
              </Link>
              <a href="tel:+917695967955" className="block w-full sm:w-auto">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto bg-[#0052a3] hover:bg-[#003d7a] text-white border-none px-8 h-12 sm:h-14 text-base sm:text-lg font-bold rounded-xl transition-all shadow-lg hover:-translate-y-1">
                  <Phone className="mr-2 h-5 w-5 sm:h-6 sm:w-6" /> Call Now
                </Button>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-12 pt-8 border-t border-white/20">
              <div className="text-center sm:text-left">
                <p className="text-[10px] sm:text-sm font-bold text-white/60 uppercase tracking-widest mb-1">Treatments</p>
                <p className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#60a5fa]">5000+</p>
              </div>
              <div className="text-center sm:text-left">
                <p className="text-[10px] sm:text-sm font-bold text-white/60 uppercase tracking-widest mb-1">Patients</p>
                <p className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#60a5fa]">10,000+</p>
              </div>
              <div className="text-center sm:text-left">
                <p className="text-[10px] sm:text-sm font-bold text-white/60 uppercase tracking-widest mb-1">Success Rate</p>
                <p className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#60a5fa]">99%</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <p className="text-[#0066cc] font-bold text-sm uppercase tracking-[0.2em] mb-3">Our Expertise</p>
          <h2 className="text-3xl md:text-5xl font-black text-[#1e293b] mb-6">Specialized Spine & Pain Treatments</h2>
          <p className="text-slate-500 max-w-2xl mx-auto mb-20 text-lg">
            We offer a comprehensive range of treatments for spine conditions and chronic pain, using the latest medical advances.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
            {[
              { title: "Back Pain Treatment", icon: Activity, desc: "Comprehensive diagnosis and non-surgical treatments for acute and chronic back pain." },
              { title: "Neck Pain Management", icon: Award, desc: "Specialized care for cervical spine issues, including slipped discs and spondylosis." },
              { title: "Spine Surgery", icon: CheckCircle2, desc: "Minimally invasive spine procedures for severe cases with faster recovery times." },
              { title: "Joint Pain Relief", icon: Users, desc: "Effective management of knee, hip, and shoulder pain through advanced therapies." },
              { title: "Sports Injury Care", icon: MousePointer2, desc: "Specialized recovery plans for athletes to return to their peak performance safely." },
              { title: "Pain Interventions", icon: ArrowRight, desc: "Guided injections and therapies to target the source of pain precisely." },
            ].map((service, idx) => (
              <Card key={idx} className="border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 bg-white group rounded-3xl overflow-hidden p-2">
                <CardContent className="p-10 text-left">
                  <div className="bg-[#0066cc]/5 text-[#0066cc] p-4 rounded-2xl w-fit mb-8 group-hover:bg-[#0066cc] group-hover:text-white transition-all duration-500 transform group-hover:rotate-6">
                    <service.icon size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1e293b] mb-4 group-hover:text-[#0066cc] transition-colors">{service.title}</h3>
                  <p className="text-slate-500 leading-relaxed text-md">{service.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 text-center">
          <div className="bg-[#1e293b] rounded-[3rem] p-10 md:p-20 relative overflow-hidden text-white shadow-2xl">
            <div className="relative z-10 max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Ready to live a <br /><span className="text-[#60a5fa]">Pain-Free Life</span>?</h2>
              <p className="text-xl text-white/70 mb-12 leading-relaxed max-w-2xl mx-auto">
                Schedule a consultation with our experts today and take the first step towards recovery.
                Our team is here to support you with compassionate care.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <Link to="/appointment">
                  <Button size="lg" className="bg-[#0066cc] text-white hover:bg-[#0052a3] px-10 h-16 text-xl font-black rounded-2xl transition-all shadow-xl shadow-[#0066cc]/20">
                    Book Appointment Now
                  </Button>
                </Link>
                <a href="tel:+917695967955">
                  <Button variant="secondary" size="lg" className="bg-[#0052a3] hover:bg-[#003d7a] text-white border-none px-10 h-16 text-xl font-black rounded-2xl transition-all">
                    Call Now
                  </Button>
                </a>
              </div>
            </div>
            {/* Abstract decorative elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#0066cc]/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0066cc]/10 rounded-full -ml-48 -mb-48 blur-3xl"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
