import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-[#861F41] to-[#2D1B20] text-white">
      {/* Background Pattern Overlay */}
      <div className="absolute inset-0 bg-black/20"></div>
      
      {/* Hero Content */}
      <div className="relative container mx-auto px-4 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Excellence in IT at
                <span className="block text-[#F77F00]">Virginia Tech</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 leading-relaxed">
                Pioneering the future of technology education through innovative programs, 
                cutting-edge research, and industry partnerships.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-[#F77F00] hover:bg-[#E86D00] text-white px-8 py-3 text-lg font-semibold"
              >
                Apply Now
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white text-white hover:bg-white hover:text-[#861F41] px-8 py-3 text-lg font-semibold"
              >
                Explore Programs
              </Button>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/20">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-[#F77F00]">500+</div>
                <div className="text-sm text-gray-200">Students</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-[#F77F00]">95%</div>
                <div className="text-sm text-gray-200">Job Placement</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-[#F77F00]">50+</div>
                <div className="text-sm text-gray-200">Industry Partners</div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/d96e8f71-52fe-43ee-984c-cb2472a3bde1.png"
                alt="Virginia Tech IT students working on advanced technology projects"
                className="rounded-lg shadow-2xl"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-72 h-72 bg-[#F77F00]/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-4 -right-4 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          className="w-full h-16 fill-white"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  )
}