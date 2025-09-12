import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function ProgramOverview() {
  const programs = [
    {
      title: "Computer Science",
      description: "Comprehensive study of algorithms, software engineering, and computational theory.",
      highlights: ["AI & Machine Learning", "Software Development", "Research Opportunities"],
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/30242df0-9913-41dc-94a0-f197a8654575.png"
    },
    {
      title: "Information Technology",
      description: "Practical approach to managing and implementing technology solutions.",
      highlights: ["System Administration", "Network Security", "Cloud Computing"],
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/1997617a-beb6-480a-aa99-1424303b573f.png"
    },
    {
      title: "Cybersecurity",
      description: "Advanced training in protecting digital assets and information systems.",
      highlights: ["Ethical Hacking", "Digital Forensics", "Risk Management"],
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/32443311-bdfd-4981-a094-1384b14fd7d7.png"
    },
    {
      title: "Data Analytics",
      description: "Transform data into actionable insights using cutting-edge tools and techniques.",
      highlights: ["Big Data Processing", "Statistical Analysis", "Business Intelligence"],
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/3659f961-cff6-48b0-9515-298a1467fddb.png"
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-[#861F41]">Programs</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover world-class IT programs designed to prepare you for leadership roles 
            in technology. Our curriculum combines theoretical knowledge with hands-on experience.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {programs.map((program) => (
            <Card key={program.title} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
              <CardHeader className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={program.image}
                    alt={`${program.title} program at Virginia Tech`}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-[#861F41]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button variant="secondary" size="sm" className="font-semibold">
                      Learn More
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="text-xl mb-3 text-[#861F41]">{program.title}</CardTitle>
                <CardDescription className="text-gray-600 mb-4 leading-relaxed">
                  {program.description}
                </CardDescription>
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Key Focus Areas:</p>
                  {program.highlights.map((highlight) => (
                    <div key={highlight} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-[#F77F00] rounded-full mr-3"></div>
                      {highlight}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Why Choose EIIT Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Why Choose <span className="text-[#861F41]">EIIT at Virginia Tech?</span>
              </h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#861F41] rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-gray-900 mb-2">Industry-Aligned Curriculum</h4>
                    <p className="text-gray-600">Programs designed in partnership with leading tech companies to ensure job-ready skills.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#F77F00] rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-gray-900 mb-2">Research Excellence</h4>
                    <p className="text-gray-600">Access to cutting-edge research opportunities and state-of-the-art laboratories.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#861F41] rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-gray-900 mb-2">Career Support</h4>
                    <p className="text-gray-600">Dedicated career services with 95% job placement rate within 6 months of graduation.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/21e459e1-5f62-495c-b253-7265ef4ea0f8.png"
                alt="Virginia Tech students collaborating on technology projects"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}