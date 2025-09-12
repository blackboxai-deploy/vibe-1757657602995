export function Footer() {
  const quickLinks = [
    { label: 'Academic Calendar', href: '/calendar' },
    { label: 'Course Catalog', href: '/catalog' },
    { label: 'Library', href: '/library' },
    { label: 'IT Help Desk', href: '/helpdesk' },
  ]

  const programLinks = [
    { label: 'Computer Science', href: '/programs/cs' },
    { label: 'Information Technology', href: '/programs/it' },
    { label: 'Cybersecurity', href: '/programs/security' },
    { label: 'Data Analytics', href: '/programs/analytics' },
  ]

  const resourceLinks = [
    { label: 'Career Services', href: '/careers' },
    { label: 'Student Support', href: '/support' },
    { label: 'Alumni Network', href: '/alumni' },
    { label: 'Research Opportunities', href: '/research' },
  ]

  return (
    <footer className="bg-[#2D1B20] text-white mt-auto">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Institution Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img 
                src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/c300106c-c43d-43d4-8046-02fc8223a574.png" 
                alt="Virginia Tech Logo" 
                className="h-10 w-10 rounded-full"
              />
              <div>
                <h3 className="font-bold text-lg">Excellence in IT</h3>
                <p className="text-gray-300 text-sm">Virginia Tech</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Advancing technology education and innovation through comprehensive IT programs 
              designed to prepare students for leadership in the digital age.
            </p>
            <div className="space-y-2 text-sm">
              <p className="text-gray-300">🏛️ Blacksburg, VA 24061</p>
              <p className="text-gray-300">📧 eiit@vt.edu</p>
              <p className="text-gray-300">📞 (540) 231-6000</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href} 
                    className="text-gray-300 hover:text-[#F77F00] text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Programs</h4>
            <ul className="space-y-2">
              {programLinks.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href} 
                    className="text-gray-300 hover:text-[#F77F00] text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Resources</h4>
            <ul className="space-y-2">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href} 
                    className="text-gray-300 hover:text-[#F77F00] text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-300 text-sm">
              © 2024 Virginia Tech. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="/privacy" className="text-gray-300 hover:text-[#F77F00] transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="text-gray-300 hover:text-[#F77F00] transition-colors">
                Terms of Use
              </a>
              <a href="/accessibility" className="text-gray-300 hover:text-[#F77F00] transition-colors">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}