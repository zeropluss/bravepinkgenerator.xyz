import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, FileText, AlertTriangle, Scale, Users, Shield, Copyright } from "lucide-react";

const Terms = () => {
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
            Terms of Service
          </h1>
          <p className="text-lg text-muted-foreground mb-2">
            Please read these terms carefully before using our service
          </p>
          <p className="text-sm text-muted-foreground">
            Effective date: {new Date().toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </header>

        <main className="space-y-8">
          {/* Introduction */}
          <Card className="p-6 sm:p-8 border-primary/20 bg-primary/5">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-primary/10 rounded-lg">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-2xl font-semibold">Agreement to Terms</h2>
            </div>
            <div className="space-y-4 text-muted-foreground">
              <p className="text-lg leading-relaxed">
                Welcome to <strong className="text-foreground">Brave Pink Hero Green</strong>. 
                By accessing and using our website and services, you agree to comply with and be bound by these Terms of Service.
              </p>
              <p>
                If you do not agree with any part of these terms, please do not use our service.
              </p>
            </div>
          </Card>

          {/* Service Description */}
          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Shield className="w-5 h-5 text-blue-600" />
              </div>
              <h2 className="text-xl font-semibold">Service Description</h2>
            </div>
            <div className="space-y-4">
              <p className="text-muted-foreground">
                Brave Pink Hero Green provides a free, browser-based image editing tool that applies 
                duotone effects to your photos using pink and green color schemes.
              </p>
              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <div className="p-4 border border-green-200 rounded-lg">
                  <h4 className="font-semibold text-green-700 mb-2">What We Provide</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Free duotone image processing</li>
                    <li>• Browser-based editing (no uploads)</li>
                    <li>• Multiple color scheme options</li>
                    <li>• Mobile and desktop support</li>
                  </ul>
                </div>
                <div className="p-4 border border-blue-200 rounded-lg">
                  <h4 className="font-semibold text-blue-700 mb-2">What We Don't Provide</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Image storage or hosting</li>
                    <li>• Advanced editing features</li>
                    <li>• Commercial licensing</li>
                    <li>• Guaranteed uptime</li>
                  </ul>
                </div>
              </div>
            </div>
          </Card>

          {/* User Responsibilities */}
          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Users className="w-5 h-5 text-purple-600" />
              </div>
              <h2 className="text-xl font-semibold">User Responsibilities</h2>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-primary mb-3">Acceptable Use</h3>
                <p className="text-muted-foreground mb-4">
                  You agree to use our service responsibly and in accordance with applicable laws. You must not:
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground ml-4">
                  <li>• Upload illegal, harmful, or offensive content</li>
                  <li>• Use the service to violate any laws or regulations</li>
                  <li>• Attempt to interfere with or disrupt our service</li>
                  <li>• Use automated tools to access our service excessively</li>
                  <li>• Impersonate others or provide false information</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-green-700 mb-3">Content Guidelines</h3>
                <p className="text-muted-foreground mb-4">
                  While we don't store your images, you are responsible for the content you process:
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground ml-4">
                  <li>• Ensure you have rights to use and modify images</li>
                  <li>• Respect copyright and intellectual property rights</li>
                  <li>• Do not process inappropriate or harmful content</li>
                  <li>• Follow platform guidelines where you share processed images</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Intellectual Property */}
          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-pink-100 rounded-lg">
                <Copyright className="w-5 h-5 text-pink-600" />
              </div>
              <h2 className="text-xl font-semibold">Intellectual Property</h2>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-primary mb-3">Our Rights</h3>
                <p className="text-muted-foreground">
                  The Brave Pink Hero Green website, including its design, code, algorithms, and 
                  branding, are owned by us and protected by copyright and other intellectual 
                  property laws.
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold text-green-700 mb-3">Your Rights</h3>
                <div className="space-y-3 text-muted-foreground">
                  <p>
                    You retain full ownership of any images you process using our service. 
                    We claim no rights to your original content or processed images.
                  </p>
                  <p>
                    You are free to use, share, and commercialize the processed images as you wish, 
                    subject to any rights of third parties in the original content.
                  </p>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-blue-700 mb-3">License to Use</h3>
                <p className="text-muted-foreground">
                  We grant you a limited, non-exclusive, non-transferable license to use our service 
                  for personal and commercial purposes, subject to these terms.
                </p>
              </div>
            </div>
          </Card>

          {/* Disclaimers and Limitations */}
          <Card className="p-6 sm:p-8 border-orange-200 bg-orange-50/50">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-orange-100 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
              </div>
              <h2 className="text-xl font-semibold">Disclaimers and Limitations</h2>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-orange-700 mb-3">Service Availability</h3>
                <p className="text-muted-foreground text-sm">
                  We provide our service "as is" without warranties of any kind. We do not guarantee 
                  that our service will be uninterrupted, error-free, or meet your specific requirements.
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold text-red-700 mb-3">Limitation of Liability</h3>
                <div className="text-muted-foreground text-sm space-y-2">
                  <p>
                    To the maximum extent permitted by law, we shall not be liable for any indirect, 
                    incidental, special, consequential, or punitive damages resulting from your use of our service.
                  </p>
                  <p>
                    Our total liability shall not exceed $10 or the amount you paid us in the last 12 months, 
                    whichever is greater.
                  </p>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-purple-700 mb-3">User Data</h3>
                <p className="text-muted-foreground text-sm">
                  While we process images locally in your browser, you acknowledge that internet 
                  communication involves inherent security risks. You use our service at your own risk.
                </p>
              </div>
            </div>
          </Card>

          {/* Termination */}
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold mb-6">Termination</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-primary mb-2">Your Right to Terminate</h3>
                <p className="text-muted-foreground text-sm">
                  You may stop using our service at any time. Since we don't require accounts or store data, 
                  simply stop accessing the website.
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold text-red-700 mb-2">Our Right to Terminate</h3>
                <p className="text-muted-foreground text-sm">
                  We may restrict or terminate your access to our service if you violate these terms 
                  or engage in harmful activities. We may also discontinue the service with reasonable notice.
                </p>
              </div>
            </div>
          </Card>

          {/* Governing Law */}
          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gray-100 rounded-lg">
                <Scale className="w-5 h-5 text-gray-600" />
              </div>
              <h2 className="text-xl font-semibold">Governing Law</h2>
            </div>
            <div className="space-y-4 text-muted-foreground">
              <p>
                These terms are governed by and construed in accordance with applicable law. 
                Any disputes will be resolved through appropriate legal channels.
              </p>
              <p className="text-sm">
                If any provision of these terms is deemed invalid or unenforceable, the remaining 
                provisions will remain in full force and effect.
              </p>
            </div>
          </Card>

          {/* Changes to Terms */}
          <Card className="p-6 sm:p-8 bg-muted/50">
            <h2 className="text-xl font-semibold mb-4">Changes to These Terms</h2>
            <div className="space-y-3 text-muted-foreground">
              <p>
                We may update these Terms of Service from time to time to reflect changes in our 
                service, legal requirements, or business practices.
              </p>
              <p>
                When we make material changes, we will update the effective date and provide notice 
                through our website. Your continued use of the service after changes become effective 
                constitutes acceptance of the new terms.
              </p>
              <p className="text-sm">
                We encourage you to review these terms periodically to stay informed of your rights 
                and responsibilities.
              </p>
            </div>
          </Card>

          {/* Contact Information */}
          <Card className="p-6 sm:p-8 border-primary/20 bg-primary/5">
            <h2 className="text-xl font-semibold mb-4">Contact Us</h2>
            <div className="space-y-4">
              <p className="text-muted-foreground">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => navigate('/contact')}
                  className="bg-gradient-duotone hover:opacity-90 transition-opacity"
                >
                  Contact Form
                </Button>
                <Button
                  variant="outline"
                  onClick={() => navigate('/privacy')}
                >
                  Privacy Policy
                </Button>
                <Button
                  variant="outline"
                  onClick={() => navigate('/about')}
                >
                  About Us
                </Button>
              </div>
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default Terms;