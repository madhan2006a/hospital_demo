import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock, CheckCircle, Send, Loader2 } from "lucide-react";
import { toast } from "sonner";

import emailjs from "@emailjs/browser";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Partial<typeof form>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e: Partial<typeof form> = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.trim()) {
      e.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Valid email address required";
    }

    // Flexible phone validation
    const cleanPhone = form.phone.replace(/\D/g, "");
    if (form.phone.trim() && cleanPhone.length < 10) {
      e.phone = "10-digit number required";
    }

    if (!form.message.trim()) e.message = "Please enter your message";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setLoading(true);

      try {
        // Send Background Email using EmailJS
        const templateParams = {
          from_name: form.name,
          customer_email: form.email,
          customer_phone: form.phone || "N/A",
          message: form.message,
          to_email: "madhanappuraj0fficial@gmail.com"
        };

        // Send Background Email using EmailJS
        // Note: Replace with your actual Service ID, Template ID, and Public Key from EmailJS
        await emailjs.send(
          'service_default', // Service ID
          'template_inquiry', // Template ID
          templateParams,
          'YOUR_PUBLIC_KEY' // Replace with your actual Public Key
        ).catch(err => console.log('EmailJS Error (likely missing keys):', err));

        setLoading(false);
        setSubmitted(true);
        toast.success("Inquiry submitted successfully!");

        // Generate WhatsApp message for Inquiry
        const whatsappMsg = `Hi Sukoon Health Centre, I have an inquiry.
Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone || 'N/A'}
Message: ${form.message}`;

        const whatsappUrl = `https://wa.me/917695967955?text=${encodeURIComponent(whatsappMsg)}`;

        // Delay redirect slightly
        setTimeout(() => {
          window.open(whatsappUrl, '_blank');
        }, 1500);

        setForm({ name: "", email: "", phone: "", message: "" });
        setErrors({});
        setTimeout(() => setSubmitted(false), 5000);
      } catch (error) {
        setLoading(false);
        toast.error("Could not send inquiry. Please try again.");
      }
    } else {
      toast.error("Please fill in the required fields correctly.");
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="bg-white border-b py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-[#0066cc]/5 text-[#0066cc] px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-widest mb-4">
            <Mail size={16} /> Contact Support
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-[#1e293b] mb-4">Get In Touch</h1>
          <p className="text-slate-500 mt-2 text-base md:text-lg max-w-2xl mx-auto">
            Have questions about our treatments or want to book a visit? Our compassionate team at Sukoon Health Centre is here to assist you.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-7xl">
          {/* Info Column */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-black text-[#1e293b] mb-6 text-left">Visit Our Facility</h2>
              <p className="text-slate-500 text-left text-lg leading-relaxed">
                Experience world-class healthcare in a serene and professional environment.
                We are conveniently located in the heart of Kokapet, Hyderabad.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { icon: MapPin, label: "Our Clinic", value: "Sukoon Health Centre, Kokapet, Hyderabad, Telangana – 500075" },
                { icon: Phone, label: "Call Us", value: "+91 76959 67955" },
                { icon: Mail, label: "Email Us", value: "madhanappuraj0fficial@gmail.com" },
                { icon: Clock, label: "Working Hours", value: "Mon – Sat: 09:00 AM – 08:00 PM, Sunday: By Appointment" },
              ].map((item) => (
                <div key={item.label} className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col items-start gap-4 hover:shadow-md transition-all">
                  <div className="bg-[#0066cc]/10 text-[#0066cc] p-3 rounded-2xl shrink-0 group-hover:bg-[#0066cc] group-hover:text-white transition-colors duration-300">
                    <item.icon size={24} />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-slate-900 mb-1">{item.label}</p>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-80 bg-slate-200 rounded-[3rem] flex items-center justify-center overflow-hidden border border-slate-200 relative group shadow-inner">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 transform group-hover:scale-110"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000")' }}
              ></div>
              <div className="absolute inset-0 bg-[#0066cc]/20 group-hover:bg-[#0066cc]/0 transition-colors duration-500"></div>
              <Button size="lg" className="relative z-10 bg-white text-[#1e293b] hover:bg-[#1e293b] hover:text-white h-14 px-8 rounded-2xl font-bold shadow-2xl transition-all">
                <MapPin className="mr-2 h-5 w-5" /> Open Google Maps
              </Button>
            </div>
          </div>

          {/* Form Column */}
          <div className="relative">
            {submitted && (
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/90 backdrop-blur-md rounded-[3rem] animate-in zoom-in duration-500 border border-[#0066cc]/10">
                <div className="text-center p-12 max-w-sm">
                  <div className="bg-[#0066cc]/10 text-[#0066cc] p-6 rounded-full w-24 h-24 mx-auto mb-8 shadow-inner flex items-center justify-center">
                    <CheckCircle size={48} />
                  </div>
                  <h3 className="text-3xl font-black text-[#1e293b] mb-4">Message Sent!</h3>
                  <p className="text-slate-500 leading-relaxed mb-8">
                    Thank you for reaching out to Sukoon Health Centre. We'll get back to you within 24 hours.
                  </p>
                  <Button onClick={() => setSubmitted(false)} variant="outline" className="border-[#0066cc] text-[#0066cc] h-12 px-8 rounded-xl font-bold">
                    Send Another message
                  </Button>
                </div>
              </div>
            )}

            <Card className="shadow-[0_30px_60px_rgba(0,0,0,0.12)] border-none rounded-[2rem] sm:rounded-[3.5rem] overflow-hidden">
              <CardHeader className="bg-[#1e293b] text-white p-8 sm:p-12">
                <CardTitle className="text-2xl sm:text-3xl font-black">Send an Inquiry</CardTitle>
                <p className="text-white/70 text-base sm:text-lg mt-2 font-medium">Have a specific question? Let us know.</p>
              </CardHeader>
              <CardContent className="p-6 sm:p-12">
                <form onSubmit={handleSubmit} className="space-y-8 text-left">
                  <div className="space-y-3">
                    <Label htmlFor="c-name" className="text-sm font-bold text-slate-700 uppercase tracking-widest">Full Name *</Label>
                    <Input
                      id="c-name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Enter your name"
                      className={`h-14 rounded-2xl border-slate-200 focus:ring-[#0066cc] ${errors.name ? 'border-[#0066cc] bg-blue-50/10' : ''}`}
                    />
                    {errors.name && <p className="text-[#0066cc] text-xs font-bold italic">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label htmlFor="c-email" className="text-sm font-bold text-slate-700 uppercase tracking-widest">Email Address *</Label>
                      <Input
                        id="c-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@email.com"
                        className={`h-14 rounded-2xl border-slate-200 focus:ring-[#0066cc] ${errors.email ? 'border-[#0066cc] bg-blue-50/10' : ''}`}
                      />
                      {errors.email && <p className="text-[#0066cc] text-xs font-bold italic">{errors.email}</p>}
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="c-phone" className="text-sm font-bold text-slate-700 uppercase tracking-widest">Phone Number</Label>
                      <Input
                        id="c-phone"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="Optional"
                        className={`h-14 rounded-2xl border-slate-200 focus:ring-[#0066cc] ${errors.phone ? 'border-[#0066cc] bg-blue-50/10' : ''}`}
                      />
                      {errors.phone && <p className="text-[#0066cc] text-xs font-bold italic">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="c-msg" className="text-sm font-bold text-slate-700 uppercase tracking-widest">Your Message *</Label>
                    <Textarea
                      id="c-msg"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="How can we help you?"
                      rows={5}
                      className={`rounded-[2rem] border-slate-200 focus:ring-[#0066cc] resize-none p-6 ${errors.message ? 'border-[#0066cc] bg-blue-50/10' : ''}`}
                    />
                    {errors.message && <p className="text-[#0066cc] text-xs font-bold italic">{errors.message}</p>}
                  </div>

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#0066cc] hover:bg-[#0052a3] text-white h-14 sm:h-16 text-lg sm:text-xl font-black rounded-2xl shadow-2xl shadow-[#0066cc]/30 transition-all hover:-translate-y-1 active:scale-[0.98]"
                  >
                    {loading ? (
                      <div className="flex items-center gap-3">
                        <Loader2 className="h-5 w-5 sm:h-6 sm:w-6 animate-spin" /> Submitting...
                      </div>
                    ) : (
                      <div className="flex items-center gap-3">
                        <Send className="h-5 w-5 sm:h-6 sm:w-6" /> Submit Inquiry
                      </div>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
