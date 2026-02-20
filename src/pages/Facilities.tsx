import { Card, CardContent } from "@/components/ui/card";
import { BedDouble, Syringe, FlaskConical, Pill, Ambulance, Building } from "lucide-react";

const facilities = [
  { icon: BedDouble, name: "Intensive Care Unit (ICU)", desc: "Fully equipped multi-bed ICU with 24/7 monitoring and ventilator support." },
  { icon: Syringe, name: "Operation Theatre", desc: "Modern OTs with laminar airflow and advanced surgical equipment." },
  { icon: FlaskConical, name: "Diagnostics Lab", desc: "In-house pathology, radiology, and imaging services for accurate diagnostics." },
  { icon: Pill, name: "24/7 Pharmacy", desc: "Round-the-clock pharmacy stocked with essential and specialty medications." },
  { icon: Ambulance, name: "Ambulance Service", desc: "GPS-enabled ambulances with trained paramedics for rapid patient transport." },
  { icon: Building, name: "Patient Rooms", desc: "Comfortable general, semi-private, and deluxe rooms for patient recovery." },
];

const Facilities = () => (
  <div>
    <section className="bg-primary/5 py-14">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground">Our Facilities</h1>
        <p className="text-muted-foreground mt-2">World-class infrastructure for your care and comfort</p>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl">
        {facilities.map((f) => (
          <Card key={f.name} className="hover:shadow-lg transition-shadow border-none shadow-md">
            <CardContent className="p-6">
              <div className="w-full h-32 bg-muted rounded-lg flex items-center justify-center mb-4">
                <f.icon size={40} className="text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{f.name}</h3>
              <p className="text-muted-foreground text-sm">{f.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  </div>
);

export default Facilities;
