import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, MessageSquare, Send, Instagram, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission (since this is a client-side only app)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Message Sent!",
        description: "Thank you for your message. We'll get back to you soon.",
      });
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = formData.name && formData.email && formData.subject && formData.message;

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
            Contact Us
          </h1>
          <p className="text-lg text-muted-foreground">
            Get in touch with questions, feedback, or collaboration ideas
          </p>
        </header>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <MessageSquare className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold">Send us a Message</h2>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">
                      Name *
                    </label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder="Your full name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">
                      Email *
                    </label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium">
                    Subject *
                  </label>
                  <Input
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => handleInputChange("subject", e.target.value)}
                    placeholder="What is your message about?"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    placeholder="Tell us more about your question, feedback, or idea..."
                    className="min-h-[120px]"
                    required
                  />
                </div>
                
                <Button
                  type="submit"
                  disabled={!isFormValid || isSubmitting}
                  className="w-full bg-gradient-duotone hover:opacity-90 transition-opacity"
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </div>

          {/* Contact Information & Social */}
          <div className="space-y-6">
            {/* Office Location & Map */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Mail className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold">Visit Our Studio</h3>
              </div>
              
              <div className="space-y-4">
                <div className="text-sm">
                  <h4 className="font-medium mb-2">Creative Studio Location</h4>
                  <p className="text-muted-foreground">
                    123 Design District Street<br/>
                    Creative Quarter, NY 10001<br/>
                    United States
                  </p>
                </div>
                
                <div className="rounded-lg overflow-hidden border">
                  <iframe
                    width="100%"
                    height="200"
                    frameBorder="0"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095919355!2d-74.00425368459418!3d40.74844797932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1647043822870!5m2!1sen!2sus"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Brave Pink Hero Green Studio Location"
                  ></iframe>
                </div>
                
                <div className="bg-gradient-to-br from-primary/5 to-secondary/5 p-3 rounded-lg">
                  <img 
                    src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=250&h=150&fit=crop"
                    alt="Modern creative studio workspace with design tools"
                    className="w-full h-20 rounded object-cover mb-2"
                  />
                  <p className="text-xs text-muted-foreground">
                    Our creative studio where we design and develop innovative photo editing tools.
                    Drop by for a coffee and chat about photography!
                  </p>
                </div>
              </div>
            </Card>

            {/* Contact Info */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Mail className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold">Get in Touch</h3>
              </div>
              <div className="space-y-4 text-sm">
                <div>
                  <h4 className="font-medium mb-2">Contact Information</h4>
                  <div className="space-y-1 text-muted-foreground">
                    <p>📧 hello@bravepinkgenerator.xyz</p>
                    <p>📞 +1 (555) 123-PINK</p>
                    <p>🕒 Mon-Fri 9AM-6PM EST</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Response Time</h4>
                  <p className="text-muted-foreground">
                    We typically respond within 24-48 hours during business days.
                  </p>
                </div>
              </div>
            </Card>

            {/* Social Media */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-pink-100 rounded-lg">
                  <Instagram className="w-5 h-5 text-pink-600" />
                </div>
                <h3 className="text-lg font-semibold">Follow Us</h3>
              </div>
              <div className="space-y-3">
                <a
                  href="https://instagram.com/marjono__"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-colors group"
                >
                  <Instagram className="w-5 h-5 text-pink-600" />
                  <div className="flex-1">
                    <div className="font-medium group-hover:text-primary transition-colors">
                      @marjono__
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Follow for updates and behind-the-scenes content
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              </div>
            </Card>

            {/* FAQ Quick Links */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Quick Help</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <h4 className="font-medium text-primary mb-1">Common Questions:</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Is my data safe? Yes, everything processes locally.</li>
                    <li>• Supported formats? JPG, PNG, WebP.</li>
                    <li>• Mobile friendly? Absolutely!</li>
                    <li>• Cost? Free to use, always.</li>
                  </ul>
                </div>
                <div className="pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate('/privacy')}
                    className="w-full"
                  >
                    Privacy Policy
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Additional Information */}
        <Card className="p-6 sm:p-8 mt-8 bg-gradient-to-br from-primary/5 to-secondary/5">
          <h2 className="text-xl font-semibold mb-4">We'd Love to Hear From You</h2>
          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <div>
              <h3 className="font-medium text-primary mb-2">Feature Requests</h3>
              <p className="text-muted-foreground">
                Have an idea for a new feature or improvement? We're always looking to 
                make our tool better based on user feedback.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-green-700 mb-2">Bug Reports</h3>
              <p className="text-muted-foreground">
                Found a bug or experiencing issues? Let us know the details and 
                we'll work on fixing it as quickly as possible.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-pink-700 mb-2">Collaborations</h3>
              <p className="text-muted-foreground">
                Interested in collaborating or integrating our tool? 
                We're open to partnership opportunities and API discussions.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Contact;