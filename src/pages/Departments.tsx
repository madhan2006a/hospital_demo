import { Card, CardContent } from "@/components/ui/card";
import { Stethoscope, Baby, Heart, Bone, Droplets, HeartPulse, Siren } from "lucide-react";

const departments = [
  { icon: Stethoscope, name: "General Medicine", desc: "Comprehensive diagnosis and treatment of common and complex medical conditions." },
  { icon: Baby, name: "Pediatrics", desc: "Specialized care for infants, children, and adolescents." },
  { icon: Heart, name: "Gynecology", desc: "Women's health services including maternity and reproductive care." },
  { icon: Bone, name: "Orthopedics", desc: "Expert treatment for bone, joint, and musculoskeletal disorders." },
  { icon: Droplets, name: "Dermatology", desc: "Skin, hair, and nail treatments with advanced cosmetic procedures." },
  { icon: HeartPulse, name: "Cardiology", desc: "Heart and cardiovascular disease prevention, diagnosis, and treatment." },
  { icon: Siren, name: "Emergency & Trauma", desc: "24/7 critical care with rapid response for accidents and emergencies." },
];

const Departments = () => (
  <div>
    <section className="bg-primary/5 py-14">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground">Our Departments</h1>
        <p className="text-muted-foreground mt-2">Specialized care across every major medical discipline</p>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl">
        {departments.map((d) => (
          <Card key={d.name} className="hover:shadow-lg transition-shadow border-none shadow-md">
            <CardContent className="p-6 text-center">
              <div className="bg-primary/10 text-primary p-3 rounded-full inline-flex mb-4">
                <d.icon size={28} />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-foreground">{d.name}</h3>
              <p className="text-muted-foreground text-sm">{d.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  </div>
);

export default Departments;
