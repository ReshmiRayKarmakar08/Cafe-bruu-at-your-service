import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Location",
      details: "123 Coffee Street, Brew City, BC 12345",
    },
    {
      icon: Phone,
      title: "Phone",
      details: "(555) 123-4567",
    },
    {
      icon: Mail,
      title: "Email",
      details: "hello@cafebruu.com",
    },
    {
      icon: Clock,
      title: "Hours",
      details: "Mon-Fri: 7am-8pm | Sat-Sun: 8am-9pm",
    },
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-in fade-in slide-in-from-bottom duration-700">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Visit Us
          </h2>
          <p className="text-lg text-muted-foreground">
            We'd love to serve you! Stop by or get in touch with us
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
          {contactInfo.map((info, index) => (
            <div
              key={info.title}
              className="bg-card p-6 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all hover:scale-105 animate-in fade-in slide-in-from-bottom duration-700"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-secondary w-14 h-14 rounded-full flex items-center justify-center mb-4 mx-auto">
                <info.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-primary mb-2">{info.title}</h3>
              <p className="text-sm text-muted-foreground">{info.details}</p>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto text-center animate-in fade-in slide-in-from-bottom duration-700 delay-300">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-lg px-12 py-6 rounded-xl transition-all hover:scale-105"
          >
            Get Directions
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
