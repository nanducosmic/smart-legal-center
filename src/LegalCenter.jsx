import React, { useState, useMemo } from 'react';
import { Shield, Mail, FileText, Download, AlertTriangle, CheckCircle2, Search, Printer, ArrowUp, MessageSquare } from 'lucide-react';

const LegalCenter = () => {
  const [activeTab, setActiveTab] = useState('tos');
  const [searchQuery, setSearchQuery] = useState('');

  const tosData = [
    {
      id: "service",
      title: "1. Service Description",
      content: "We provide bulk email sending and email infrastructure support, including domain warm-up, monitoring, and delivery optimization. Our services are designed to improve email deliverability while complying with global anti-spam standards.",
      summary: "Professional infrastructure designed to get your bulk emails delivered legally."
    },
    {
      id: "acceptable-use",
      title: "2. Acceptable Use Policy",
      content: "Clients agree to use our bulk email services only for legal and legitimate purposes. The following are strictly prohibited: \n• Sending spam, unsolicited, or deceptive emails \n• Use of purchased, scraped, or unauthorized email lists \n• Phishing, malware, fraud, or misleading content \n• Violation of CAN-SPAM, GDPR, UAE regulations, or any applicable laws. \n\nWe reserve the right to suspend or terminate services if misuse is detected.",
      summary: "Spam, purchased lists, and illegal content are strictly prohibited.",
      isWarning: true
    },
    {
      id: "warmup",
      title: "3. Domain Reputation & Warm-Up",
      content: "• New domains require a warm-up and reputation-building period \n• Sending limits may apply during this period \n• Limits are adjusted based on sending behavior, complaint rates, and server feedback \n• Clients must follow recommended sending schedules to avoid delays. \n\nFailure to comply may affect deliverability and extend the verification period.",
      summary: "New domains must follow a warm-up schedule to build trust with mail servers."
    },
    {
      id: "responsibilities",
      title: "4. Client Responsibilities",
      content: "The client is responsible for: \n• Email content accuracy and legality \n• Maintaining clean and permission-based email lists \n• Including unsubscribe links where required \n• Monitoring campaign performance. \n\nWe are not responsible for inbox placement if best practices are not followed.",
      summary: "You are responsible for your content and keeping your email lists clean."
    },
    {
      id: "availability",
      title: "5. Service Availability",
      content: "While we strive for high availability, we do not guarantee uninterrupted service due to factors such as maintenance, third-party providers, or external network issues.",
      summary: "We aim for constant uptime but cannot guarantee it against external factors."
    },
    {
      id: "termination",
      title: "6. Suspension & Termination",
      content: "We may suspend or terminate services without notice if: \n• Spam complaints exceed acceptable thresholds \n• Blacklist risks are identified \n• Terms are violated. \n\nNo refunds will be issued in cases of misuse.",
      summary: "High complaints or term violations will result in immediate termination without refund.",
      isWarning: true
    },
    {
      id: "liability",
      title: "7. Limitation of Liability",
      content: "We are not liable for: \n• Email delivery failures due to recipient servers \n• Blacklisting caused by client misuse \n• Loss of data resulting from external factors. \n\nOur liability is limited to the amount paid for the service.",
      summary: "Our liability is strictly limited to the service fees paid by the client."
    },
    {
      id: "modifications",
      title: "8. Modifications",
      content: "We reserve the right to update these Terms at any time. Continued use of the service indicates acceptance of the updated terms.",
      summary: "We may update these terms; using the service means you agree to the latest version."
    }
  ];

  const privacyData = [
    {
      id: "collect",
      title: "1. Information We Collect",
      content: "We may collect: \n• Company name and contact details \n• Email sending data (volume, timing, bounce rates) \n• Technical information for monitoring and optimization. \n\nWe do not access or sell your email contact lists.",
      summary: "We collect account data to optimize sending, but we never sell your lists."
    },
    {
      id: "use",
      title: "2. Use of Information",
      content: "Collected information is used to: \n• Provide and maintain services \n• Monitor sending reputation and performance \n• Improve deliverability and security \n• Comply with legal obligations.",
      summary: "Data is used strictly to provide service and improve your email deliverability."
    },
    {
      id: "protection",
      title: "3. Data Protection",
      content: "We implement industry-standard security measures to protect client data from unauthorized access, misuse, or disclosure.",
      summary: "We use professional security protocols to keep your information safe."
    },
    {
      id: "third-party",
      title: "4. Third-Party Services",
      content: "We may use trusted third-party providers (email servers, analytics tools). These providers are bound by confidentiality and data protection obligations.",
      summary: "Any third-party partners we use must follow strict data protection rules."
    },
    {
      id: "retention",
      title: "5. Data Retention",
      content: "Data is retained only as long as necessary for service delivery, compliance, or legal requirements.",
      summary: "We only keep your data for as long as the law or the service requires."
    },
    {
      id: "rights",
      title: "6. Client Rights",
      content: "Clients have the right to: \n• Request access to their data \n• Request correction or deletion (where applicable) \n• Withdraw consent subject to service limitations.",
      summary: "You have full rights to access, correct, or delete your personal data."
    },
    {
      id: "cookies",
      title: "7. Cookies & Tracking",
      content: "Our website may use cookies for performance and analytics purposes. You may disable cookies in your browser settings.",
      summary: "We use basic cookies to improve site performance; you can disable them if you wish."
    },
    {
      id: "policy-updates",
      title: "8. Policy Updates",
      content: "We may update this Privacy Policy periodically. Any changes will be posted on our website.",
      summary: "Check this page periodically for any updates to our privacy practices."
    }
  ];

  const currentData = useMemo(() => {
    const data = activeTab === 'tos' ? tosData : privacyData;
    if (!searchQuery) return data;
    return data.filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeTab, searchQuery]);

  const changeTab = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800 pb-32 md:pb-20">
      
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm print:hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-lg md:text-xl font-black text-blue-900 tracking-tight leading-none uppercase">Smart Advanced</span>
            <span className="text-[10px] font-bold text-blue-600 tracking-[0.2em] uppercase">Solutions LLC</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-1 font-bold text-sm">
              <button 
                onClick={() => changeTab('tos')}
                className={`px-4 py-2 rounded-lg transition-colors ${activeTab === 'tos' ? 'text-blue-600 bg-blue-50' : 'text-slate-500 hover:text-blue-600'}`}
              >
                Terms of Service
              </button>
              <button 
                onClick={() => changeTab('privacy')}
                className={`px-4 py-2 rounded-lg transition-colors ${activeTab === 'privacy' ? 'text-blue-600 bg-blue-50' : 'text-slate-500 hover:text-blue-600'}`}
              >
                Privacy Policy
              </button>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
              <input 
                type="text"
                placeholder="Search..."
                className="pl-9 pr-4 py-2 bg-slate-100 rounded-full text-sm focus:ring-2 focus:ring-blue-500 outline-none w-48 transition-all"
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <button 
              onClick={() => window.print()} 
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 transition-all shadow-lg shadow-blue-200 active:scale-95"
            >
              <Printer size={16} /> Save PDF
            </button>
          </div>

          {/* Mobile PDF Button */}
          <button onClick={() => window.print()} className="md:hidden p-2 bg-blue-50 text-blue-600 rounded-lg">
            <Download size={20} />
          </button>
        </div>
      </nav>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* LEFT SIDEBAR */}
          <aside className="hidden lg:block w-64 flex-shrink-0 print:hidden">
            <div className="sticky top-32 space-y-8">
              <div className="p-6 bg-white border border-slate-200 rounded-[2rem] shadow-sm">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center mb-4 text-white shadow-lg shadow-blue-200">
                  <MessageSquare size={20} />
                </div>
                <h3 className="font-black text-slate-900 text-sm mb-2 uppercase tracking-tight">Need Support?</h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  Have questions about our email compliance or your account?
                </p>
                <a 
                  href="mailto:support@smartsolutionsme.com" 
                  className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-2"
                >
                  <Mail size={14} /> Contact Legal Desk
                </a>
              </div>

              <div className="px-4">
                <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mb-4">Jump to Section</p>
                <nav className="flex flex-col space-y-3">
                  {currentData.map(item => (
                    <a key={item.id} href={`#${item.id}`} className="text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors truncate">
                      {item.title}
                    </a>
                  ))}
                </nav>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 max-w-4xl">
            <header className="mb-12">
              <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-4 tracking-tight">
                {activeTab === 'tos' ? 'Terms of Service' : 'Privacy Policy'}
              </h1>
              <p className="text-slate-500 font-bold text-sm md:text-base">
                Smart Advanced Solutions LLC • Updated January 2026
              </p>
            </header>

            <div className="space-y-12 md:space-y-20">
              {currentData.map((item) => (
                <div key={item.id} id={item.id} className="scroll-mt-32">
                  <div className="flex flex-col md:flex-row gap-6 md:gap-12">
                    <div className="flex-1">
                      <h2 className="text-xl md:text-2xl font-black text-slate-900 mb-4 tracking-tight uppercase border-b-2 border-blue-600 w-fit pb-1">
                        {item.title}
                      </h2>
                      
                      {/* Mobile Plain English Badge */}
                      <div className={`md:hidden p-4 rounded-2xl border-l-4 mb-4 ${item.isWarning ? 'bg-orange-50 border-orange-400 text-orange-900' : 'bg-blue-50 border-blue-400 text-blue-900'}`}>
                        <p className="text-xs font-bold italic">"{item.summary}"</p>
                      </div>

                      <div className="bg-white p-6 md:p-10 rounded-[2.5rem] border border-slate-200 shadow-sm">
                        <p className="text-slate-600 leading-relaxed text-base md:text-lg italic font-medium whitespace-pre-line">
                          {item.content}
                        </p>
                      </div>
                    </div>

                    {/* Desktop Plain English Sidebar */}
                    <div className={`hidden md:block w-72 p-8 rounded-[2.5rem] h-fit border ${item.isWarning ? 'bg-orange-50 border-orange-100' : 'bg-blue-50 border-blue-100'}`}>
                      <div className="flex items-center gap-2 mb-4 text-[10px] font-black uppercase tracking-[0.2em]">
                        {item.isWarning ? <AlertTriangle size={18} className="text-orange-600" /> : <Shield size={18} className="text-blue-600" />}
                        {item.isWarning ? 'Compliance Warning' : 'Summary'}
                      </div>
                      <p className={`text-sm font-bold leading-relaxed italic ${item.isWarning ? 'text-orange-900' : 'text-blue-900'}`}>
                        "{item.summary}"
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200 p-4 z-50 flex gap-3 print:hidden">
        <button 
          onClick={() => changeTab('tos')}
          className={`flex-1 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'tos' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-slate-100 text-slate-500'}`}
        >
          Terms
        </button>
        <button 
          onClick={() => changeTab('privacy')}
          className={`flex-1 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'privacy' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-slate-100 text-slate-500'}`}
        >
          Privacy
        </button>
        <a 
          href="mailto:support@smartsolutionsme.com" 
          className="bg-blue-50 text-blue-600 p-4 rounded-2xl border border-blue-100"
        >
          <Mail size={20} />
        </a>
      </div>

    </div>
  );
};

export default LegalCenter;