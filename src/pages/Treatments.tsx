import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, FlaskConical, Stethoscope, Microscope, ShieldCheck, HeartPulse } from "lucide-react";

const treatments = [
    { icon: Stethoscope, name: "Interventional Pain Management", desc: "Minimally invasive procedures like nerve blocks and epidural injections." },
    { icon: Microscope, name: "Micro-Endoscopic Spine Surgery", desc: "Advanced surgical techniques for faster recovery and minimal scarring." },
    { icon: HeartPulse, name: "Regenerative Medicine", desc: "Treating pain using the body's own healing mechanisms for long-term relief." },
    { icon: FlaskConical, name: "Advanced Diagnostics", desc: "Precise identification of pain sources using state-of-the-art imaging." },
    { icon: ShieldCheck, name: "Minimally Invasive Procedures", desc: "Targeted treatments that minimize collateral tissue damage." },
    { icon: CheckCircle2, name: "Physical Rehabilitation", desc: "Guided recovery plans to restore full function and prevent recurrence." },
];

const Treatments = () => (
    <div>
        <section className="bg-[#0066cc]/5 py-14">
            <div className="container mx-auto px-4 text-center">
                <h1 className="text-2xl md:text-4xl font-bold text-[#1e293b]">Our Treatments</h1>
                <p className="text-slate-500 mt-2 text-sm md:text-base">World-class medical interventions at Sukoon Health Centre</p>
            </div>
        </section>

        <section className="py-16 bg-slate-50">
            <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl">
                {treatments.map((t) => (
                    <Card key={t.name} className="border-none shadow-lg hover:shadow-xl transition-all duration-300 bg-white group overflow-hidden">
                        <CardContent className="p-0">
                            <div className="w-full h-40 bg-slate-200 relative overflow-hidden flex items-center justify-center">
                                <t.icon size={48} className="text-[#0066cc]/20 absolute z-0 scale-150 transform -rotate-12" />
                                <div className="relative z-10 bg-white p-4 rounded-2xl shadow-sm text-[#0066cc]">
                                    <t.icon size={32} />
                                </div>
                            </div>
                            <div className="p-8">
                                <h3 className="font-bold text-xl text-[#1e293b] mb-3 group-hover:text-[#0066cc] transition-colors">{t.name}</h3>
                                <p className="text-slate-500 leading-relaxed">{t.desc}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    </div>
);

export default Treatments;
