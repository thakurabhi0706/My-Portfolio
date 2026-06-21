"use client";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import Image from "next/image";
import {
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Calendar,
  ExternalLink,
  Code,
  Globe,
  Clock,
  CheckCircle,
  Circle,
  Star,
  Award,
  BookOpen,
  Users,
  Zap,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
export default function NotionDeveloper() {
  const [activeSection, setActiveSection] = useState("overview");
  const [expandedProjects, setExpandedProjects] = useState([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleProject = (projectId) => {
    setExpandedProjects((prev) =>
      prev.includes(projectId)
        ? prev.filter((id) => id !== projectId)
        : [...prev, projectId],
    );
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleSectionChange = (sectionId) => {
    setActiveSection(sectionId);
    setIsMobileMenuOpen(false); // Close mobile menu when section is selected
  };

  const sidebarItems = [
    { id: "overview", label: "Overview", icon: <Globe className="w-4 h-4" /> },
    { id: "about", label: "About Me", icon: <Users className="w-4 h-4" /> },
    { id: "projects", label: "Projects", icon: <Code className="w-4 h-4" /> },
    {
      id: "research",
      label: "Patents & Publications",
      icon: <BookOpen className="w-4 h-4" />,
    },
    {
      id: "skills",
      label: "Skills & Tools",
      icon: <Zap className="w-4 h-4" />,
    },
    {
      id: "experience",
      label: "Experience",
      icon: <Award className="w-4 h-4" />,
    },
    { id: "contact", label: "Contact", icon: <Mail className="w-4 h-4" /> },
  ];

  const projects = [
    {
      id: "SEHAT SETU",
      title: "Sehat Setu",
      description:
        "Healthcare platform for rural communities with role-based authentication, appointment booking, prescription management, and secure teleconsultation.",
      status: "Completed",
      tech: [
        "MERN",
        "JWT",
        "MongoDB",
        "Express",
        "React",
        "Node",
        "Razorpay",
        "Cloudinary",
        "Jitsi",
      ],
      features: [
        "Online Consultation",
        "Payment processing",
        "Admin dashboard",
        "Pharmacy Locator",
      ],
      link: "https://github.com/thakurabhi0706/SEHAT_SETU",
      demo: "https://sehat-setu-kappa.vercel.app/",
    },
    {
      id: "VibeForge",
      title: "VibeForge",
      description:
        "AI-powered browser IDE with GitHub integration, project management, AI assistance, and cloud execution.",
      status: "Completed",
      tech: [
        "Next.js",
        "TypeScript",
        "Prisma",
        "Web Container ",
        "Monaco",
        "NextAuth",
      ],
      features: [
        "Web Based IDE",
        "AI Integration",
        "GitHub Integration",
        "Live Preview",
        "Cloud Execution",
      ],
      link: "https://github.com/thakurabhi0706/vibe-editor",
      demo: "https://github.com/thakurabhi0706/vibe-editor",
    },
    {
      id: "textutils",
      title: "TextUtils – AI Collaborative Clipboard",
      description:
        "A full-stack AI-powered collaborative clipboard application that enables users to create, edit, and share text sessions through unique session IDs, links, and QR codes. It integrates Gemini AI for intelligent text assistance, supports file uploads, and ensures persistent session storage using MongoDB.",
      status: "Completed",
      tech: [
        "Next.js",
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Tailwind CSS",
        "Gemini AI API",
        "Vercel",
        "Render",
      ],
      features: [
        "AI-Powered Text Assistance",
        "Unique Session Sharing via Links & QR Codes",
        "Persistent Cloud Storage",
        "File Upload & Download",
      ],
      link: "https://github.com/thakurabhi0706/TextUTILS",
      demo: "https://github.com/thakurabhi0706/TextUTILS",
    },
    {
      id: "Edge-Based IDS/IPS",
      title: "Edge-Based IDS/IPS",
      description:
        "Network security system for edge devices using machine learning to detect and prevent intrusions in real-time.",
      status: "Completed",
      tech: [
        "ESP32",
        "MQTT",
        "Python",
        "Isolation Forest",
        "Telegram",
        "Windows Firewall",
      ],
      features: [
        "Real Time Detection",
        "Data Isolation",
        "Telegram Integration",
        "Windows Firewall Control",
      ],
      link: "https://github.com/thakurabhi0706/edge_based_iot_ids-ips",
      demo: "https://github.com/thakurabhi0706/edge_based_iot_ids-ips",
    },
    {
      id: "Autonomous Rover",
      title: "Autonomous Rover",
      description:
        "Self-navigating rover for exploration and data collection in remote environments.",
      status: "Completed",
      tech: ["ESP32", "Embedded C", "Arduino IDE", "ROS"],
      features: [
        " Autonomous Navigation",
        "Object Detection",
        "Data Collection",
        "Remote Control",
      ],
      link: "https://github.com/thakurabhi0706/obstacle-avoidance-rover",
      demo: "https://github.com/thakurabhi0706/obstacle-avoidance-rover",
    },
    {
      id: "home-automation",
      title: "Home Automation System",
      description:
        "An Arduino-based smart home automation system that intelligently controls lighting and appliances using LDR, ultrasonic, and DHT11 sensors for energy-efficient, automated home management.",
      status: "Completed",
      tech: [
        "Arduino Uno",
        "Embedded C",
        "Arduino IDE",
        "LDR Sensor",
        "Ultrasonic Sensor",
        "DHT11",
      ],
      features: [
        "Automatic Light Control",
        "Smart Fan Control",
        "Temperature & Humidity Monitoring",
        "Motion-Based Room Lighting",
      ],
      link: "https://github.com/thakurabhi0706/home-automation-system",
      demo: "https://github.com/thakurabhi0706/home-automation-system",
    },
  ];

  const skills = {
    "Embedded Systems": [
      "STM32",
      "Embedded C",
      "ARM Assembly",
      "Arduino",
      "ESP32",
      "IoT",
    ],
    Software: ["Python", "C", "C++", "Java", "JavaScript", "MERN"],
    Tools: ["Git", "Postman", "AWS", "GitHub", "VS Code"],
    Electronics: ["Verilog HDL", "Cadence", "LTSpice", "MATLAB", "Ansys"],
    "Machine Learning": [
      "CNN",
      "GRU",
      "Attention",
      "Signal Processing",
      "Deep Learning",
    ],
    Core: [
      "Data Structures",
      "Electronics",
      "Communication",
      "Operating Systems",
      "Computer Networks",
      "Database Management",
    ],
  };

  return (
    <div className="min-h-screen bg-black text-gray-100 flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <div className="lg:hidden bg-gray-900 border-b border-gray-800 p-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 relative overflow-hidden rounded-full border border-orange-500">
            <Image
              src="/profile.jpg"
              alt="Abhishek Kumar Singh"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h1 className="font-semibold text-gray-100 text-sm">
              Abhishek Kumar Singh
            </h1>
            <p className="text-xs text-gray-400">Engineering Student</p>
          </div>
        </div>
        <button
          onClick={toggleMobileMenu}
          className="p-2 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 transition-colors"
        >
          {isMobileMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={toggleMobileMenu}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={
          isMobileMenuOpen
            ? "fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 border-r border-gray-800 flex-shrink-0 transform translate-x-0 transition-transform duration-300 lg:relative lg:translate-x-0"
            : "fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 border-r border-gray-800 flex-shrink-0 transform -translate-x-full transition-transform duration-300 lg:relative lg:translate-x-0"
        }
      >
        {/* Desktop Header */}
        <div className="hidden lg:block p-6 border-b border-gray-800">
          <div className="flex items-center space-x-3">
            <div className="w-14 h-14 relative overflow-hidden rounded-full border-2 border-orange-500">
              <Image
                src="/profile.jpg"
                alt="Abhishek Kumar Singh"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h1 className="font-semibold text-gray-100">
                Abhishek Kumar Singh
              </h1>
              <p className="text-sm text-gray-400">Engineering Student</p>
            </div>
          </div>
        </div>

        <nav className="p-4 flex-1">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleSectionChange(item.id)}
              className={
                activeSection === item.id
                  ? "w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors bg-gradient-to-r from-orange-900/50 to-red-900/50 text-orange-200 border border-orange-800/50 mb-1"
                  : "w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 mb-1"
              }
            >
              {item.icon}
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-800">
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-gray-400">Available for work</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
          {/* Overview Section */}
          {activeSection === "overview" && (
            <div className="space-y-6 sm:space-y-8">
              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent mb-2">
                  Abhishek Kumar Singh
                </h1>
                <p className="text-lg sm:text-xl text-gray-400 mb-4 sm:mb-6">
                  Electronics & Communication Engineering Student
                </p>
                <p className="text-lg sm:text-xl text-gray-400 mb-4 sm:mb-6">
                  Embedded Systems • MERN Stack • Machine Learning
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
                  <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 sm:p-6 hover:border-orange-800/50 transition-colors">
                    <div className="flex items-center space-x-3 mb-3">
                      <MapPin className="w-5 h-5 text-orange-400" />
                      <span className="text-gray-300">Location</span>
                    </div>
                    <p className="text-gray-100">Chennai, India</p>
                  </div>

                  <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 sm:p-6 hover:border-orange-800/50 transition-colors">
                    <div className="flex items-center space-x-3 mb-3">
                      <Clock className="w-5 h-5 text-orange-400" />
                      <span className="text-gray-300">Education</span>
                    </div>
                    <p className="text-gray-100">B.Tech @ VIT Chennai</p>
                  </div>

                  <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 sm:p-6 hover:border-emerald-800/50 transition-colors sm:col-span-2 lg:col-span-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <CheckCircle className="w-5 h-5 text-emerald-500" />
                      <span className="text-gray-300">Status</span>
                    </div>
                    <p className="text-emerald-400">Open to Internships</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 sm:p-6 hover:border-orange-800/30 transition-colors">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-100 mb-4 flex items-center">
                  <Zap className="w-5 h-5 text-orange-400 mr-2" />
                  Quick Stats
                </h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  <div className="text-center p-3 sm:p-4 bg-gray-800/50 rounded-lg">
                    <div className="text-xl sm:text-2xl font-bold text-orange-400">
                      8+
                    </div>
                    <div className="text-xs sm:text-sm text-gray-400">
                      Projects
                    </div>
                  </div>
                  <div className="text-center p-3 sm:p-4 bg-gray-800/50 rounded-lg">
                    <div className="text-xl sm:text-2xl font-bold text-red-400">
                      1
                    </div>
                    <div className="text-xs sm:text-sm text-gray-400">
                      Published Patent
                    </div>
                  </div>
                  <div className="text-center p-3 sm:p-4 bg-gray-800/50 rounded-lg">
                    <div className="text-xl sm:text-2xl font-bold text-orange-400">
                      1
                    </div>
                    <div className="text-xs sm:text-sm text-gray-400">
                      Publications
                    </div>
                  </div>
                  <div className="text-center p-3 sm:p-4 bg-gray-800/50 rounded-lg">
                    <div className="text-xl sm:text-2xl font-bold text-emerald-400">
                      8.83
                    </div>
                    <div className="text-xs sm:text-sm text-gray-400">CGPA</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* About Section */}
          {activeSection === "about" && (
            <div className="space-y-6 sm:space-y-8">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent mb-4 sm:mb-6">
                  About Me
                </h1>

                <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 sm:p-6 mb-4 sm:mb-6 hover:border-orange-800/30 transition-colors">
                  <p className="text-gray-300 leading-relaxed mb-4">
                    {
                      "Electronics and Communication Engineering undergraduate at VIT Chennai with strong interdisciplinary experience spanning embedded systems, hardware modelling, machine learning, biomedical signal processing, and full-stack (MERN) software development. Strong practical exposure to STM32 microcontrollers, ARM assembly, embedded control systems, signal processing, HDL design, and hardware-software integration. Hands-on experience through an internship at DRDO-SSPL. Adept at translating theoretical engineering concepts into deployable hardware/software solutions."
                    }
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                  <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 sm:p-6 hover:border-orange-800/30 transition-colors">
                    <h3 className="text-lg font-semibold text-gray-100 mb-4 flex items-center">
                      <BookOpen className="w-5 h-5 mr-2 text-orange-400" />
                      Education
                    </h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-gray-800/50 rounded-lg">
                        <p className="font-medium text-gray-200">
                          B.Tech Electronics & Communication Engineering
                        </p>
                        <p className="text-sm text-orange-300">VIT Chennai</p>
                        <p className="text-sm text-gray-500">2023–2027</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 sm:p-6 hover:border-orange-800/30 transition-colors">
                    <h3 className="text-lg font-semibold text-gray-100 mb-4 flex items-center">
                      <Award className="w-5 h-5 mr-2 text-amber-400" />
                      Achievements
                    </h3>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 p-2 bg-gray-800/30 rounded">
                        <Star className="w-4 h-4 text-amber-400" />
                        <span className="text-sm text-gray-300">
                          Smart India Hackathon 2025 Top 150 Teams
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 p-2 bg-gray-800/30 rounded">
                        <Star className="w-4 h-4 text-amber-400" />
                        <span className="text-sm text-gray-300">
                          Published Patent
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 p-2 bg-gray-800/30 rounded">
                        <Star className="w-4 h-4 text-amber-400" />
                        <span className="text-sm text-gray-300">
                          Research Publication on EEG-based BIS Prediction
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Projects Section */}
          {activeSection === "projects" && (
            <div className="space-y-4 sm:space-y-6">
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent mb-4 sm:mb-6">
                Projects
              </h1>

              {projects.map((project) => (
                <div
                  key={project.id}
                  className="bg-gray-900 border border-gray-800 rounded-lg hover:border-orange-800/30 transition-colors"
                >
                  <div
                    className="p-4 sm:p-6 cursor-pointer"
                    onClick={() => toggleProject(project.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 sm:space-x-4 flex-1">
                        <ChevronRight
                          className={
                            expandedProjects.includes(project.id)
                              ? "w-5 h-5 text-orange-400 transition-transform rotate-90 mt-0.5 flex-shrink-0"
                              : "w-5 h-5 text-orange-400 transition-transform mt-0.5 flex-shrink-0"
                          }
                        />
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-semibold text-gray-100 mb-1">
                            {project.title}
                          </h3>
                          <p className="text-gray-400 text-sm sm:text-base">
                            {project.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 ml-3">
                        <span
                          className={
                            project.status === "Completed"
                              ? "px-2 sm:px-3 py-1 rounded-full text-xs font-medium bg-emerald-900/50 text-emerald-300 border border-emerald-800/50 whitespace-nowrap"
                              : "px-2 sm:px-3 py-1 rounded-full text-xs font-medium bg-amber-900/50 text-amber-300 border border-amber-800/50 whitespace-nowrap"
                          }
                        >
                          {project.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  {expandedProjects.includes(project.id) && (
                    <div className="px-4 sm:px-6 pb-4 sm:pb-6 border-t border-gray-800">
                      <div className="pt-4 space-y-4">
                        <div>
                          <h4 className="text-sm font-medium text-orange-300 mb-2">
                            Tech Stack
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {project.tech.map((tech) => (
                              <span
                                key={tech}
                                className="px-2 sm:px-3 py-1 bg-orange-900/30 text-orange-200 rounded-full text-xs border border-orange-800/50"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-medium text-orange-300 mb-2">
                            Key Features
                          </h4>
                          <ul className="space-y-1">
                            {project.features.map((feature, index) => (
                              <li
                                key={index}
                                className="flex items-start space-x-2 text-sm text-gray-400"
                              >
                                <Circle className="w-3 h-3 text-orange-400 mt-0.5 flex-shrink-0" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 pt-2">
                          <a
                            href={project.link}
                            className="flex items-center justify-center space-x-2 text-sm text-orange-300 hover:text-orange-200 transition-colors px-3 py-2 bg-orange-900/20 rounded-lg border border-orange-800/30"
                          >
                            <FaGithub className="w-4 h-4" />
                            <span>View Code</span>
                          </a>
                          <a
                            href={project.demo}
                            className="flex items-center justify-center space-x-2 text-sm text-red-300 hover:text-red-200 transition-colors px-3 py-2 bg-red-900/20 rounded-lg border border-red-800/30"
                          >
                            <ExternalLink className="w-4 h-4" />
                            <span>Live Demo</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Patents & Publications Section */}
          {activeSection === "research" && (
            <div className="space-y-6">
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent mb-6">
                Patents & Publications
              </h1>

              {/* Patent */}
              <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-orange-800/40 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-orange-300">
                    Published Patent
                  </h2>

                  <span className="px-3 py-1 text-xs font-medium rounded-full bg-emerald-900/40 text-emerald-300 border border-emerald-700">
                    Published • 2025
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-gray-100 mb-3">
                  Smart Therapeutic Glass with Integrated Breathing Assistance
                  and Temple Massage Functionality
                </h3>

                <p className="text-gray-400 mb-4">
                  <strong>Patent Number:</strong> 202541092481
                </p>

                <p className="text-gray-300 leading-relaxed mb-5">
                  Designed an intelligent wearable healthcare device integrating
                  embedded electronics, wireless communication, and mobile
                  connectivity to provide breathing assistance and automated
                  temple massage. The system employs real-time sensing, adaptive
                  control logic, and scalable hardware-software integration to
                  improve user comfort and personalized healthcare.
                </p>

                <div>
                  <h4 className="text-orange-300 font-medium mb-3">
                    Technologies Used
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {[
                      "Embedded Systems",
                      "IoT",
                      "Embedded C",
                      "Wireless Communication",
                      "Sensor Integration",
                      "Hardware Design",
                    ].map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-orange-900/20 text-orange-200 text-sm border border-orange-700/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Publication */}
              <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-red-800/40 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-red-300">
                    Research Publication
                  </h2>

                  <span className="px-3 py-1 text-xs font-medium rounded-full bg-blue-900/40 text-blue-300 border border-blue-700">
                    Research Work
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-gray-100 mb-3">
                  Predicting Depth of Anaesthesia from Single-Channel EEG using
                  a Deep TCN-BiLSTM-Attention Model with EWMA
                </h3>

                <p className="text-gray-300 leading-relaxed mb-5">
                  Developed a deep learning framework for predicting the
                  Bispectral Index (BIS) from single-channel EEG signals. The
                  model combines Temporal Convolutional Networks (TCN),
                  Bidirectional LSTM, and an Attention mechanism with
                  Exponentially Weighted Moving Average (EWMA) smoothing to
                  improve prediction accuracy and robustness in monitoring the
                  depth of anaesthesia.
                </p>

                <div className="mb-5">
                  <h4 className="text-red-300 font-medium mb-3">
                    Research Areas
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {[
                      "Deep Learning",
                      "EEG Signal Processing",
                      "Biomedical Engineering",
                      "CNN",
                      "BiLSTM",
                      "Attention Mechanism",
                      "Time Series Analysis",
                      "Python",
                    ].map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 rounded-full bg-red-900/20 text-red-200 text-sm border border-red-700/30"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-700 pt-4">
                  <h4 className="text-gray-200 font-medium mb-2">
                    Research Highlights
                  </h4>

                  <ul className="space-y-2 text-gray-400">
                    <li>• Single-channel EEG-based BIS prediction</li>
                    <li>• Deep TCN-BiLSTM architecture with Attention</li>
                    <li>• EWMA-based output smoothing</li>
                    <li>
                      • Biomedical signal processing and feature extraction
                    </li>
                    <li>• Machine learning for healthcare applications</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Skills Section */}
          {activeSection === "skills" && (
            <div className="space-y-4 sm:space-y-6">
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent mb-4 sm:mb-6">
                Skills & Tools
              </h1>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                {Object.entries(skills).map(([category, skillList]) => (
                  <div
                    key={category}
                    className="bg-gray-900 border border-gray-800 rounded-lg p-4 sm:p-6 hover:border-orange-800/30 transition-colors"
                  >
                    <h3 className="text-lg font-semibold text-gray-100 mb-4 flex items-center">
                      <Zap className="w-5 h-5 mr-2 text-orange-400" />
                      {category}
                    </h3>
                    <div className="space-y-3">
                      {skillList.map((skill) => (
                        <div
                          key={skill}
                          className="flex items-center justify-between p-2 bg-gray-800/30 rounded-lg"
                        >
                          <span className="text-gray-300 text-sm sm:text-base">
                            {skill}
                          </span>
                          <div className="flex space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <div
                                key={i}
                                className={
                                  i <
                                  (category === "Currently Learning" ? 2 : 4)
                                    ? "w-2 h-2 rounded-full transition-colors bg-gradient-to-r from-orange-500 to-red-500"
                                    : "w-2 h-2 rounded-full transition-colors bg-gray-700"
                                }
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Experience Section */}
          {activeSection === "experience" && (
            <div className="space-y-4 sm:space-y-6">
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent mb-4 sm:mb-6">
                Experience
              </h1>

              <div className="space-y-4 sm:space-y-6">
                <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 sm:p-6 hover:border-orange-800/30 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                    <div className="mb-2 sm:mb-0">
                      <h3 className="text-lg font-semibold text-gray-100">
                        Engineering Intern
                      </h3>
                      <p className="text-orange-300">DRDO – SSPL</p>
                    </div>
                    <span className="text-sm text-gray-500 bg-gray-800/50 px-3 py-1 rounded-full self-start">
                      2025
                    </span>
                  </div>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-start space-x-2 p-2 bg-gray-800/30 rounded">
                      <Circle className="w-3 h-3 mt-2 flex-shrink-0 text-orange-400" />
                      <span className="text-sm sm:text-base">
                        Developed data-driven software models using Python and
                        MATLAB to simulate complex systems.
                      </span>
                    </li>
                    <li className="flex items-start space-x-2 p-2 bg-gray-800/30 rounded">
                      <Circle className="w-3 h-3 mt-2 flex-shrink-0 text-orange-400" />
                      <span className="text-sm sm:text-base">
                        Designed reusable computational modules and optimized
                        algorithms for performance.
                      </span>
                    </li>
                    <li className="flex items-start space-x-2 p-2 bg-gray-800/30 rounded">
                      <Circle className="w-3 h-3 mt-2 flex-shrink-0 text-orange-400" />
                      <span className="text-sm sm:text-base">
                        Worked extensively with data processing, numerical
                        computation, and debugging large codebases.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Contact Section */}
          {activeSection === "contact" && (
            <div className="space-y-4 sm:space-y-6">
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent mb-4 sm:mb-6">
                Get In Touch
              </h1>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 sm:p-6 hover:border-orange-800/30 transition-colors">
                  <h3 className="text-lg font-semibold text-gray-100 mb-4 flex items-center">
                    <Mail className="w-5 h-5 mr-2 text-orange-400" />
                    Contact Information
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg">
                      <Mail className="w-5 h-5 text-orange-400 flex-shrink-0" />
                      <span className="text-gray-300 text-sm sm:text-base break-all">
                        abhishekkumar.singh070604@gmail.com
                      </span>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg">
                      <Phone className="w-5 h-5 text-orange-400 flex-shrink-0" />
                      <span className="text-gray-300 text-sm sm:text-base">
                        +91 6394907468
                      </span>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg">
                      <MapPin className="w-5 h-5 text-orange-400 flex-shrink-0" />
                      <span className="text-gray-300 text-sm sm:text-base">
                        Chennai, India
                      </span>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg">
                      <Calendar className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                      <span className="text-gray-300 text-sm sm:text-base">
                        Available for work
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 sm:p-6 hover:border-orange-800/30 transition-colors">
                  <h3 className="text-lg font-semibold text-gray-100 mb-4 flex items-center">
                    <Users className="w-5 h-5 mr-2 text-red-400" />
                    Social Links
                  </h3>
                  <div className="space-y-4">
                    <a
                      href="https://github.com/thakurabhi0706"
                      className="flex items-center space-x-3 text-gray-300 hover:text-orange-300 transition-colors p-3 bg-gray-800/30 rounded-lg hover:bg-orange-900/20"
                    >
                      <FaGithub className="w-5 h-5 flex-shrink-0" />
                      <span className="text-sm sm:text-base break-all">
                        github.com/thakurabhi0706
                      </span>
                    </a>
                    <a
                      href="https://www.linkedin.com/in/abhishek-kumar-singh-a187972b5"
                      className="flex items-center space-x-3 text-gray-300 hover:text-orange-300 transition-colors p-3 bg-gray-800/30 rounded-lg hover:bg-orange-900/20"
                    >
                      <FaLinkedin className="w-5 h-5 flex-shrink-0" />
                      <span className="text-sm sm:text-base break-all">
                        linkedin.com/in/abhishek-kumar-singh
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 sm:p-6 hover:border-orange-800/30 transition-colors">
                <h3 className="text-lg font-semibold text-gray-100 mb-4 flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-emerald-400" />
                  Availability
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-emerald-900/20 rounded-lg border border-emerald-800/30">
                    <div className="text-lg font-semibold text-emerald-400">
                      Available
                    </div>
                    <div className="text-sm text-gray-400">
                      Open to Internships
                    </div>
                  </div>
                  <div className="text-center p-4 bg-orange-900/20 rounded-lg border border-orange-800/30">
                    <div className="text-lg font-semibold text-orange-400">
                      24 hours
                    </div>
                    <div className="text-sm text-gray-400">Response time</div>
                  </div>
                  <div className="text-center p-4 bg-red-900/20 rounded-lg border border-red-800/30 sm:col-span-2 lg:col-span-1">
                    <div className="text-lg font-semibold text-red-400">
                      Any
                    </div>
                    <div className="text-sm text-gray-400">Work preference</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
