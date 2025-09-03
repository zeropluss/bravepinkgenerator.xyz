import { useParams, useNavigate, Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Clock, User, Share2, Facebook, Twitter, Linkedin, ArrowRight } from "lucide-react";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  // Blog post content - in a real app this would come from a CMS or API
  const getPostContent = (slug: string) => {
    const posts: { [key: string]: any } = {
      "duotone-photography-guide": {
        title: "The Complete Guide to Duotone Photography: From Basics to Advanced Techniques",
        author: "marjono",
        date: "2025-09-03",
        readTime: "8 min read",
        tags: ["Photography", "Tutorial", "Design"],
        excerpt: "Discover the art of duotone photography and learn how pink and green color schemes can transform your images into striking visual masterpieces.",
        content: `
          <p>Duotone photography has become one of the most powerful techniques in modern digital art and design. By using just two colors to represent the shadows and highlights of an image, you can create stunning, artistic effects that capture attention and evoke emotion.</p>

          <h2>What is Duotone Photography?</h2>
          
          <p>Duotone is a photographic technique where an image is reproduced using only two colors - typically one for the shadows and another for the highlights. This technique originated in traditional printing but has found new life in digital photography and design.</p>

          <p>The beauty of duotone lies in its simplicity and impact. By stripping away the complexity of full-color images, duotone creates a focused, artistic interpretation that often feels more expressive than the original photograph.</p>

          <h2>Why Pink and Green Work So Well Together</h2>

          <p>Pink and green might seem like an unlikely color combination, but they create a compelling duotone effect for several psychological and aesthetic reasons:</p>

          <ul>
            <li><strong>Complementary Contrast:</strong> Pink (a warm tone) and green (a cool tone) create visual tension that draws the eye</li>
            <li><strong>Natural Harmony:</strong> These colors are found together in nature - think cherry blossoms against green leaves</li>
            <li><strong>Emotional Balance:</strong> Pink evokes warmth, love, and energy, while green represents growth, calm, and nature</li>
            <li><strong>Modern Aesthetic:</strong> This color combination has become synonymous with contemporary design and social media</li>
          </ul>

          <h2>Getting Started with Duotone Effects</h2>

          <h3>1. Choose the Right Base Image</h3>
          
          <p>Not every photograph works well as a duotone. The best candidates typically have:</p>
          
          <ul>
            <li>Strong contrast between light and dark areas</li>
            <li>Interesting textures and details</li>
            <li>Clear subject matter that won't be lost in the color mapping</li>
            <li>Good composition that remains compelling without color information</li>
          </ul>

          <h3>2. Understanding Color Mapping</h3>

          <p>In duotone processing, the darkest areas of your image become one color (usually green in our case), while the lightest areas become another color (pink). The mid-tones blend between these two colors, creating a gradient effect.</p>

          <p>This is exactly how our Brave Pink Hero Green tool works - it analyzes the luminance values of each pixel and maps them to the appropriate point on the pink-to-green color spectrum.</p>

          <h2>Advanced Techniques and Tips</h2>

          <h3>Texture Enhancement</h3>

          <p>Duotone effects can actually enhance the perception of texture in your images. Without the distraction of multiple colors, viewers focus more on the forms, lines, and textures present in the composition.</p>

          <h3>Mood and Atmosphere</h3>

          <p>Different duotone combinations evoke different moods:</p>

          <ul>
            <li><strong>Pink highlights, green shadows:</strong> Creates a dreamy, romantic atmosphere</li>
            <li><strong>Green highlights, pink shadows:</strong> Produces a more mysterious, otherworldly feeling</li>
            <li><strong>Subtle intensity:</strong> Lighter tones create soft, ethereal effects</li>
            <li><strong>High contrast:</strong> Bold, saturated colors make dramatic, eye-catching images</li>
          </ul>

          <h2>Creative Applications</h2>

          <h3>Portrait Photography</h3>

          <p>Duotone effects work exceptionally well with portrait photography. The simplified color palette draws attention to facial features, expressions, and emotions while creating an artistic interpretation of the subject.</p>

          <h3>Landscape Photography</h3>

          <p>Natural landscapes take on an surreal, almost alien quality when processed with pink and green duotones. This technique is particularly effective for sunset/sunrise shots, forest scenes, and mountain landscapes.</p>

          <h3>Street Photography</h3>

          <p>Urban scenes can become more dramatic and stylized with duotone treatment. The contrast between architectural elements and human subjects becomes more pronounced.</p>

          <h2>Technical Considerations</h2>

          <h3>Resolution and Quality</h3>

          <p>When creating duotone effects, start with the highest quality image possible. While the color information will be simplified, detail and sharpness remain crucial for a professional result.</p>

          <h3>Contrast Adjustments</h3>

          <p>Before applying duotone effects, consider adjusting the contrast of your original image. Higher contrast images often produce more dramatic duotone results.</p>

          <h2>Privacy and Local Processing</h2>

          <p>One of the unique advantages of using tools like Brave Pink Hero Green is privacy. Unlike cloud-based editors, all processing happens locally in your browser. This means:</p>

          <ul>
            <li>Your original images never leave your device</li>
            <li>No upload wait times or file size limitations</li>
            <li>Complete control over your creative process</li>
            <li>No concerns about data privacy or image rights</li>
          </ul>

          <h2>Future Trends</h2>

          <p>Duotone photography continues to evolve with digital technology. We're seeing increased use in:</p>

          <ul>
            <li>Social media marketing and branding</li>
            <li>Web design and user interfaces</li>
            <li>Print design and packaging</li>
            <li>Motion graphics and video editing</li>
          </ul>

          <h2>Getting Started Today</h2>

          <p>The best way to master duotone photography is to experiment. Try our Brave Pink Hero Green tool with different types of images and see how the pink and green combination transforms your photos.</p>

          <p>Remember, there's no right or wrong way to create duotone effects - it's about finding the combination that best expresses your artistic vision and emotional intent.</p>

          <p>Start with simple, high-contrast images and gradually work your way up to more complex compositions. With practice, you'll develop an intuitive understanding of which images work best for duotone treatment and how to achieve the most impactful results.</p>
        `,
        relatedPosts: [
          {
            title: "Color Theory in Duotone Design: Pink and Green Psychology",
            slug: "color-theory-duotone"
          },
          {
            title: "Creating Eye-Catching Social Media Content with Duotone Effects",
            slug: "duotone-social-media"
          }
        ]
      },
      "privacy-first-photo-editing": {
        title: "Why Privacy-First Photo Editing Matters in 2025", 
        author: "marjono",
        date: "2025-09-02",
        readTime: "6 min read",
        tags: ["Privacy", "Technology", "Photography"],
        excerpt: "Explore the importance of keeping your photos private while editing and how browser-based tools are revolutionizing digital photography.",
        content: `
          <p>In an era where data privacy concerns are at an all-time high, photographers and casual users alike are becoming increasingly aware of how their images are handled by online editing services. The rise of privacy-first photo editing tools represents a fundamental shift in how we think about digital creativity and personal data protection.</p>

          <h2>The Current State of Photo Privacy</h2>

          <p>Traditional online photo editors require users to upload their images to remote servers for processing. While convenient, this approach raises several privacy concerns:</p>

          <ul>
            <li><strong>Data Storage:</strong> Your images may be stored on company servers indefinitely</li>
            <li><strong>Third-Party Access:</strong> Cloud-based services may analyze your images for various purposes</li>
            <li><strong>Data Breaches:</strong> Centralized storage creates attractive targets for hackers</li>
            <li><strong>Terms of Service:</strong> Many services claim broad rights to use uploaded content</li>
          </ul>

          <h2>The Browser-Based Revolution</h2>

          <p>Modern web browsers have become incredibly powerful computing platforms. With technologies like HTML5 Canvas, WebAssembly, and advanced JavaScript engines, browsers can now perform complex image processing tasks that previously required server-side computation.</p>

          <h3>Key Advantages of Client-Side Processing</h3>

          <ul>
            <li><strong>Complete Privacy:</strong> Images never leave your device</li>
            <li><strong>Instant Processing:</strong> No upload/download delays</li>
            <li><strong>No File Size Limits:</strong> Process images of any size your device can handle</li>
            <li><strong>Offline Capability:</strong> Many tools work without internet connection</li>
            <li><strong>Cost Efficiency:</strong> No server costs means free tools for users</li>
          </ul>

          <h2>How Brave Pink Hero Green Protects Your Privacy</h2>

          <p>Our duotone photo editor exemplifies the privacy-first approach:</p>

          <h3>Local Processing Only</h3>
          <p>When you upload an image to Brave Pink Hero Green, it's processed entirely within your web browser using JavaScript and HTML5 Canvas technology. The image data never travels over the internet.</p>

          <h3>No Data Collection</h3>
          <p>We don't collect, store, or analyze your images in any way. There are no user accounts, no image galleries, and no tracking of your creative work.</p>

          <h3>Temporary Memory Usage</h3>
          <p>Images are held in your browser's temporary memory only while you're actively editing. Once you close the tab or navigate away, all image data is immediately cleared.</p>

          <h2>Technical Deep Dive: How It Works</h2>

          <h3>Canvas API</h3>
          <p>The HTML5 Canvas API provides powerful image manipulation capabilities directly in the browser. Our tool uses this to:</p>

          <ul>
            <li>Read pixel data from uploaded images</li>
            <li>Analyze luminance values</li>
            <li>Apply color mapping algorithms</li>
            <li>Render the final duotone effect</li>
          </ul>

          <h3>File API</h3>
          <p>The File API allows web applications to work with local files without uploading them. This enables our drag-and-drop interface while maintaining complete privacy.</p>

          <h3>Blob URLs</h3>
          <p>Processed images are made available for download using blob URLs - temporary references that exist only in your browser session.</p>

          <h2>Performance Considerations</h2>

          <h3>Device Capabilities</h3>
          <p>Since all processing happens on your device, performance depends on your hardware:</p>

          <ul>
            <li><strong>CPU Power:</strong> Faster processors handle larger images more quickly</li>
            <li><strong>Available RAM:</strong> More memory allows processing of higher resolution images</li>
            <li><strong>Browser Optimization:</strong> Modern browsers are highly optimized for these tasks</li>
          </ul>

          <h3>Optimization Techniques</h3>
          <p>Privacy-first editors like ours employ several optimization strategies:</p>

          <ul>
            <li>Efficient algorithms that minimize computational overhead</li>
            <li>Progressive processing for responsive user interfaces</li>
            <li>Memory management to prevent browser crashes</li>
            <li>Debounced controls to avoid excessive reprocessing</li>
          </ul>

          <h2>The Broader Privacy Landscape</h2>

          <h3>Regulatory Changes</h3>
          <p>Privacy regulations like GDPR, CCPA, and emerging legislation worldwide are pushing companies toward more privacy-conscious practices. Browser-based tools naturally comply with these requirements by not collecting personal data.</p>

          <h3>User Awareness</h3>
          <p>Modern users are increasingly sophisticated about privacy concerns. They value tools that respect their data and provide transparency about how their information is handled.</p>

          <h2>Limitations and Trade-offs</h2>

          <p>While privacy-first photo editing offers significant advantages, there are some limitations to consider:</p>

          <h3>Feature Complexity</h3>
          <p>Some advanced features that require machine learning models or cloud-based AI may be challenging to implement client-side.</p>

          <h3>Device Requirements</h3>
          <p>Older devices or browsers may struggle with intensive image processing tasks.</p>

          <h3>Collaboration Features</h3>
          <p>Real-time collaboration and cloud sync features require different privacy-preserving approaches.</p>

          <h2>Future Directions</h2>

          <h3>WebAssembly</h3>
          <p>WebAssembly (WASM) allows near-native performance for complex algorithms, enabling even more sophisticated client-side image processing.</p>

          <h3>Progressive Web Apps</h3>
          <p>PWAs can provide app-like experiences while maintaining the privacy benefits of browser-based tools.</p>

          <h3>Federated Learning</h3>
          <p>New techniques allow AI models to be trained across devices without sharing raw data, potentially enabling privacy-preserving intelligent features.</p>

          <h2>Making the Switch</h2>

          <p>Transitioning to privacy-first photo editing tools is easier than ever:</p>

          <ol>
            <li><strong>Try browser-based tools:</strong> Experiment with tools like Brave Pink Hero Green for your regular editing needs</li>
            <li><strong>Evaluate your privacy requirements:</strong> Consider which images truly need cloud processing vs. local editing</li>
            <li><strong>Bookmark reliable tools:</strong> Build a collection of trustworthy privacy-first editors for different needs</li>
            <li><strong>Stay informed:</strong> Keep up with developments in client-side image processing technology</li>
          </ol>

          <h2>Conclusion</h2>

          <p>Privacy-first photo editing represents more than just a technical approach - it's a philosophy that puts user control and data protection at the center of the creative process. As technology continues to evolve, we can expect to see even more powerful and sophisticated tools that respect user privacy while delivering professional-quality results.</p>

          <p>By choosing privacy-first tools like Brave Pink Hero Green, you're not just protecting your personal data - you're supporting a more ethical and sustainable approach to digital creativity that benefits everyone.</p>
        `,
        relatedPosts: [
          {
            title: "The Complete Guide to Duotone Photography: From Basics to Advanced Techniques",
            slug: "duotone-photography-guide"
          }
        ]
      }
    };

    return posts[slug] || null;
  };

  const post = getPostContent(slug || "");

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-surface pb-safe flex items-center justify-center">
        <Card className="p-8 text-center max-w-md mx-4">
          <h1 className="text-2xl font-bold mb-4">Post Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The blog post you're looking for doesn't exist or has been moved.
          </p>
          <Button onClick={() => navigate('/blog')}>
            Back to Blog
          </Button>
        </Card>
      </div>
    );
  }

  const shareUrl = `https://bravepinkgenerator.xyz/blog/${slug}`;
  const shareText = `Check out this article: ${post.title}`;

  const shareToTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, '_blank');
  };

  const shareToFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank');
  };

  const shareToLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-surface pb-safe">
      <div className="container mx-auto px-4 py-4 sm:py-8 max-w-4xl">
        {/* Header */}
        <header className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate('/blog')}
            className="mb-6 -ml-2"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Button>
          
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 mb-6 text-muted-foreground">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags.map((tag: string) => (
                <span key={tag} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full border border-primary/20">
                  {tag}
                </span>
              ))}
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              {post.excerpt}
            </p>
          </div>
        </header>

        <main>
          {/* Article Content */}
          <Card className="p-6 sm:p-8 mb-8">
            <div 
              className="prose prose-gray max-w-none prose-headings:font-bold prose-h2:text-2xl prose-h3:text-xl prose-p:leading-relaxed prose-ul:space-y-2 prose-li:leading-relaxed"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </Card>

          {/* Share Buttons */}
          <Card className="p-6 sm:p-8 mb-8">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Share2 className="w-5 h-5" />
                Share this article
              </h3>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={shareToTwitter}
                  className="hover:bg-blue-50 hover:border-blue-200"
                >
                  <Twitter className="w-4 h-4 mr-2" />
                  Twitter
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={shareToFacebook}
                  className="hover:bg-blue-50 hover:border-blue-200"
                >
                  <Facebook className="w-4 h-4 mr-2" />
                  Facebook
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={shareToLinkedIn}
                  className="hover:bg-blue-50 hover:border-blue-200"
                >
                  <Linkedin className="w-4 h-4 mr-2" />
                  LinkedIn
                </Button>
              </div>
            </div>
          </Card>

          {/* Related Posts */}
          {post.relatedPosts && post.relatedPosts.length > 0 && (
            <Card className="p-6 sm:p-8 mb-8">
              <h3 className="text-xl font-semibold mb-6">Related Articles</h3>
              <div className="space-y-4">
                {post.relatedPosts.map((relatedPost: any) => (
                  <Link
                    key={relatedPost.slug}
                    to={`/blog/${relatedPost.slug}`}
                    className="block p-4 rounded-lg border border-border hover:border-primary/30 hover:bg-primary/5 transition-colors group"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium group-hover:text-primary transition-colors flex-1">
                        {relatedPost.title}
                      </h4>
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 ml-4" />
                    </div>
                  </Link>
                ))}
              </div>
            </Card>
          )}

          {/* Call to Action */}
          <Card className="p-6 sm:p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-4">Ready to Try Duotone Photography?</h3>
              <p className="text-muted-foreground mb-6">
                Transform your photos with our free, privacy-first duotone editor. 
                Create stunning pink and green effects in seconds.
              </p>
              <Button asChild className="bg-gradient-duotone hover:opacity-90 transition-opacity">
                <Link to="/">
                  Start Editing Now
                </Link>
              </Button>
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default BlogPost;