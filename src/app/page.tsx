"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Download, Linkedin } from "lucide-react";
import { useState } from "react";

const workExperiences = [
  {
    id: "1",
    date: "2022 - 2025",
    title: "Administrative Aide",
    company: "Provincial Government of Camarines Norte",
    location: "Camarines Norte",
    description: [
      "Managed customer and client inquiries while ensuring excellent service standards.",
      "Coordinated with multiple departments for smooth workflow and document routing.",
      "Maintained records of incoming and outgoing communications.",
      "Handled letter requests and ensured timely resolutions and follow-ups.",
      "Supported implementation of administrative programs and procedural improvements.",
      "Organized office activities, events, and internal communications.",
      "Assisted guest relations during government meetings and public service events.",
      "Performed various office tasks to support overall operations.",
      "Served as Tourist Aide in the Provincial Tourism Office."
    ]
  },
  {
    id: "2",
    date: "2018 - 2020",
    title: "Legal and Administrative Staff",
    company: "Lachica & Associates Law Office",
    location: "Camarines Norte",
    description: [
      "Assisted lawyers in hearings, meetings, and document preparation.",
      "Handled calls, emails, and confidential correspondence.",
      "Managed and organized confidential legal files.",
      "Verified compliance documentation and document authenticity.",
      "Supported office management, schedules, and travel arrangements.",
      "Prepared and managed records, reports, and filing systems.",
      "Provided front-desk support and coordinated internal meetings and events."
    ]
  }
];

const volunteerExperiences = [
  {
    id: "1",
    date: "January 2017 - May 2017",
    title: "Community Worker",
    company: "Food for the Hungry Philippines (Paid Volunteer)",
    location: "Daet, Camarines Norte",
    description: [
      "Translated letters from sponsored children into English for their foster sponsors.",
      "Visited children's homes in various areas, including remote communities, to collect updates on their schooling and deliver letters and school supplies.",
      "Facilitated weekly community activities, including short biblical lessons, games, and one-on-one mentoring sessions.",
      "Supported the organization's mission to promote education, faith, and holistic child development."
    ]
  },
  {
    id: "2",
    date: "March 2016 - June 2017",
    title: "Volunteer Teacher",
    company: "Kids Ministry, Bible Church International",
    location: "Daet, Camarines Norte",
    description: [
      "Taught biblical lessons and facilitated fun, educational activities for children during Sunday services.",
      "Led songs, dances, and games to make lessons interactive and engaging.",
      "Supervised and cared for children while their parents attended worship services.",
      "Supported weekly youth activities, including biblical discussions, music practices, and personal sharing sessions to encourage faith and growth."
    ]
  },
  {
    id: "3",
    date: "August 4, 2022",
    title: "Facilitator - Mental Health Awareness",
    company: "1day The Hows of Heart Caravan for the Millennial Generation (Municipal Tourism Office)",
    location: "Talisay, Camarines Norte",
    description: [
      "Facilitated mental health awareness sessions for the millennial generation.",
      "Conducted educational activities promoting emotional well-being and mental health awareness.",
      "Engaged with young adults to discuss mental health challenges and coping strategies."
    ]
  },
  {
    id: "4",
    date: "September 8-9, 2022",
    title: "Facilitator - Youth Leadership Summit",
    company: "NotAlone, SIPAG, and Elevate Movement Inc.",
    location: "Daet, Camarines Norte",
    description: [
      "Facilitated small group discussions among youth participants following keynote sessions.",
      "Encouraged open sharing of experiences and reflections to foster leadership and personal growth.",
      "Built trust and connection within youth groups while promoting teamwork and faith-based learning.",
      "Collaborated with partner organizations to empower youth through mentorship and leadership activities."
    ]
  }
];

export default function Home() {
  const [activeSection, setActiveSection] = useState('all');
  
  const navItems = [
    { id: 'all', label: 'All' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'work', label: 'Work Experience' },
    { id: 'volunteer', label: 'Volunteer Experience' }
  ];
  
  const shouldShowSection = (sectionId: string) => {
    return activeSection === 'all' || activeSection === sectionId;
  };
  
  const handleDownloadCV = () => {
    // Create a temporary link to download the PDF
    const link = document.createElement('a');
    link.href = '/Daisy-Caldit-CV-2025.pdf'; // PDF file in public folder
    link.download = 'Daisy-Caldit-CV-2025.pdf'; // Clean filename for download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto max-w-6xl p-6">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <motion.aside 
            className="lg:w-80 lg:sticky lg:top-6 lg:self-start"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              {/* Avatar */}
              <div className="text-center mb-6">
                <div className="w-48 h-72 bg-gray-100 rounded-lg overflow-hidden mx-auto mb-4">
                  <Image
                    src="/asset01.jpg"
                    alt="Daisy Jhean R. Caldit"
                    width={192}
                    height={288}
                    className="w-full h-full object-cover object-[center_20%]"
                  />
                </div>
                <h1 className="text-xl font-semibold text-gray-900 mb-1">Daisy Jhean R. Caldit</h1>
                <p className="text-sm text-gray-600">Youth Engagement & Community Development Professional</p>
              </div>
              
              {/* Contact Info */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span>daisyjheancaldit@gmail.com</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>+63 XXX XXX XXXX</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>Philippines</span>
                </div>
                <a 
                  href="https://linkedin.com/in/daisy-caldit" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-blue-600 hover:text-blue-700 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>linkedin.com/in/daisy-caldit</span>
                </a>
              </div>
              
              {/* Action Buttons */}
              <div className="space-y-2">
                <button 
                  onClick={handleDownloadCV}
                  className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download CV
                </button>
                <a 
                  href="mailto:daisyjheancaldit@gmail.com"
                  className="w-full flex items-center justify-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Contact Me
                </a>
              </div>
              
              {/* Skills */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Key Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Youth Engagement",
                    "Community Development", 
                    "Teaching",
                    "Mentorship",
                    "Program Facilitation",
                    "Cross-Cultural Communication"
                  ].map((skill) => (
                    <span key={skill} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Character Traits & Values */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Character Traits & Values</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Compassionate",
                    "Dedicated",
                    "Reliable",
                    "Enthusiastic",
                    "Empathetic",
                    "Team-Oriented",
                    "Service-Minded",
                    "Culturally Aware",
                    "Positive Attitude",
                    "Faith-Based",
                    "Adaptable",
                    "Patient"
                  ].map((trait) => (
                    <span key={trait} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md border border-blue-200">
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Language Skills */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">Language Skills</h3>
                <div className="space-y-4">
                  {/* Tagalog */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">Tagalog</span>
                      <span className="text-xs text-gray-500">Native</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full w-full"></div>
                    </div>
                  </div>
                  
                  {/* English */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">English</span>
                      <span className="text-xs text-gray-500">95%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full w-[95%]"></div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Personality Type */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Personality Type</h3>
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-lg font-bold text-purple-700">ISTJ</span>
                    <span className="text-sm text-purple-600">The Logistician</span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Practical, responsible, and detail-oriented. Known for reliability, organization, and strong work ethic. Thrives in structured environments and values tradition and loyalty.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {[
                      "Reliable",
                      "Organized",
                      "Detail-Oriented",
                      "Responsible",
                      "Loyal"
                    ].map((trait) => (
                      <span key={trait} className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-sm">
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Navigation Bar */}
            <motion.nav 
              className="bg-white rounded-lg border border-gray-200 p-4 mb-6 sticky top-4 z-10"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex flex-wrap gap-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                      activeSection === item.id
                        ? 'bg-gray-900 text-white shadow-sm'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.nav>
            
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              {/* About Section */}
              {shouldShowSection('about') && (
                <section className="bg-white rounded-lg border border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">About</h2>
                  <p className="text-gray-700 leading-relaxed">
                    Enthusiastic and compassionate professional with strong experience in youth engagement, teaching, and community development through various volunteer roles. Skilled in facilitating group activities, leading educational and recreational programs, and creating a safe, positive, and fun environment for children and teens. Combines a background in administration with a heart for mentorship, teamwork, and service. Dedicated to promoting learning, creativity, and well-being among young individuals—qualities that align perfectly with the dynamic and multicultural environment onboard a cruise ship.
                  </p>
                </section>
              )}

              {/* Education Section */}
              {shouldShowSection('education') && (
                <section className="bg-white rounded-lg border border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Education</h2>
                  <div className="border-l-2 border-gray-200 pl-4">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                      <h3 className="font-medium text-gray-900">Bachelor of Science in Computer Science</h3>
                      <span className="text-sm text-gray-500">2010 - 2014</span>
                    </div>
                    <p className="text-gray-700 text-sm">Mabini Colleges</p>
                    <p className="text-gray-500 text-sm">Philippines</p>
                  </div>
                </section>
              )}

              {/* Work Experience Section */}
              {shouldShowSection('work') && (
                <section className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">Work Experience</h2>
                <div className="space-y-6">
                  {workExperiences.map((experience, index) => (
                    <motion.div
                      key={experience.id}
                      className="border-l-2 border-gray-200 pl-4 pb-6 last:pb-0"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                    >
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                        <h3 className="font-medium text-gray-900">{experience.title}</h3>
                        <span className="text-sm text-gray-500">{experience.date}</span>
                      </div>
                      <p className="text-gray-700 font-medium text-sm mb-1">{experience.company}</p>
                      <p className="text-gray-500 text-sm mb-3 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {experience.location}
                      </p>
                      <ul className="space-y-1">
                        {experience.description.map((desc, descIndex) => (
                          <li key={descIndex} className="text-gray-600 text-sm flex items-start gap-2">
                            <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                            {desc}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
                </section>
              )}

              {/* Volunteer Experience Section */}
              {shouldShowSection('volunteer') && (
                <section className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">Volunteer Experience</h2>
                <div className="space-y-6">
                  {volunteerExperiences.map((experience, index) => (
                    <motion.div
                      key={experience.id}
                      className="border-l-2 border-gray-200 pl-4 pb-6 last:pb-0"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                    >
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                        <h3 className="font-medium text-gray-900">{experience.title}</h3>
                        <span className="text-sm text-gray-500">{experience.date}</span>
                      </div>
                      <p className="text-gray-700 font-medium text-sm mb-1">{experience.company}</p>
                      <p className="text-gray-500 text-sm mb-3 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {experience.location}
                      </p>
                      <ul className="space-y-1">
                        {experience.description.map((desc, descIndex) => (
                          <li key={descIndex} className="text-gray-600 text-sm flex items-start gap-2">
                            <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                            {desc}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
                </section>
              )}
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  );
}
