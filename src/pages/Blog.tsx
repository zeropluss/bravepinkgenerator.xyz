import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User, Tag, ArrowRight } from "lucide-react";

const Blog = () => {
  const navigate = useNavigate();

  const blogPosts = [
    {
      id: "duotone-photography-guide",
      title: "The Complete Guide to Duotone Photography: From Basics to Advanced Techniques",
      excerpt: "Discover the art of duotone photography and learn how pink and green color schemes can transform your images into striking visual masterpieces.",
      author: "marjono",
      date: "2025-09-03",
      readTime: "8 min read",
      tags: ["Photography", "Tutorial", "Design"],
      featured: true
    },
    {
      id: "privacy-first-photo-editing",
      title: "Why Privacy-First Photo Editing Matters in 2025",
      excerpt: "Explore the importance of keeping your photos private while editing and how browser-based tools are revolutionizing digital photography.",
      author: "marjono", 
      date: "2025-09-02",
      readTime: "6 min read",
      tags: ["Privacy", "Technology", "Photography"]
    },
    {
      id: "color-theory-duotone",
      title: "Color Theory in Duotone Design: Pink and Green Psychology",
      excerpt: "Understanding how pink and green colors work together psychologically and how to use this knowledge for more impactful visual designs.",
      author: "marjono",
      date: "2025-09-01", 
      readTime: "7 min read",
      tags: ["Design", "Psychology", "Color Theory"]
    },
    {
      id: "mobile-photo-editing-tips",
      title: "Mobile Photo Editing: 10 Tips for Better Results on Your Phone",
      excerpt: "Master mobile photo editing with these professional tips that work perfectly with browser-based editors like Brave Pink Hero Green.",
      author: "marjono",
      date: "2025-08-31",
      readTime: "5 min read", 
      tags: ["Mobile", "Tips", "Photography"]
    },
    {
      id: "duotone-social-media",
      title: "Creating Eye-Catching Social Media Content with Duotone Effects",
      excerpt: "Learn how duotone effects can make your social media posts stand out and increase engagement across all platforms.",
      author: "marjono",
      date: "2025-08-30",
      readTime: "6 min read",
      tags: ["Social Media", "Marketing", "Design"]
    }
  ];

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
            Photography & Design Blog
          </h1>
          <p className="text-lg text-muted-foreground">
            Insights, tutorials, and inspiration for creative minds
          </p>
        </header>

        <main className="space-y-8">
          {/* Featured Post */}
          {blogPosts.filter(post => post.featured).map((post) => (
            <Card key={post.id} className="p-6 sm:p-8 border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
              <div className="grid lg:grid-cols-3 gap-6 mb-6">
                <div className="lg:col-span-2">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                      Featured
                    </span>
                    <span className="text-xs text-muted-foreground">Latest Post</span>
                  </div>
                  
                  <h2 className="text-2xl sm:text-3xl font-bold mb-4 leading-tight">
                    <Link 
                      to={`/blog/${post.id}`}
                      className="hover:text-primary transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                
                <div className="flex flex-col gap-4">
                  <img 
                    src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=250&fit=crop&crop=center"
                    alt="Professional photography setup with cameras and lighting equipment"
                    className="w-full h-40 rounded-lg object-cover"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <img 
                      src="https://images.unsplash.com/photo-1542744094-24638eff58bb?w=200&h=120&fit=crop"
                      alt="Colorful duotone photo effect example"
                      className="w-full h-20 rounded object-cover"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=200&h=120&fit=crop"
                      alt="Portrait photography with artistic lighting"
                      className="w-full h-20 rounded object-cover"
                    />
                  </div>
                </div>
              </div>
              
              <p className="text-muted-foreground mb-6 leading-relaxed lg:hidden">
                {post.excerpt}
              </p>
              
              <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {post.author}
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long', 
                    day: 'numeric'
                  })}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {post.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-background/60 text-xs rounded-full border">
                    {tag}
                  </span>
                ))}
              </div>
              
              <Button asChild className="bg-gradient-duotone hover:opacity-90 transition-opacity">
                <Link to={`/blog/${post.id}`}>
                  Read Full Article
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </Card>
          ))}

          {/* Recent Posts Grid */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Recent Articles</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {blogPosts.filter(post => !post.featured).map((post, index) => {
                const postImages = [
                  "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=200&fit=crop", // Privacy/security theme
                  "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=300&h=200&fit=crop", // Color theory/design
                  "https://images.unsplash.com/photo-1512428813834-c702c7702b65?w=300&h=200&fit=crop", // Mobile photography
                  "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop"  // Social media
                ];
                
                return (
                  <Card key={post.id} className="p-6 hover:border-primary/30 transition-colors group overflow-hidden">
                    <div className="mb-4">
                      <img 
                        src={postImages[index] || postImages[0]}
                        alt={`Visual representation of ${post.title}`}
                        className="w-full h-40 rounded-lg object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    
                    <h3 className="text-xl font-semibold mb-3 leading-tight">
                      <Link 
                        to={`/blog/${post.id}`}
                        className="group-hover:text-primary transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {post.excerpt}
                    </p>
                  
                  <div className="flex flex-wrap items-center gap-3 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(post.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric'
                      })}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="px-2 py-1 bg-muted text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    asChild
                    className="p-0 h-auto font-medium group-hover:text-primary transition-colors"
                  >
                    <Link to={`/blog/${post.id}`}>
                      Read More →
                    </Link>
                  </Button>
                </Card>
                );
              })}
            </div>
          </div>

          {/* Newsletter Signup */}
          <Card className="p-6 sm:p-8 bg-gradient-to-br from-green-50 to-pink-50 border-primary/20">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold mb-4">Stay Updated</h2>
              <p className="text-muted-foreground mb-6">
                Get notified when we publish new articles about photography, design, and creative techniques.
                No spam, just valuable content delivered to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input 
                  type="email" 
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-2 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <Button className="bg-gradient-duotone hover:opacity-90 transition-opacity">
                  Subscribe
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                By subscribing, you agree to our <Link to="/privacy" className="underline hover:text-primary">Privacy Policy</Link>.
              </p>
            </div>
          </Card>

          {/* Categories */}
          <Card className="p-6 sm:p-8">
            <h2 className="text-2xl font-bold mb-6">Explore Topics</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { name: "Photography", count: 12, color: "bg-pink-100 text-pink-700" },
                { name: "Design", count: 8, color: "bg-green-100 text-green-700" },
                { name: "Tutorial", count: 15, color: "bg-blue-100 text-blue-700" },
                { name: "Tips & Tricks", count: 10, color: "bg-purple-100 text-purple-700" },
                { name: "Technology", count: 6, color: "bg-orange-100 text-orange-700" },
                { name: "Creative Process", count: 9, color: "bg-teal-100 text-teal-700" }
              ].map((category) => (
                <div key={category.name} className="flex items-center justify-between p-3 rounded-lg border hover:border-primary/30 transition-colors group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                    <span className="group-hover:text-primary transition-colors">{category.name}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{category.count}</span>
                </div>
              ))}
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default Blog;