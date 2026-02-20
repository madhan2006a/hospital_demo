import { Card, CardContent } from "@/components/ui/card";
import { Activity, Bone, Scissors, Brain, Accessibility, Zap } from "lucide-react";

const conditions = [
    { icon: Bone, name: "Back Pain", desc: "Expert treatment for lumbar pain, sciatica, and degenerate disc disease." },
    { icon: Activity, name: "Neck Pain", desc: "Specialized care for cervical spine issues, including stiffness and nerve pain." },
    { icon: Zap, name: "Chronic Pain", desc: "Advanced management strategies for persistent pain syndromes." },
    { icon: Brain, name: "Spondylosis", desc: "Comprehensive care for age-related wear and tear of the spinal disks." },
    { icon: Scissors, name: "Slipped Disc", desc: "Effective non-surgical and surgical interventions for herniated discs." },
    { icon: Accessibility, name: "Joint Pain", desc: "Treatment for knee, hip, and shoulder pain to restore mobility." },
];

const Conditions = () => (
    <div>
        <section className="bg-[#0066cc]/5 py-14">
            <div className="container mx-auto px-4 text-center">
                <h1 className="text-2xl md:text-4xl font-bold text-[#1e293b]">Conditions We Treat</h1>
                <p className="text-slate-500 mt-2 text-sm md:text-base">Specialized healthcare for your wellbeing at Sukoon Health Centre</p>
            </div>
        </section>

        <section className="py-16 bg-slate-50">
            <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl">
                {conditions.map((c) => (
                    <Card key={c.name} className="hover:shadow-lg transition-transform hover:-translate-y-1 border-none shadow-md overflow-hidden bg-white">
                        <CardContent className="p-8 text-center">
                            <div className="bg-[#0066cc]/10 text-[#0066cc] p-4 rounded-2xl inline-flex mb-6">
                                <c.icon size={32} />
                            </div>
                            <h3 className="font-bold text-xl mb-3 text-[#1e293b]">{c.name}</h3>
                            <p className="text-slate-500 leading-relaxed">{c.desc}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    </div>
);

export default Conditions;
