import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Play, Image, Download, Palette, Shield, Zap, HelpCircle } from "lucide-react";

const Help = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-surface pb-safe">
      <div className="container mx-auto px-4 py-4 sm:py-8 max-w-6xl">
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
            Help & Tutorial Center
          </h1>
          <p className="text-lg text-muted-foreground">
            Learn how to create stunning duotone effects with our easy-to-follow guides
          </p>
        </header>

        <main className="space-y-8">
          {/* Quick Start Guide */}
          <Card className="p-6 sm:p-8 border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
            <h2 className="text-2xl font-bold mb-6">Getting Started</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-primary" />
                  Quick Start (30 seconds)
                </h3>
                <ol className="space-y-3 text-sm">
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">1</span>
                    <span>Upload your image by clicking the upload area or dragging and dropping</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">2</span>
                    <span>Watch as your image is automatically processed with pink highlights and green shadows</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">3</span>
                    <span>Use the toggle switches to reverse colors or switch to classic mode</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">4</span>
                    <span>Download your processed image when you're happy with the result</span>
                  </li>
                </ol>
              </div>
              <div className="bg-muted/50 rounded-lg p-4 flex items-center justify-center">
                <img 
                  src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=300&fit=crop&crop=center"
                  alt="Professional camera setup demonstrating photo editing workflow"
                  className="w-full max-w-sm rounded-lg shadow-lg"
                />
              </div>
            </div>
          </Card>

          {/* Video Tutorial */}
          <Card className="p-6 sm:p-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Play className="w-6 h-6 text-primary" />
              Video Tutorials
            </h2>
            
            {/* Main Tutorial */}
            <div className="grid lg:grid-cols-3 gap-8 mb-8">
              <div className="lg:col-span-2">
                <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden">
                  <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                    title="Complete Duotone Photo Editing Tutorial"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
                </div>
                <div className="mt-4">
                  <h3 className="font-semibold text-lg mb-2">Complete Duotone Photo Editing Tutorial</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Watch this comprehensive 8-minute tutorial to learn all the features and tips for creating 
                    professional duotone effects with Brave Pink Hero Green.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">Tutorial</span>
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded">8 min</span>
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">Beginner</span>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="p-4 border rounded-lg hover:border-primary/30 transition-colors">
                  <h4 className="font-medium mb-2">Chapter 1: Basic Upload</h4>
                  <p className="text-sm text-muted-foreground">Learn how to upload and preview your images</p>
                </div>
                <div className="p-4 border rounded-lg hover:border-primary/30 transition-colors">
                  <h4 className="font-medium mb-2">Chapter 2: Color Controls</h4>
                  <p className="text-sm text-muted-foreground">Master the color reversal and classic mode features</p>
                </div>
                <div className="p-4 border rounded-lg hover:border-primary/30 transition-colors">
                  <h4 className="font-medium mb-2">Chapter 3: Download & Share</h4>
                  <p className="text-sm text-muted-foreground">Save your creations and share them with the world</p>
                </div>
              </div>
            </div>

            {/* Additional Video Tutorials */}
            <div>
              <h3 className="text-xl font-semibold mb-4">More Tutorials</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {/* Advanced Techniques */}
                <div className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                  <div className="aspect-video bg-gray-900">
                    <iframe
                      width="100%"
                      height="100%"
                      src="https://www.youtube.com/embed/oHg5SJYRHA0"
                      title="Advanced Duotone Techniques"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <div className="p-4">
                    <h4 className="font-semibold mb-2">Advanced Duotone Techniques</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Learn pro tips for portrait and landscape photography duotone effects.
                    </p>
                    <div className="flex gap-2">
                      <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded">Advanced</span>
                      <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded">12 min</span>
                    </div>
                  </div>
                </div>

                {/* Mobile Tips */}
                <div className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                  <div className="aspect-video bg-gray-900">
                    <iframe
                      width="100%"
                      height="100%"
                      src="https://www.youtube.com/embed/RK1K2bCg4J8"
                      title="Mobile Photo Editing Tips"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <div className="p-4">
                    <h4 className="font-semibold mb-2">Mobile Photography & Editing</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Perfect your mobile workflow with tips for phone photography and editing.
                    </p>
                    <div className="flex gap-2">
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded">Mobile</span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">6 min</span>
                    </div>
                  </div>
                </div>

                {/* Color Theory */}
                <div className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                  <div className="aspect-video bg-gray-900">
                    <iframe
                      width="100%"
                      height="100%"
                      src="https://www.youtube.com/embed/xuCn8ux2gbs"
                      title="Color Theory for Duotone Design"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <div className="p-4">
                    <h4 className="font-semibold mb-2">Color Theory for Designers</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Understanding pink and green color psychology in visual design.
                    </p>
                    <div className="flex gap-2">
                      <span className="px-2 py-1 bg-pink-100 text-pink-700 text-xs rounded">Theory</span>
                      <span className="px-2 py-1 bg-teal-100 text-teal-700 text-xs rounded">15 min</span>
                    </div>
                  </div>
                </div>

                {/* Social Media */}
                <div className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                  <div className="aspect-video bg-gray-900">
                    <iframe
                      width="100%"
                      height="100%"
                      src="https://www.youtube.com/embed/YQHsXMglC9A"
                      title="Social Media Content Creation"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <div className="p-4">
                    <h4 className="font-semibold mb-2">Social Media Content Creation</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Create viral-worthy content using duotone effects for Instagram & TikTok.
                    </p>
                    <div className="flex gap-2">
                      <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded">Social</span>
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded">9 min</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Best Practices */}
          <Card className="p-6 sm:p-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Palette className="w-6 h-6 text-primary" />
              Best Practices & Tips
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">Choosing the Right Images</h3>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <img 
                      src="https://images.unsplash.com/photo-1518806118471-f28b20a1d79d?w=120&h=80&fit=crop&crop=center"
                      alt="High contrast portrait perfect for duotone effects"
                      className="w-20 h-14 rounded object-cover flex-shrink-0"
                    />
                    <div>
                      <h4 className="font-medium text-sm">High Contrast Portraits</h4>
                      <p className="text-xs text-muted-foreground">Images with strong light/shadow contrast work best</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <img 
                      src="https://images.unsplash.com/photo-1756142754703-1c24f2d1fe9a?w=120&h=80&fit=crop&crop=center"
                      alt="Landscape photography with interesting textures"
                      className="w-20 h-14 rounded object-cover flex-shrink-0"
                    />
                    <div>
                      <h4 className="font-medium text-sm">Textured Landscapes</h4>
                      <p className="text-xs text-muted-foreground">Natural textures enhance the duotone effect</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <img 
                      src="https://images.unsplash.com/photo-1536632087471-3cf3f2986328?w=120&h=80&fit=crop&crop=center"
                      alt="Architectural photography with strong geometric lines"
                      className="w-20 h-14 rounded object-cover flex-shrink-0"
                    />
                    <div>
                      <h4 className="font-medium text-sm">Architecture & Geometry</h4>
                      <p className="text-xs text-muted-foreground">Strong lines and shapes create dramatic effects</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">Pro Tips</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <h4 className="font-medium text-sm text-green-800">✓ Use High Resolution</h4>
                    <p className="text-xs text-green-700 mt-1">Upload high-quality images for the best results</p>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-medium text-sm text-blue-800">✓ Try Both Modes</h4>
                    <p className="text-xs text-blue-700 mt-1">Experiment with both classic and color-blind friendly modes</p>
                  </div>
                  <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                    <h4 className="font-medium text-sm text-purple-800">✓ Reverse for Drama</h4>
                    <p className="text-xs text-purple-700 mt-1">Use the reverse toggle to swap highlights and shadows</p>
                  </div>
                  <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                    <h4 className="font-medium text-sm text-orange-800">✓ Consider Your Subject</h4>
                    <p className="text-xs text-orange-700 mt-1">Some subjects work better with specific color mappings</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* File Support & Technical Info */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Image className="w-5 h-5 text-primary" />
                Supported File Types
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded">
                  <span className="font-medium">JPEG (.jpg, .jpeg)</span>
                  <span className="text-sm text-green-600">✓ Fully Supported</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded">
                  <span className="font-medium">PNG (.png)</span>
                  <span className="text-sm text-green-600">✓ Fully Supported</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded">
                  <span className="font-medium">WebP (.webp)</span>
                  <span className="text-sm text-green-600">✓ Fully Supported</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded">
                  <span className="font-medium">GIF (.gif)</span>
                  <span className="text-sm text-yellow-600">⚠ Static Only</span>
                </div>
              </div>
              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Recommended:</strong> Use JPEG or PNG for best quality results. 
                  Maximum file size: 10MB per image.
                </p>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Download className="w-5 h-5 text-primary" />
                Download Options
              </h3>
              <div className="space-y-3">
                <div className="p-3 bg-muted/50 rounded">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium">Original Size</span>
                    <span className="text-sm text-primary">Recommended</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Download at the same resolution as your original image
                  </p>
                </div>
                <div className="p-3 bg-muted/50 rounded">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium">High Quality JPEG</span>
                    <span className="text-sm text-green-600">90% Quality</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Balanced file size and quality for web sharing
                  </p>
                </div>
                <div className="p-3 bg-muted/50 rounded">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium">PNG with Alpha</span>
                    <span className="text-sm text-blue-600">Lossless</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Perfect for further editing or transparent backgrounds
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Privacy & Security */}
          <Card className="p-6 sm:p-8 border-green-200 bg-green-50/50">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-green-100 rounded-lg">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold">Privacy & Security</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2">100% Local Processing</h3>
                <p className="text-sm text-muted-foreground">
                  Your images never leave your device. All processing happens in your browser.
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Zap className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Instant Results</h3>
                <p className="text-sm text-muted-foreground">
                  No uploads, no waiting. Process images instantly without any delays.
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <HelpCircle className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold mb-2">No Data Collection</h3>
                <p className="text-sm text-muted-foreground">
                  We don't store, analyze, or track your images or personal data.
                </p>
              </div>
            </div>
            <div className="mt-6 p-4 bg-white/70 rounded-lg">
              <p className="text-sm text-muted-foreground text-center">
                Read our complete <a href="/privacy" className="text-primary underline hover:text-primary/80">Privacy Policy</a> 
                to learn more about how we protect your data and ensure your creative process remains completely private.
              </p>
            </div>
          </Card>

          {/* FAQ Section */}
          <Card className="p-6 sm:p-8">
            <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-primary mb-2">Q: Is this tool really free?</h3>
                  <p className="text-sm text-muted-foreground">
                    Yes! Brave Pink Hero Green is completely free to use. No hidden costs, no subscriptions, 
                    no watermarks on your images.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-2">Q: Can I use this on mobile devices?</h3>
                  <p className="text-sm text-muted-foreground">
                    Absolutely! Our tool is fully responsive and works great on phones and tablets. 
                    The interface adapts to touch controls.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-2">Q: What happens to my original images?</h3>
                  <p className="text-sm text-muted-foreground">
                    Your original images are processed only in your browser's temporary memory and 
                    are never uploaded to our servers. They're automatically cleared when you close the tab.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-primary mb-2">Q: Can I process multiple images at once?</h3>
                  <p className="text-sm text-muted-foreground">
                    Currently, you can process one image at a time. This ensures optimal performance 
                    and allows you to focus on perfecting each image.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-2">Q: Why pink and green specifically?</h3>
                  <p className="text-sm text-muted-foreground">
                    Pink and green create a unique aesthetic that's both modern and timeless. 
                    This color combination provides excellent contrast while remaining visually appealing.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-2">Q: Can I use the processed images commercially?</h3>
                  <p className="text-sm text-muted-foreground">
                    Yes, you retain full ownership of your processed images. You can use them for any 
                    purpose, including commercial use, as long as you own the rights to the original image.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Additional Resources */}
          <Card className="p-6 sm:p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
            <h2 className="text-2xl font-bold mb-6 text-center">Explore More</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Button
                variant="outline"
                onClick={() => navigate('/blog')}
                className="h-auto p-4 flex flex-col items-center gap-2 hover:border-primary/50"
              >
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  📖
                </div>
                <div className="text-center">
                  <div className="font-semibold">Read Our Blog</div>
                  <div className="text-xs text-muted-foreground">Photography tips & tutorials</div>
                </div>
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate('/about')}
                className="h-auto p-4 flex flex-col items-center gap-2 hover:border-primary/50"
              >
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  💡
                </div>
                <div className="text-center">
                  <div className="font-semibold">About the Project</div>
                  <div className="text-xs text-muted-foreground">Learn our mission & vision</div>
                </div>
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate('/contact')}
                className="h-auto p-4 flex flex-col items-center gap-2 hover:border-primary/50"
              >
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  💬
                </div>
                <div className="text-center">
                  <div className="font-semibold">Get Support</div>
                  <div className="text-xs text-muted-foreground">Contact us for help</div>
                </div>
              </Button>
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default Help;