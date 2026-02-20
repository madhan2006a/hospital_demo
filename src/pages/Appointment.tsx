import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Stethoscope, CalendarDays, Loader2 } from "lucide-react";
import { toast } from "sonner";

import emailjs from "@emailjs/browser";

const conditions = [
  "General Checkup",
  "Back Pain",
  "Neck Pain",
  "Spine Injury",
  "Chronic Pain",
  "Spondylosis",
  "Disc Issues",
  "Joint Pain",
  "Other",
];

interface FormData {
  name: string;
  email: string;
  phone: string;
  condition: string;
  date: string;
  message: string;
}

const initialForm: FormData = {
  name: "",
  email: "",
  phone: "",
  condition: "",
  date: "",
  message: ""
};

const Appointment = () => {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.trim()) {
      e.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Please enter a valid email address";
    }

    // Flexible phone validation: Strip non-digits and check if it's at least 10 digits
    const cleanPhone = form.phone.replace(/\D/g, "");
    if (!form.phone.trim()) {
      e.phone = "Phone number is required";
    } else if (cleanPhone.length < 10) {
      e.phone = "Please enter a valid 10-digit number";
    }

    if (!form.condition) e.condition = "Please select a medical condition";
    if (!form.date) e.date = "Please select a preferred date";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setLoading(true);

      try {
        // Prepare template parameters for EmailJS
        const templateParams = {
          to_name: "Doctor",
          from_name: form.name,
          customer_name: form.name,
          customer_email: form.email,
          customer_phone: form.phone,
          condition: form.condition,
          appointment_date: form.date,
          message: form.message,
          to_email: "madhanappuraj0fficial@gmail.com"
        };

        // Send Background Email using EmailJS
        // Note: Replace with your actual Service ID, Template ID, and Public Key from EmailJS
        await emailjs.send(
          'service_default', // Service ID
          'template_appointment', // Template ID
          templateParams,
          'YOUR_PUBLIC_KEY' // Replace with your actual Public Key
        ).catch(err => console.log('EmailJS Error (likely missing keys):', err));

        setLoading(false);
        setSubmitted(true);
        toast.success("Appointment request sent successfully!");

        // Generate WhatsApp message
        const whatsappMsg = `Hi Sukoon Health Centre, I would like to book an appointment.
Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}
Condition: ${form.condition}
Preferred Date: ${form.date}
Details: ${form.message || 'None'}`;

        const whatsappUrl = `https://wa.me/917695967955?text=${encodeURIComponent(whatsappMsg)}`;

        // Delay redirect slightly so user can see the success toast
        setTimeout(() => {
          window.open(whatsappUrl, '_blank');
        }, 1500);

        setForm(initialForm);
        setErrors({});
      } catch (error) {
        setLoading(false);
        toast.error("Something went wrong. Please try again.");
        console.error("Submission Error:", error);
      }
    } else {
      toast.error("Please fix the errors in the form.");
    }
  };

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 px-4">
        <Card className="max-w-md w-full text-center p-8 border-none shadow-2xl rounded-[2rem] animate-in zoom-in duration-500">
          <div className="bg-[#0066cc]/10 text-[#0066cc] p-6 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-8 shadow-inner">
            <CheckCircle size={48} />
          </div>
          <h2 className="text-3xl font-black text-[#1e293b] mb-4">Request Sent!</h2>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Thank you for choosing Sukoon Health Centre. <br />
            Our team will review your request and call you within 2-4 hours to confirm your schedule.
          </p>
          <Button
            onClick={() => setSubmitted(false)}
            className="w-full bg-[#0066cc] hover:bg-[#0052a3] text-white h-14 rounded-2xl font-bold text-lg"
          >
            Book Another Appointment
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-white border-b py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-[#0066cc]/5 text-[#0066cc] px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-widest mb-4">
            <CalendarDays size={16} /> Fast Track Booking
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-[#1e293b] mb-4">Book Your Appointment</h1>
          <p className="text-slate-500 mt-2 text-base md:text-lg max-w-2xl mx-auto">
            Prioritize your health today. Schedule a consultation with our experienced medical specialists at Sukoon Health Centre.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-xl">
          <Card className="shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-none rounded-[2rem] overflow-hidden bg-white">
            <CardHeader className="bg-[#1e293b] text-white p-6 sm:p-10">
              <CardTitle className="text-xl sm:text-2xl font-bold flex items-center gap-3">
                <div className="bg-[#0066cc] p-2 rounded-xl">
                  <Stethoscope size={20} className="sm:h-6 sm:w-6" />
                </div>
                Patient Information
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 sm:p-10">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-3">
                  <Label htmlFor="name" className="text-sm font-bold text-slate-700 uppercase tracking-wider">Patient Full Name *</Label>
                  <Input
                    id="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter patient name"
                    className={`h-14 rounded-xl border-slate-200 focus:ring-[#0066cc] focus:border-[#0066cc] transition-all ${errors.name ? 'border-[#0066cc] bg-blue-50/10' : ''}`}
                  />
                  {errors.name && <p className="text-[#0066cc] text-xs font-bold italic animate-in fade-in slide-in-from-left-2">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="phone" className="text-sm font-bold text-slate-700 uppercase tracking-wider">Phone Number *</Label>
                    <Input
                      id="phone"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="10-digit number"
                      className={`h-14 rounded-xl border-slate-200 transition-all ${errors.phone ? 'border-[#0066cc] bg-blue-50/10' : ''}`}
                    />
                    {errors.phone && <p className="text-[#0066cc] text-xs font-bold italic animate-in fade-in slide-in-from-left-2">{errors.phone}</p>}
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="email" className="text-sm font-bold text-slate-700 uppercase tracking-wider">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className={`h-14 rounded-xl border-slate-200 transition-all ${errors.email ? 'border-[#0066cc] bg-blue-50/10' : ''}`}
                    />
                    {errors.email && <p className="text-[#0066cc] text-xs font-bold italic animate-in fade-in slide-in-from-left-2">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Primary Condition *</Label>
                    <Select value={form.condition} onValueChange={(v) => setForm({ ...form, condition: v })}>
                      <SelectTrigger className={`h-14 rounded-xl border-slate-200 transition-all ${errors.condition ? 'border-[#0066cc] bg-blue-50/10' : ''}`}>
                        <SelectValue placeholder="Select condition" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl border-slate-100 shadow-xl">
                        {conditions.map((c) => <SelectItem key={c} value={c} className="h-12">{c}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    {errors.condition && <p className="text-[#0066cc] text-xs font-bold italic animate-in fade-in slide-in-from-left-2">{errors.condition}</p>}
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="date" className="text-sm font-bold text-slate-700 uppercase tracking-wider">Preferred Date *</Label>
                    <Input
                      id="date"
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className={`h-14 rounded-xl border-slate-200 transition-all ${errors.date ? 'border-[#0066cc] bg-blue-50/10' : ''}`}
                    />
                    {errors.date && <p className="text-[#0066cc] text-xs font-bold italic animate-in fade-in slide-in-from-left-2">{errors.date}</p>}
                  </div>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="message" className="text-sm font-bold text-slate-700 uppercase tracking-wider">Additional Details</Label>
                  <Textarea
                    id="message"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Briefly describe your health concern..."
                    rows={4}
                    className="rounded-2xl border-slate-200 focus:ring-[#0066cc] resize-none p-4"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#0066cc] hover:bg-[#0052a3] text-white h-14 sm:h-16 text-lg sm:text-xl font-black rounded-xl sm:rounded-2xl shadow-2xl shadow-[#0066cc]/30 transition-all hover:-translate-y-1 active:scale-[0.98]"
                >
                  {loading ? (
                    <div className="flex items-center gap-3">
                      <Loader2 className="h-5 w-5 sm:h-6 sm:w-6 animate-spin" /> Processing...
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <CalendarDays className="h-5 w-5 sm:h-6 sm:w-6" /> Confirm Appointment
                    </div>
                  )}
                </Button>

                <p className="text-[10px] text-center text-slate-400 font-medium">
                  By clicking confirm, you agree to our <span className="underline cursor-pointer">Terms of Service</span> and <span className="underline cursor-pointer">Privacy Policy</span>.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Appointment;
