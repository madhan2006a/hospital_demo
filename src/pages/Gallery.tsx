import { Card, CardContent } from "@/components/ui/card";

const images = [
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=800",
];

const Gallery = () => (
    <div className="bg-slate-50 min-h-screen pb-20">
        <section className="bg-white border-b py-14 mb-12">
            <div className="container mx-auto px-4 text-center">
                <h1 className="text-3xl md:text-4xl font-bold text-[#1e293b]">Gallery</h1>
                <p className="text-slate-500 mt-2">A glimpse into Sukoon Health Centre and our clinical environment</p>
            </div>
        </section>

        <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {images.map((img, idx) => (
                    <Card key={idx} className="overflow-hidden border-none shadow-md group cursor-pointer ring-1 ring-slate-200">
                        <CardContent className="p-0">
                            <div className="relative aspect-video overflow-hidden">
                                <img
                                    src={img}
                                    alt={`Clinic Gallery ${idx + 1}`}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    </div>
);

export default Gallery;
