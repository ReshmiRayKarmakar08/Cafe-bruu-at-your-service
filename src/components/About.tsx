import { Coffee, Heart, Users } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Coffee,
      title: "Premium Coffee",
      description: "Ethically sourced beans roasted to perfection",
    },
    {
      icon: Heart,
      title: "Made with Love",
      description: "Every cup crafted with care and passion",
    },
    {
      icon: Users,
      title: "Community Space",
      description: "A welcoming place for friends and family",
    },
  ];

  return (
    <section id="about" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-in fade-in slide-in-from-bottom duration-700">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            About Café Bruu
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            At Café Bruu, we believe that coffee is more than just a beverage—it's an experience. 
            Founded with a passion for bringing people together, we've created a warm and inviting 
            space where exceptional coffee meets genuine hospitality.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="bg-background p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105 animate-in fade-in slide-in-from-bottom duration-700"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-secondary w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3 text-center">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-center">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
