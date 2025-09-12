import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function NewsSection() {
  const news = [
    {
      title: "New AI Research Lab Opens at Virginia Tech",
      excerpt: "State-of-the-art artificial intelligence research facility now available to EIIT students, featuring the latest GPU clusters and quantum computing resources.",
      date: "March 15, 2024",
      category: "Research",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/df95d7dd-532b-4370-91fd-62c65cac725b.png"
    },
    {
      title: "EIIT Students Win National Cybersecurity Competition",
      excerpt: "Team from Excellence in IT program takes first place in the National Collegiate Cyber Defense Competition, showcasing exceptional security skills.",
      date: "March 8, 2024",
      category: "Achievement",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/16f5765c-d925-44f4-91a0-7f850cf93123.png"
    },
    {
      title: "Industry Partnership with Major Tech Companies",
      excerpt: "New collaborations with Fortune 500 companies provide internship opportunities and real-world project experience for our students.",
      date: "February 28, 2024",
      category: "Partnership",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f3566d68-cd2b-4a81-87f3-1041dc7b60a0.png"
    },
    {
      title: "Spring 2024 Career Fair Registration Open",
      excerpt: "Connect with top employers in technology sector. Registration now open for students seeking internships and full-time positions.",
      date: "February 20, 2024",
      category: "Career",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/a3707aa8-8386-4b38-8b3d-7dd6f9ba3d96.png"
    }
  ]

  const announcements = [
    {
      title: "Course Registration Begins April 1st",
      date: "Important Deadline",
      type: "Academic"
    },
    {
      title: "Research Symposium - April 15th",
      date: "Student Presentations",
      type: "Event"
    },
    {
      title: "Summer Internship Applications Due",
      date: "March 30th Deadline",
      type: "Career"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* News Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Latest <span className="text-[#861F41]">News</span>
              </h2>
              <Button variant="outline" className="border-[#861F41] text-[#861F41] hover:bg-[#861F41] hover:text-white">
                View All News
              </Button>
            </div>

            <div className="space-y-8">
              {news.map((article, index) => (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="md:col-span-1">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-48 md:h-full object-cover rounded-l-lg group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="md:col-span-2 p-6">
                      <div className="flex items-center space-x-4 mb-3">
                        <span className="inline-block px-3 py-1 bg-[#861F41] text-white text-xs font-semibold rounded-full">
                          {article.category}
                        </span>
                        <span className="text-gray-500 text-sm">{article.date}</span>
                      </div>
                      <CardTitle className="text-xl mb-3 group-hover:text-[#861F41] transition-colors">
                        {article.title}
                      </CardTitle>
                      <CardDescription className="text-gray-600 leading-relaxed mb-4">
                        {article.excerpt}
                      </CardDescription>
                      <Button variant="ghost" className="text-[#861F41] hover:bg-[#861F41] hover:text-white p-0 h-auto font-semibold">
                        Read More →
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Announcements Sidebar */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Important <span className="text-[#F77F00]">Announcements</span>
            </h3>

            <div className="space-y-6">
              {announcements.map((announcement, index) => (
                <Card key={index} className="border-l-4 border-l-[#F77F00] hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-2">{announcement.title}</h4>
                        <p className="text-sm text-gray-600 mb-2">{announcement.date}</p>
                        <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                          {announcement.type}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Links */}
            <div className="mt-12 bg-gradient-to-br from-[#861F41] to-[#2D1B20] rounded-lg p-6 text-white">
              <h4 className="text-lg font-bold mb-4">Quick Access</h4>
              <div className="space-y-3">
                <a href="/portal" className="block text-sm hover:text-[#F77F00] transition-colors">
                  🎓 Student Portal
                </a>
                <a href="/library" className="block text-sm hover:text-[#F77F00] transition-colors">
                  📚 Digital Library
                </a>
                <a href="/schedule" className="block text-sm hover:text-[#F77F00] transition-colors">
                  📅 Class Schedule
                </a>
                <a href="/grades" className="block text-sm hover:text-[#F77F00] transition-colors">
                  📊 Grade Portal
                </a>
                <a href="/support" className="block text-sm hover:text-[#F77F00] transition-colors">
                  🛠️ IT Support
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}