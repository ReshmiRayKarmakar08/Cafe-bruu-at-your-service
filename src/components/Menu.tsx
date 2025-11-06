import coffeeVariety from "@/assets/coffee-variety.jpg";
import pastries from "@/assets/pastries.jpg";

const Menu = () => {
  const menuItems = [
    {
      category: "Coffee",
      image: coffeeVariety,
      items: [
        { name: "Espresso", price: "$3.50" },
        { name: "Cappuccino", price: "$4.50" },
        { name: "Latte", price: "$4.75" },
        { name: "Americano", price: "$3.75" },
      ],
    },
    {
      category: "Pastries",
      image: pastries,
      items: [
        { name: "Croissant", price: "$3.50" },
        { name: "Danish", price: "$4.00" },
        { name: "Muffin", price: "$3.75" },
        { name: "Scone", price: "$3.50" },
      ],
    },
  ];

  return (
    <section id="menu" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-in fade-in slide-in-from-bottom duration-700">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Our Menu
          </h2>
          <p className="text-lg text-muted-foreground">
            Discover our carefully curated selection of premium coffee and freshly baked pastries
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {menuItems.map((section, index) => (
            <div
              key={section.category}
              className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all animate-in fade-in slide-in-from-bottom duration-700"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={section.image}
                  alt={section.category}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                <h3 className="absolute bottom-4 left-6 text-3xl font-bold text-white">
                  {section.category}
                </h3>
              </div>
              <div className="p-6 space-y-4">
                {section.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex justify-between items-center py-2 border-b border-border last:border-0"
                  >
                    <span className="text-foreground font-medium">{item.name}</span>
                    <span className="text-primary font-bold">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
