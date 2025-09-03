import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Palette, Shield, Zap, Heart } from "lucide-react";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-surface pb-safe">
      <div className="container mx-auto px-4 py-4 sm:py-8 max-w-4xl">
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
            About Brave Pink Hero Green
          </h1>
          <p className="text-lg text-muted-foreground">
            Learn more about our privacy-first photo editing tool
          </p>
        </header>

        {/* Main Content */}
        <main className="space-y-8">
          {/* Mission Section */}
          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-2xl font-semibold">Our Mission</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Brave Pink Hero Green was created to make beautiful duotone photo effects accessible to everyone, 
              while maintaining complete privacy and control over your images. We believe that powerful photo 
              editing tools should be simple, fast, and respect your privacy.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our pink and green duotone effect creates stunning, artistic images that stand out on social media, 
              portfolios, and creative projects. Whether you're a professional photographer or just love 
              experimenting with visual effects, our tool empowers you to transform ordinary photos into 
              extraordinary art.
            </p>
          </Card>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Shield className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold">Privacy First</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                All image processing happens directly in your browser. Your photos never leave your device, 
                ensuring complete privacy and security.
              </p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-pink-100 rounded-lg">
                  <Zap className="w-5 h-5 text-pink-600" />
                </div>
                <h3 className="text-lg font-semibold">Lightning Fast</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                No uploads, no waiting. Process your images instantly with our optimized browser-based 
                image processing engine.
              </p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Palette className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold">Beautiful Effects</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                Create stunning duotone effects with our carefully crafted pink and green color palette, 
                perfect for artistic and professional use.
              </p>
            </Card>
          </div>

          {/* Technology Section */}
          <Card className="p-6 sm:p-8">
            <h2 className="text-2xl font-semibold mb-6">How It Works</h2>
            <div className="space-y-4">
              <div className="border-l-4 border-primary pl-4">
                <h3 className="font-semibold text-primary mb-2">Browser-Based Processing</h3>
                <p className="text-muted-foreground text-sm">
                  Our tool uses advanced HTML5 Canvas technology to process images entirely within your web browser, 
                  eliminating the need for server uploads or external processing.
                </p>
              </div>
              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="font-semibold text-green-700 mb-2">Intelligent Color Mapping</h3>
                <p className="text-muted-foreground text-sm">
                  We analyze your image's luminance and apply sophisticated color mapping algorithms to create 
                  the perfect balance between pink highlights and green shadows.
                </p>
              </div>
              <div className="border-l-4 border-pink-500 pl-4">
                <h3 className="font-semibold text-pink-700 mb-2">Accessibility Features</h3>
                <p className="text-muted-foreground text-sm">
                  Our color-blind friendly mode ensures that users with color vision deficiencies can also 
                  enjoy the beautiful duotone effects with optimized color contrasts.
                </p>
              </div>
            </div>
          </Card>

          {/* Team Section */}
          <Card className="p-6 sm:p-8">
            <h2 className="text-2xl font-semibold mb-6">About the Developer</h2>
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-1">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Created by <strong>marjono</strong>, a passionate developer who loves creating tools that 
                  empower creativity while respecting user privacy. With years of experience in web development 
                  and image processing, marjono combined technical expertise with artistic vision to create 
                  this unique duotone effect tool.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  The inspiration came from the desire to make professional-quality photo effects accessible 
                  to everyone, without compromising on privacy or requiring expensive software installations.
                </p>
              </div>
              <div className="text-sm text-muted-foreground">
                <p className="mb-2">
                  <strong>Connect:</strong>
                </p>
                <a 
                  href="https://instagram.com/marjono__" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-colors underline"
                >
                  @marjono__ on Instagram
                </a>
              </div>
            </div>
          </Card>

          {/* Support Section */}
          <Card className="p-6 sm:p-8 bg-gradient-to-br from-primary/5 to-secondary/5">
            <h2 className="text-2xl font-semibold mb-4">Support Our Work</h2>
            <p className="text-muted-foreground mb-6">
              Brave Pink Hero Green is free to use and always will be. If you find our tool helpful, 
              consider supporting us by sharing it with others or following our social media for updates 
              on new features and improvements.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                onClick={() => navigate('/')}
                className="bg-gradient-duotone hover:opacity-90 transition-opacity"
              >
                Try the Tool
              </Button>
              <Button 
                variant="outline"
                onClick={() => navigate('/contact')}
              >
                Get in Touch
              </Button>
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default About;