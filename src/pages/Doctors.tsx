import { Card, CardContent } from "@/components/ui/card";
import { Award, GraduationCap, MapPin, Star } from "lucide-react";

const doctors = [
  {
    name: "Dr Vamshi Bharadwaj",
    specialty: "Spine & Pain Specialist",
    qual: "MBBS, MD, Fellow in Pain Management",
    exp: "15+ Years Experience",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400"
  },
];

const Doctors = () => (
  <div className="bg-slate-50 min-h-screen">
    <section className="bg-white border-b py-14">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-2xl md:text-4xl font-bold text-[#1e293b]">Our Expert Specialist</h1>
        <p className="text-slate-500 mt-2 text-sm md:text-base">Meet our highly qualified specialist at Sukoon Health Centre</p>
      </div>
    </section>

    <section className="py-20">
      <div className="container mx-auto px-4 flex justify-center">
        {doctors.map((d) => (
          <Card key={d.name} className="max-w-4xl border-none shadow-2xl overflow-hidden rounded-3xl group">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/3 relative overflow-hidden">
                <img src={d.image} alt={d.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1e293b]/50 to-transparent"></div>
              </div>
              <CardContent className="p-8 md:w-2/3 bg-white text-left">
                <div className="flex flex-col h-full">
                  <div className="mb-6">
                    <div className="inline-flex items-center gap-1 bg-[#0066cc]/10 text-[#0066cc] px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-2">
                      <Star size={12} fill="currentColor" /> {d.specialty}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#1e293b]">{d.name}</h2>
                    <p className="text-[#0066cc] font-semibold text-sm sm:text-base">{d.qual}</p>
                  </div>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-3 text-slate-600">
                      <div className="bg-slate-100 p-2 rounded-lg"><GraduationCap size={18} /></div>
                      <span>Expert in Interventional Pain Management</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-600">
                      <div className="bg-slate-100 p-2 rounded-lg"><Award size={18} /></div>
                      <span>{d.exp}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-600">
                      <div className="bg-slate-100 p-2 rounded-lg"><MapPin size={18} /></div>
                      <span>Kokapet, Hyderabad</span>
                    </div>
                  </div>

                  <p className="text-slate-500 leading-relaxed italic mb-8 text-sm sm:text-base">
                    "Dr Vamshi Bharadwaj is committed to restoring quality of life through individualized, patient-focused spine and pain care using the latest medical innovations."
                  </p>

                  <div className="mt-auto">
                    <div className="flex gap-4">
                      <div className="flex-1 bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1 font-mono">Affiliations</p>
                        <p className="text-sm font-bold text-slate-700">Indian Society of Pain Clinicians</p>
                      </div>
                      <div className="flex-1 bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1 font-mono">Core Focus</p>
                        <p className="text-sm font-bold text-slate-700">Minimally Invasive Spine Care</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </div>
          </Card>
        ))}
      </div>
    </section>
  </div>
);

export default Doctors;
