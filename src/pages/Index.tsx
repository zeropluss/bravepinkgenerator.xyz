
import { useState, useCallback, useEffect } from "react";
import { useDebounce } from "use-debounce";
import { DropzoneUploader } from "@/components/DropzoneUploader";
import { DuotoneCanvas } from "@/components/DuotoneCanvas";
import { ActionsBar } from "@/components/ActionsBar";
import { ReverseToggle } from "@/components/ReverseToggle";
import { ColorToggle } from "@/components/ColorToggle";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Menu, X, Info, Mail, Shield, FileText, BookOpen, HelpCircle, Image } from "lucide-react";

interface ProcessedImage {
  url: string;
  filename: string;
  dimensions: { width: number; height: number };
}

const Index = () => {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [processedImage, setProcessedImage] = useState<ProcessedImage | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isReversed, setIsReversed] = useState(false);
  const [useClassicColors, setUseClassicColors] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Debounce the controls to prevent excessive processing
  const [debouncedIsReversed] = useDebounce(isReversed, 200);
  const [debouncedUseClassicColors] = useDebounce(useClassicColors, 200);

  const handleFileSelect = useCallback((file: File) => {
    setError(null);
    // Revoke previous processed image URL before setting new file
    setProcessedImage(prev => {
      if (prev?.url) {
        URL.revokeObjectURL(prev.url);
      }
      return null;
    });
    setOriginalFile(file);
    setIsProcessing(true);
  }, []);

  const handleReverseToggle = useCallback((checked: boolean) => {
    setIsReversed(checked);
  }, []);

  const handleColorToggle = useCallback((useClassic: boolean) => {
    setUseClassicColors(useClassic);
  }, []);

  const handleProcessingComplete = useCallback((url: string, dimensions: { width: number; height: number }) => {
    setProcessedImage(prev => {
      // Revoke previous URL before setting new one
      if (prev?.url) {
        URL.revokeObjectURL(prev.url);
      }
      
      return originalFile ? {
        url,
        filename: originalFile.name,
        dimensions
      } : null;
    });
    setIsProcessing(false);
  }, [originalFile]);

  const handleProcessingError = useCallback((errorMessage: string) => {
    setError(errorMessage);
    setIsProcessing(false);
  }, []);

  const handleReset = useCallback(() => {
    setProcessedImage(prev => {
      if (prev?.url) {
        URL.revokeObjectURL(prev.url);
      }
      return null;
    });
    setOriginalFile(null);
    setError(null);
    setIsProcessing(false);
    setIsReversed(false);
    setUseClassicColors(false);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      setProcessedImage(prev => {
        if (prev?.url) {
          URL.revokeObjectURL(prev.url);
        }
        return null;
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-surface pb-safe">
      {/* Navigation */}
      <nav className="border-b border-border/40 bg-background/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="font-bold text-lg bg-gradient-duotone bg-clip-text text-transparent">
              Brave Pink Hero Green
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <Link 
                to="/gallery" 
                className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
              >
                <Image className="w-4 h-4" />
                Gallery
              </Link>
              <Link 
                to="/blog" 
                className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                Blog
              </Link>
              <Link 
                to="/about" 
                className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
              >
                <Info className="w-4 h-4" />
                About
              </Link>
              <Link 
                to="/contact" 
                className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                Contact
              </Link>
              <Link 
                to="/help" 
                className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
              >
                <HelpCircle className="w-4 h-4" />
                Help
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-border/40 py-4 space-y-3">
              <Link 
                to="/gallery" 
                className="flex items-center gap-3 px-2 py-2 text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Image className="w-4 h-4" />
                Gallery
              </Link>
              <Link 
                to="/blog" 
                className="flex items-center gap-3 px-2 py-2 text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <BookOpen className="w-4 h-4" />
                Blog
              </Link>
              <Link 
                to="/about" 
                className="flex items-center gap-3 px-2 py-2 text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Info className="w-4 h-4" />
                About
              </Link>
              <Link 
                to="/contact" 
                className="flex items-center gap-3 px-2 py-2 text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Mail className="w-4 h-4" />
                Contact
              </Link>
              <Link 
                to="/privacy" 
                className="flex items-center gap-3 px-2 py-2 text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Shield className="w-4 h-4" />
                Privacy
              </Link>
              <Link 
                to="/terms" 
                className="flex items-center gap-3 px-2 py-2 text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <FileText className="w-4 h-4" />
                Terms
              </Link>
              <Link 
                to="/help" 
                className="flex items-center gap-3 px-2 py-2 text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <HelpCircle className="w-4 h-4" />
                Help
              </Link>
            </div>
          )}
        </div>
      </nav>

      <div className="container mx-auto px-4 py-4 sm:py-8 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-6 sm:mb-12">
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-2 sm:mb-4">
            Brave Pink Hero Green 1312
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            Pink × Green duotone. Local & private.
          </p>
          <p className="text-sm text-muted-foreground mt-2 px-2">
            Transform your photos with beautiful duotone effects. All processing happens in your browser.
          </p>
          <p className="text-sm text-muted-foreground mt-1 px-2">
            Now color-blind friendly — switch to classic if you prefer the original look.
          </p>
        </header>

        {/* Main content */}
        <main className="space-y-4 sm:space-y-8 pb-20 sm:pb-8">
          {!originalFile && !processedImage && (
            <Card className="p-4 sm:p-8 shadow-card mx-2 sm:mx-0">
              <DropzoneUploader onFileSelect={handleFileSelect} />
            </Card>
          )}

          {error && (
            <Card className="p-4 sm:p-6 border-destructive bg-destructive/5 mx-2 sm:mx-0">
              <div className="text-center">
                <p className="text-destructive font-medium mb-4">{error}</p>
                <button
                  onClick={handleReset}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors min-h-[44px]"
                >
                  Try Again
                </button>
              </div>
            </Card>
          )}

          {originalFile && (
            <>
              <Card className="p-4 sm:p-6 shadow-card mx-2 sm:mx-0">
                <DuotoneCanvas
                  file={originalFile}
                  onProcessingComplete={handleProcessingComplete}
                  onProcessingError={handleProcessingError}
                  isProcessing={isProcessing}
                  isReversed={debouncedIsReversed}
                  useClassicColors={debouncedUseClassicColors}
                />
              </Card>
              
              {/* Controls - Mobile optimized */}
              <Card className="p-4 sm:p-6 shadow-card mx-2 sm:mx-0">
                <div className="space-y-4">
                  <ColorToggle
                    useClassicColors={useClassicColors}
                    onToggle={handleColorToggle}
                    disabled={isProcessing}
                  />
                  <ReverseToggle
                    checked={isReversed}
                    onCheckedChange={handleReverseToggle}
                    disabled={isProcessing}
                  />
                </div>
              </Card>
            </>
          )}
        </main>

        {/* Footer */}
        <footer className="text-center mt-8 sm:mt-16 pt-8 border-t border-border px-2">
          <div className="max-w-2xl mx-auto space-y-6">
            {/* Main Footer Content */}
            <div>
              <p className="text-sm text-muted-foreground mb-4">
                All processing happens locally in your browser. Your photos never leave your device.
              </p>
              <p className="text-xs text-muted-foreground/70">
                A free, privacy-first duotone photo editor for creative minds.
              </p>
            </div>

            {/* Footer Links */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs">
              <Link 
                to="/gallery" 
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Gallery
              </Link>
              <Link 
                to="/blog" 
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Blog
              </Link>
              <Link 
                to="/about" 
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                About Us
              </Link>
              <Link 
                to="/contact" 
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Contact
              </Link>
              <Link 
                to="/privacy" 
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Privacy Policy
              </Link>
              <Link 
                to="/terms" 
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Terms of Service
              </Link>
            </div>

            {/* Developer Credit */}
            <div className="border-t border-border/50 pt-4">
              <p className="text-xs text-muted-foreground/70">
                Developed with ❤️ by{" "}
                <a 
                  href="https://instagram.com/marjono__" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-colors underline"
                >
                  @marjono__
                </a>
              </p>
              <p className="text-xs text-muted-foreground/50 mt-1">
                © {new Date().getFullYear()} Brave Pink Hero Green. All rights reserved.
              </p>
            </div>
          </div>
        <p className="text-xs text-muted-foreground mt-2">
          <a
            href="https://crystalupscaler.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline hover:text-primary/80"
          >
            CrystalUpscaler
          </a>
        </p>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
        
        {/* Mobile spacer to prevent sticky download from covering footer */}
        <div className="h-20 sm:hidden" aria-hidden="true" />
      </div>

      {/* Sticky bottom bar for mobile */}
      {processedImage && (
        <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t border-border pb-safe sm:hidden">
          <div className="p-4 pb-6">
            <ActionsBar
              processedImage={processedImage}
              onReset={handleReset}
              isMobile={true}
            />
          </div>
        </div>
      )}

      {/* Desktop actions */}
      {processedImage && (
        <div className="hidden sm:block">
          <ActionsBar
            processedImage={processedImage}
            onReset={handleReset}
            isMobile={false}
          />
        </div>
      )}
    </div>
  );
};

export default Index;
