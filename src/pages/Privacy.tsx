import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Shield, Eye, Cookie, Database, Lock, AlertCircle } from "lucide-react";

const Privacy = () => {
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
            Privacy Policy
          </h1>
          <p className="text-lg text-muted-foreground mb-2">
            Your privacy is our top priority
          </p>
          <p className="text-sm text-muted-foreground">
            Last updated: {new Date().toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </header>

        <main className="space-y-8">
          {/* Privacy Overview */}
          <Card className="p-6 sm:p-8 border-primary/20 bg-primary/5">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-2xl font-semibold">Privacy-First by Design</h2>
            </div>
            <div className="space-y-4 text-muted-foreground">
              <p className="text-lg leading-relaxed">
                <strong className="text-foreground">Brave Pink Hero Green</strong> is built with privacy as the foundation. 
                All image processing happens directly in your web browser - your photos never leave your device.
              </p>
              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <Lock className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-green-800">No uploads required</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <Database className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-medium text-blue-800">No data stored</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Information We Collect */}
          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Eye className="w-5 h-5 text-blue-600" />
              </div>
              <h2 className="text-xl font-semibold">Information We Collect</h2>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-primary mb-3">Personal Information</h3>
                <p className="text-muted-foreground mb-4">
                  We collect minimal personal information only when you voluntarily provide it:
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground ml-4">
                  <li>• <strong>Contact forms:</strong> Name and email address when you contact us</li>
                  <li>• <strong>Communications:</strong> Any information you include in messages to us</li>
                  <li>• <strong>Images:</strong> We never collect, store, or access your uploaded images</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-green-700 mb-3">Technical Information</h3>
                <p className="text-muted-foreground mb-4">
                  We may collect basic technical information to improve our service:
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground ml-4">
                  <li>• <strong>Browser information:</strong> Browser type and version</li>
                  <li>• <strong>Device information:</strong> Screen size and device type for responsive design</li>
                  <li>• <strong>Usage analytics:</strong> Page views and feature usage (anonymized)</li>
                  <li>• <strong>Performance data:</strong> Loading times and error reports</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* How We Use Information */}
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold mb-6">How We Use Your Information</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-primary">Service Improvement</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Respond to your inquiries and support requests</li>
                  <li>• Improve website performance and user experience</li>
                  <li>• Fix bugs and technical issues</li>
                  <li>• Develop new features based on usage patterns</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="font-semibold text-green-700">Communication</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Send responses to contact form submissions</li>
                  <li>• Provide technical support</li>
                  <li>• Share important updates (only if requested)</li>
                  <li>• Notify about security issues affecting users</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Google AdSense and Cookies */}
          <Card className="p-6 sm:p-8 border-orange-200 bg-orange-50/50">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Cookie className="w-5 h-5 text-orange-600" />
              </div>
              <h2 className="text-xl font-semibold">Cookies and Third-Party Services</h2>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-orange-700 mb-3">Google AdSense</h3>
                <p className="text-muted-foreground mb-4">
                  We use Google AdSense to display advertisements that help support this free service. 
                  AdSense may use cookies and similar technologies to:
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground ml-4">
                  <li>• Show personalized ads based on your previous visits to this website</li>
                  <li>• Show personalized ads based on your visits to other websites</li>
                  <li>• Measure ad effectiveness and prevent ad fraud</li>
                </ul>
                <div className="mt-4 p-3 bg-orange-100 rounded-lg">
                  <p className="text-sm text-orange-800">
                    You can opt out of personalized advertising by visiting 
                    <a 
                      href="https://www.google.com/settings/ads" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="font-medium underline hover:text-orange-600 transition-colors ml-1"
                    >
                      Google Ads Settings
                    </a>
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-blue-700 mb-3">Other Cookies</h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm font-medium">Essential Cookies</h4>
                    <p className="text-xs text-muted-foreground">Required for basic website functionality</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium">Analytics Cookies</h4>
                    <p className="text-xs text-muted-foreground">Help us understand how visitors use our website</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium">Preference Cookies</h4>
                    <p className="text-xs text-muted-foreground">Remember your settings and preferences</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Data Security */}
          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-green-100 rounded-lg">
                <Lock className="w-5 h-5 text-green-600" />
              </div>
              <h2 className="text-xl font-semibold">Data Security</h2>
            </div>
            <div className="space-y-4">
              <p className="text-muted-foreground">
                We implement appropriate security measures to protect your personal information:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 border border-green-200 rounded-lg">
                  <h4 className="font-semibold text-green-700 mb-2">Client-Side Processing</h4>
                  <p className="text-sm text-muted-foreground">
                    All image processing happens in your browser, ensuring your photos never 
                    leave your device.
                  </p>
                </div>
                <div className="p-4 border border-blue-200 rounded-lg">
                  <h4 className="font-semibold text-blue-700 mb-2">HTTPS Encryption</h4>
                  <p className="text-sm text-muted-foreground">
                    All communication between your browser and our servers is encrypted using 
                    industry-standard SSL/TLS.
                  </p>
                </div>
                <div className="p-4 border border-purple-200 rounded-lg">
                  <h4 className="font-semibold text-purple-700 mb-2">No Data Storage</h4>
                  <p className="text-sm text-muted-foreground">
                    We don't store your images or personal files on our servers, eliminating 
                    the risk of data breaches.
                  </p>
                </div>
                <div className="p-4 border border-pink-200 rounded-lg">
                  <h4 className="font-semibold text-pink-700 mb-2">Regular Updates</h4>
                  <p className="text-sm text-muted-foreground">
                    We regularly update our security practices and software to protect 
                    against new threats.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Your Rights */}
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold mb-6">Your Rights</h2>
            <div className="space-y-4">
              <p className="text-muted-foreground">
                You have the following rights regarding your personal information:
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-medium">Access</h4>
                    <p className="text-sm text-muted-foreground">Request information about what personal data we have</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-medium">Correction</h4>
                    <p className="text-sm text-muted-foreground">Request correction of inaccurate personal information</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-medium">Deletion</h4>
                    <p className="text-sm text-muted-foreground">Request deletion of your personal information</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-medium">Portability</h4>
                    <p className="text-sm text-muted-foreground">Request a copy of your data in a portable format</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Contact Information */}
          <Card className="p-6 sm:p-8 border-primary/20 bg-primary/5">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                <AlertCircle className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-4">Questions About This Policy?</h2>
                <p className="text-muted-foreground mb-4">
                  If you have any questions about this Privacy Policy, your data, or your rights, 
                  please don't hesitate to contact us.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button
                    onClick={() => navigate('/contact')}
                    className="bg-gradient-duotone hover:opacity-90 transition-opacity"
                  >
                    Contact Us
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => navigate('/about')}
                  >
                    Learn More About Us
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Policy Updates */}
          <Card className="p-6 sm:p-8 bg-muted/50">
            <h2 className="text-xl font-semibold mb-4">Policy Updates</h2>
            <div className="space-y-3 text-muted-foreground">
              <p>
                We may update this Privacy Policy from time to time to reflect changes in our 
                practices, services, or legal requirements.
              </p>
              <p>
                When we make significant changes, we will notify users by updating the "Last updated" 
                date at the top of this policy and, when appropriate, provide additional notice 
                through our website or contact information.
              </p>
              <p className="text-sm">
                We encourage you to review this Privacy Policy periodically to stay informed about 
                how we protect your privacy.
              </p>
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default Privacy;