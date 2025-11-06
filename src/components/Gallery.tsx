import coffeeVariety from "@/assets/coffee-variety.jpg";
import pastries from "@/assets/pastries.jpg";
import cafeInterior from "@/assets/cafe-interior.jpg";
import heroImage from "@/assets/hero-coffee.jpg";

const Gallery = () => {
  const images = [
    { src: heroImage, alt: "Café Bruu Interior" },
    { src: coffeeVariety, alt: "Coffee Selection" },
    { src: pastries, alt: "Fresh Pastries" },
    { src: cafeInterior, alt: "Cozy Corner" },
  ];

  return (
    <section id="gallery" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-in fade-in slide-in-from-bottom duration-700">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Gallery
          </h2>
          <p className="text-lg text-muted-foreground">
            A glimpse into the warm and inviting atmosphere at Café Bruu
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all animate-in fade-in zoom-in duration-700"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
