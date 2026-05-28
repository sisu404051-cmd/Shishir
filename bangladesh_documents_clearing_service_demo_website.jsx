// DEPLOYMENT GUIDE:
// 1. Create a new Next.js or React project
// 2. Replace the default App.jsx/page.jsx with this file
// 3. Install TailwindCSS
// 4. Upload project to GitHub
// 5. Deploy free on Vercel or Netlify
//
// FREE LIVE DEMO HOSTING:
// https://vercel.com
// https://netlify.com
//
// Suggested Free Demo URL:
// https://bangladesh-documents-clearing-service.vercel.app

export default function BangladeshDocumentsClearingService() {
  const services = {
    land: [
      'Customer Profile with Automatic NID Verified System in BD',
      'Mutation Service',
      'Land Tax Service',
      'Miscase Service',
      'Koronik Mistake Correction Service',
      'ShoiMuhuri Service',
    ],
    nid: [
      'NID Name Correction',
      'NID Birth Year Correction',
      'NID Address Correction',
      'NID Transfer',
      'Special Case Support & Upload',
    ],
    police: [
      'Police Clearance Certificate Apply',
      'TIN Certificate Service',
    ],
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 font-sans">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-900 to-green-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-yellow-400 flex items-center justify-center text-green-900 font-bold text-xl shadow-md">
              BD
            </div>
            <div>
              <h1 className="text-2xl font-bold">Bangladesh Documents Clearing Service</h1>
              <p className="text-sm text-gray-200">Professional Digital Government Service Platform</p>
            </div>
          </div>

          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#services" className="hover:text-yellow-300">Services</a>
            <a href="#dashboard" className="hover:text-yellow-300">Dashboard</a>
            <a href="#admin" className="hover:text-yellow-300">Admin Panel</a>
            <a href="#contact" className="hover:text-yellow-300">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-white py-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-5xl font-bold leading-tight text-green-900 mb-6">
              Smart & Secure Digital Document Services
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Fast, transparent, and professional online support for land ministry services, NID corrections, police clearance, and TIN certificate processing.
            </p>

            <div className="flex gap-4">
              <button className="bg-green-800 hover:bg-green-900 text-white px-6 py-3 rounded-2xl shadow-lg transition">
                Apply Now
              </button>
              <button className="border border-green-800 text-green-800 px-6 py-3 rounded-2xl hover:bg-green-50 transition">
                Track Application
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-800 to-green-600 rounded-3xl p-8 text-white shadow-2xl">
            <h3 className="text-2xl font-semibold mb-6">Live Verification System</h3>

            <div className="space-y-4">
              <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                <p className="text-sm text-gray-200">NID Verification</p>
                <div className="flex items-center justify-between mt-2">
                  <span>Verified Successfully</span>
                  <span className="bg-green-300 text-green-900 px-3 py-1 rounded-full text-xs font-bold">ACTIVE</span>
                </div>
              </div>

              <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                <p className="text-sm text-gray-200">Application Status</p>
                <div className="w-full bg-white/20 rounded-full h-3 mt-3">
                  <div className="bg-yellow-300 h-3 rounded-full w-3/4"></div>
                </div>
                <p className="text-sm mt-2">75% Completed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-green-900">Our Services</h2>
          <p className="text-gray-600 mt-4">Professional online support for government and legal document processing</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition">
            <h3 className="text-2xl font-bold text-green-800 mb-6">Land Ministry Services</h3>
            <ul className="space-y-3 text-gray-700">
              {services.land.map((item, index) => (
                <li key={index} className="flex gap-3 items-start">
                  <span className="text-green-700">✔</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition">
            <h3 className="text-2xl font-bold text-green-800 mb-6">NID Section</h3>
            <ul className="space-y-3 text-gray-700">
              {services.nid.map((item, index) => (
                <li key={index} className="flex gap-3 items-start">
                  <span className="text-green-700">✔</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition">
            <h3 className="text-2xl font-bold text-green-800 mb-6">Police Clearance & Other</h3>
            <ul className="space-y-3 text-gray-700">
              {services.police.map((item, index) => (
                <li key={index} className="flex gap-3 items-start">
                  <span className="text-green-700">✔</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Dashboard */}
      <section id="dashboard" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-green-900">Customer Dashboard</h2>
            <p className="text-gray-600 mt-4">Modern user dashboard with live tracking and secure uploads</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-gray-100 rounded-2xl p-6 shadow-sm">
              <h4 className="font-bold text-lg mb-3">Profile Verification</h4>
              <p className="text-sm text-gray-600">Automatic NID verification and user identity confirmation.</p>
            </div>

            <div className="bg-gray-100 rounded-2xl p-6 shadow-sm">
              <h4 className="font-bold text-lg mb-3">Document Upload</h4>
              <p className="text-sm text-gray-600">Secure upload for all government and legal documents.</p>
            </div>

            <div className="bg-gray-100 rounded-2xl p-6 shadow-sm">
              <h4 className="font-bold text-lg mb-3">Application Tracking</h4>
              <p className="text-sm text-gray-600">Track service status in real-time with notifications.</p>
            </div>

            <div className="bg-gray-100 rounded-2xl p-6 shadow-sm">
              <h4 className="font-bold text-lg mb-3">Payment System</h4>
              <p className="text-sm text-gray-600">Integrated secure online payment and invoice generation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Admin Panel */}
      <section id="admin" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-green-900">Admin Panel</h2>
          <p className="text-gray-600 mt-4">Complete control center for administrators and staff management</p>
        </div>

        <div className="bg-gradient-to-r from-green-900 to-green-700 rounded-3xl p-10 text-white shadow-2xl">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-3">Customer Management</h3>
              <p className="text-sm text-gray-100">Manage customer accounts, documents, and verification requests.</p>
            </div>

            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-3">Document Approval</h3>
              <p className="text-sm text-gray-100">Approve or reject uploaded files with digital tracking.</p>
            </div>

            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-3">Analytics Dashboard</h3>
              <p className="text-sm text-gray-100">Monitor service applications, payments, and support tickets.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-yellow-400 py-16">
        <div className="max-w-5xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold text-green-900 mb-4">
            Build Trust Through Digital Government Services
          </h2>
          <p className="text-lg text-green-900 mb-8">
            Professional, secure, and modern online solutions for document clearing services in Bangladesh.
          </p>

          <button className="bg-green-900 text-white px-8 py-4 rounded-2xl text-lg shadow-xl hover:bg-black transition">
            Start Your Application
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-black text-gray-300 py-10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Bangladesh Documents Clearing Service</h3>
            <p className="text-sm leading-relaxed">
              A modern digital platform for land ministry services, NID correction, police clearance, and TIN certificate support.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>Home</li>
              <li>Services</li>
              <li>Dashboard</li>
              <li>Admin Panel</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3">Support</h4>
            <p className="text-sm">support@bdclearingservice.com</p>
            <p className="text-sm">+880 1XXX-XXXXXX</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
