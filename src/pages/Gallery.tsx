import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Download, Eye, Heart, Share2 } from "lucide-react";

const Gallery = () => {
  const navigate = useNavigate();

  const galleryImages = [
    {
      id: 1,
      title: "Sunset Portrait",
      category: "Portrait",
      original: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=400&h=600&fit=crop&crop=face",
      duotone: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=400&h=600&fit=crop&crop=face&sat=-100&con=20",
      likes: 142,
      downloads: 89
    },
    {
      id: 2,
      title: "Urban Architecture",
      category: "Architecture", 
      original: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=600&fit=crop",
      duotone: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=600&fit=crop&sat=-100&con=15",
      likes: 98,
      downloads: 67
    },
    {
      id: 3,
      title: "Nature's Harmony", 
      category: "Nature",
      original: "https://images.unsplash.com/photo-1518806118471-f28b20a1d79d?w=400&h=600&fit=crop",
      duotone: "https://images.unsplash.com/photo-1518806118471-f28b20a1d79d?w=400&h=600&fit=crop&sat=-100&con=25",
      likes: 203,
      downloads: 156
    },
    {
      id: 4,
      title: "City Street Life",
      category: "Street",
      original: "https://images.unsplash.com/photo-1500021804447-2ca2eaaaabeb?w=400&h=600&fit=crop",
      duotone: "https://images.unsplash.com/photo-1500021804447-2ca2eaaaabeb?w=400&h=600&fit=crop&sat=-100&con=20", 
      likes: 76,
      downloads: 45
    },
    {
      id: 5,
      title: "Fashion Forward",
      category: "Fashion",
      original: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=400&h=600&fit=crop&crop=face",
      duotone: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=400&h=600&fit=crop&crop=face&sat=-100&con=18",
      likes: 187,
      downloads: 134
    },
    {
      id: 6,
      title: "Mountain Majesty",
      category: "Landscape",
      original: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop",
      duotone: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop&sat=-100&con=22",
      likes: 256,
      downloads: 198
    },
    {
      id: 7,
      title: "Minimalist Beauty", 
      category: "Abstract",
      original: "https://images.unsplash.com/photo-1542744094-24638eff58bb?w=400&h=600&fit=crop",
      duotone: "https://images.unsplash.com/photo-1542744094-24638eff58bb?w=400&h=600&fit=crop&sat=-100&con=30",
      likes: 119,
      downloads: 83
    },
    {
      id: 8,
      title: "Retro Vibes",
      category: "Vintage",
      original: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=600&fit=crop",
      duotone: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=600&fit=crop&sat=-100&con=25", 
      likes: 164,
      downloads: 112
    },
    {
      id: 9,
      title: "Creative Workspace",
      category: "Lifestyle",
      original: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=600&fit=crop",
      duotone: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=600&fit=crop&sat=-100&con=15",
      likes: 91,
      downloads: 58
    }
  ];

  const categories = ["All", "Portrait", "Architecture", "Nature", "Street", "Fashion", "Landscape", "Abstract", "Vintage", "Lifestyle"];

  return (
    <div className="min-h-screen bg-gradient-surface pb-safe">
      <div className="container mx-auto px-4 py-4 sm:py-8 max-w-7xl">
        {/* Header */}
        <header className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="mb-4 -ml-2"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-4">
            Duotone Gallery
          </h1>
          <p className="text-lg text-muted-foreground">
            Stunning examples of pink and green duotone effects from our creative community
          </p>
        </header>

        {/* Category Filter */}
        <div className="mb-8">
          <Card className="p-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={category === "All" ? "default" : "outline"}
                  size="sm"
                  className={category === "All" ? "bg-gradient-duotone" : "hover:border-primary/50"}
                >
                  {category}
                </Button>
              ))}
            </div>
          </Card>
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
          {galleryImages.map((image) => (
            <Card key={image.id} className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105">
              <div className="relative aspect-[3/4] overflow-hidden">
                {/* Before/After Image Effect */}
                <div className="relative w-full h-full">
                  <img
                    src={image.original}
                    alt={`Original ${image.title}`}
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-0"
                  />
                  <img
                    src={image.duotone}
                    alt={`Duotone effect of ${image.title}`}
                    className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      filter: "sepia(100%) hue-rotate(270deg) saturate(2) brightness(1.1) contrast(1.2)"
                    }}
                  />
                  
                  {/* Overlay with actions */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex gap-3">
                      <Button size="sm" variant="secondary" className="backdrop-blur-sm bg-white/20 hover:bg-white/30">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="secondary" className="backdrop-blur-sm bg-white/20 hover:bg-white/30">
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="secondary" className="backdrop-blur-sm bg-white/20 hover:bg-white/30">
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  {/* Category badge */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-1 bg-black/50 text-white text-xs rounded-full backdrop-blur-sm">
                      {image.category}
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Image Info */}
              <div className="p-4">
                <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                  {image.title}
                </h3>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      {image.likes}
                    </div>
                    <div className="flex items-center gap-1">
                      <Download className="w-4 h-4" />
                      {image.downloads}
                    </div>
                  </div>
                  <span className="text-xs">Hover to see duotone</span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <Card className="p-6 sm:p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
          <h2 className="text-2xl font-bold text-center mb-6">Gallery Statistics</h2>
          <div className="grid sm:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-2">
                {galleryImages.length}
              </div>
              <p className="text-muted-foreground">Featured Artworks</p>
            </div>
            <div>
              <div className="text-3xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-2">
                {galleryImages.reduce((sum, img) => sum + img.likes, 0)}
              </div>
              <p className="text-muted-foreground">Total Likes</p>
            </div>
            <div>
              <div className="text-3xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-2">
                {galleryImages.reduce((sum, img) => sum + img.downloads, 0)}
              </div>
              <p className="text-muted-foreground">Downloads</p>
            </div>
          </div>
        </Card>

        {/* Call to Action */}
        <Card className="p-6 sm:p-8 mt-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Create Your Own Masterpiece</h2>
          <p className="text-muted-foreground mb-6">
            Ready to transform your photos with stunning duotone effects? 
            Try our free tool and join our creative community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => navigate('/')}
              className="bg-gradient-duotone hover:opacity-90 transition-opacity"
            >
              Start Creating
            </Button>
            <Button 
              variant="outline"
              onClick={() => navigate('/help')}
            >
              Learn More
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Gallery;