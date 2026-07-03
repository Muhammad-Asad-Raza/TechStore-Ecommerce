import { useState } from 'react';
import { 
  Mail, Phone, MapPin, Clock, MessageSquare, Send, 
  Github, Twitter, Linkedin, Facebook, HelpCircle, 
  ChevronDown, ChevronUp, ShieldCheck, Zap, Star
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { api } from '@/services/api';

const Contact = () => {
  const { toast } = useToast();
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const formData = new FormData(e.target as HTMLFormElement);
      const data = Object.fromEntries(formData.entries());
      
      await api.submitContactForm(data);
      
      toast({
        title: "Message Sent!",
        description: "We have received your message and will get back to you soon.",
      });
      (e.target as HTMLFormElement).reset();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: error.message || "Could not send message. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Direct Line",
      details: "+92 (555) 123-4567",
      subtext: "Instant response (10am-8pm)",
      gradient: "from-blue-500 to-cyan-400"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Digital Support",
      details: "expert@techstore.com",
      subtext: "Avg. response time: 2 hours",
      gradient: "from-violet-500 to-purple-400"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Flagship Store",
      details: "DHA Phase 6, Karachi",
      subtext: "Experience builds in person",
      gradient: "from-indigo-500 to-blue-400"
    }
  ];

  const faqs = [
    {
      q: "Do you provide custom cable management?",
      a: "Yes! Every TechStore build includes professional-grade cable management with custom sleeves available upon request for that 'clean' look."
    },
    {
      q: "What is your warranty policy?",
      a: "We offer a 1-year standard warranty on all builds, plus manufacturer warranties on individual components which often go up to 3-10 years."
    },
    {
      q: "Can I bring my own parts for a build?",
      a: "Absolutely. Our 'Builder-Assisted' service allows you to bring your own components while we handle the professional assembly and testing."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030014] selection:bg-violet-500/30">
      {/* ── Elite Hero Section ── */}
      <section className="relative overflow-hidden bg-white dark:bg-[#05001a] pt-28 pb-40 border-b border-slate-200 dark:border-white/5">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-violet-600/10 rounded-full blur-[140px] animate-pulse" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px]" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center text-center animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-[11px] font-black uppercase tracking-[0.2em] mb-8 backdrop-blur-md">
              <Zap className="w-4 h-4 fill-violet-400/20" />
              <span>Customer Support</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-8 leading-none uppercase italic">
              Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400">Us.</span>
            </h1>
            
            <p className="text-slate-600 dark:text-white/50 max-w-2xl text-lg md:text-xl font-medium leading-relaxed">
              Need help with your next build? Our support specialists are available 
              to help you choose the right components for your machine.
            </p>
          </div>
        </div>
      </section>

      {/* ── Main Contact Grid ── */}
      <section className="container mx-auto px-4 -mt-20 relative z-20 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* ── Sidebar: Contact & Specialists ── */}
          <div className="lg:col-span-4 space-y-6">
            {/* Contact Cards */}
            <div className="grid grid-cols-1 gap-4">
              {contactInfo.map((item, idx) => (
                <Card key={idx} className="group border-border/40 bg-card/40 backdrop-blur-xl hover:bg-card/60 transition-all duration-300 overflow-hidden cursor-default ring-1 ring-white/5">
                  <CardContent className="p-6 flex items-center gap-5">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300 animate-float`} style={{ animationDelay: `${idx * 0.2}s` }}>
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">{item.title}</h3>
                      <p className="font-bold text-lg text-foreground leading-tight mb-1">{item.details}</p>
                      <p className="text-xs text-muted-foreground/80">{item.subtext}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Specialist Card */}
            <Card className="bg-gradient-to-br from-violet-900 via-indigo-900 to-[#030014] text-white border border-violet-500/30 shadow-[0_0_30px_rgba(139,92,246,0.2)] overflow-hidden">
               <div className="p-8 relative">
                 <div className="absolute top-0 right-0 p-4 opacity-5">
                   <ShieldCheck className="w-24 h-24" />
                 </div>
                 <h3 className="text-lg font-bold mb-2 flex items-center gap-2 text-white admin-status-badge">
                   <Star className="w-5 h-5 fill-white" /> Specialist Support
                 </h3>
                 <p className="text-white/80 text-sm mb-6 leading-relaxed admin-status-badge">
                   Need a deep dive into component compatibility? Schedule a 1-on-1 video call with our Technical Support.
                 </p>
                 <Button className="w-full bg-white text-blue-600 hover:bg-blue-50 font-bold rounded-xl h-11">
                   Book Consultation
                 </Button>
               </div>
            </Card>

            {/* FAQ Preview */}
            <div className="pt-4">
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-muted-foreground/60 mb-4 flex items-center gap-2">
                <HelpCircle className="w-4 h-4" /> common queries
              </h3>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <div key={i} className="border border-border/50 rounded-xl overflow-hidden bg-muted/20">
                    <button 
                      className="w-full p-4 flex items-center justify-between text-left hover:bg-muted/30 transition-colors"
                      onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                    >
                      <span className="text-sm font-bold pr-4">{faq.q}</span>
                      {activeFaq === i ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                    {activeFaq === i && (
                      <div className="px-4 pb-4 animate-fade-in">
                        <p className="text-xs text-muted-foreground leading-relaxed">{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Main Contact Form ── */}
          <div className="lg:col-span-8">
            <Card className="border-slate-200 dark:border-white/10 shadow-[0_32px_80px_rgba(0,0,0,0.6)] bg-slate-100/80 dark:bg-[#0a0026]/80 backdrop-blur-2xl rounded-[2.5rem] overflow-hidden sticky top-32">
              <div className="h-2 w-full bg-gradient-to-r from-violet-500 via-indigo-500 to-blue-500" />
              <CardContent className="p-10 md:p-16">
                <header className="mb-12">
                  <h2 className="text-3xl font-[900] tracking-tight mb-3">Send Us a Message</h2>
                  <p className="text-muted-foreground font-medium">Please provide your details below.</p>
                </header>

                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2.5">
                      <Label htmlFor="name" className="text-[10px] font-black uppercase tracking-[0.2em] text-violet-400 ml-1">Full Name</Label>
                      <Input 
                        id="name" 
                        name="name"
                        placeholder="Your Name" 
                        required 
                        className="h-14 bg-slate-100/80 dark:bg-white/5 border-slate-200 dark:border-white/10 focus:border-violet-500/50 focus:bg-slate-200/80 dark:bg-white/10 rounded-2xl text-base px-6 transition-all text-white placeholder:text-slate-600 dark:text-slate-400 dark:text-white/20"
                      />
                    </div>
                    <div className="space-y-2.5">
                      <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-[0.2em] text-violet-400 ml-1">Email Address</Label>
                      <Input 
                        id="email" 
                        name="email"
                        type="email" 
                        placeholder="your.email@example.com" 
                        required 
                        className="h-14 bg-slate-100/80 dark:bg-white/5 border-slate-200 dark:border-white/10 focus:border-violet-500/50 focus:bg-slate-200/80 dark:bg-white/10 rounded-2xl text-base px-6 transition-all text-white placeholder:text-slate-600 dark:text-slate-400 dark:text-white/20"
                      />
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <Label htmlFor="phone" className="text-[10px] font-black uppercase tracking-[0.2em] text-violet-400 ml-1">Phone Number</Label>
                    <Input 
                      id="phone" 
                      name="phone"
                      placeholder="+92 XXX XXXXXXX" 
                      required 
                      className="h-14 bg-slate-100/80 dark:bg-white/5 border-slate-200 dark:border-white/10 focus:border-violet-500/50 focus:bg-slate-200/80 dark:bg-white/10 rounded-2xl text-base px-6 transition-all text-white placeholder:text-slate-600 dark:text-slate-400 dark:text-white/20"
                    />
                  </div>

                  <div className="space-y-2.5">
                    <Label htmlFor="message" className="text-[10px] font-black uppercase tracking-[0.2em] text-violet-400 ml-1">Message</Label>
                    <Textarea 
                      id="message" 
                      name="message"
                      placeholder="How can we help you today?" 
                      className="min-h-[200px] bg-slate-100/80 dark:bg-white/5 border-slate-200 dark:border-white/10 focus:border-violet-500/50 focus:bg-slate-200/80 dark:bg-white/10 rounded-2xl text-base p-5 resize-none transition-all text-white placeholder:text-slate-600 dark:text-slate-400 dark:text-white/20" 
                      required 
                    />
                  </div>

                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full h-18 py-8 bg-violet-600 hover:bg-violet-700 text-white rounded-2xl font-black text-lg uppercase tracking-[0.3em] shadow-[0_10px_30px_rgba(139,92,246,0.3)] group transition-all duration-500 active:scale-[0.98] hover:scale-[1.02]"
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    <Send className={`w-5 h-5 ml-4 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform ${isSubmitting ? 'animate-pulse' : ''}`} />
                  </Button>
                </form>

                <div className="mt-12 pt-10 border-t border-border/50 flex flex-wrap items-center justify-center gap-8 opacity-40 grayscale group-hover:grayscale-0 transition-all duration-300">
                   {/* Logo / Trust icons */}
                   <div className="flex items-center gap-2 font-bold text-sm tracking-tighter">
                     <ShieldCheck className="w-5 h-5" /> SECURE SUPPORT
                   </div>
                   <div className="flex items-center gap-2 font-bold text-sm tracking-tighter">
                     <Zap className="w-5 h-5" /> INSTANT PROCESSING
                   </div>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </section>

      {/* ── Social Synergy Footer ── */}
      <section className="bg-white dark:bg-[#05001a] relative py-20 border-t border-slate-200 dark:border-white/10 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[150px] bg-violet-600/10 blur-[100px]" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h3 className="text-xl font-black uppercase tracking-[0.3em] text-slate-600 dark:text-white/70 mb-8">Join the Community</h3>
          <div className="flex justify-center flex-wrap gap-5">
            {[
              { icon: Twitter, color: 'hover:bg-sky-500', shadow: 'hover:shadow-[0_0_20px_rgba(14,165,233,0.4)]' },
              { icon: Facebook, color: 'hover:bg-blue-600', shadow: 'hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]' },
              { icon: Linkedin, color: 'hover:bg-blue-700', shadow: 'hover:shadow-[0_0_20px_rgba(29,78,216,0.4)]' },
              { icon: Github, color: 'hover:bg-white hover:text-black', shadow: 'hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]' }
            ].map((social, i) => {
              const Icon = social.icon;
              return (
                <a 
                  key={i} 
                  href="#" 
                  className={`w-14 h-14 rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-white/70 hover:text-white ${social.color} hover:-translate-y-2 ${social.shadow} transition-all duration-300 backdrop-blur-md`}
                >
                  <Icon className="w-6 h-6" />
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

// Help helper for custom layout
const Badge = ({ children, className }: any) => (
  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${className}`}>
    {children}
  </span>
);

export default Contact;
