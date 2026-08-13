import React, { useState } from 'react';
import { 
  FileText, Award, CalendarCheck, Calendar, 
  BookMarked, UsersRound, Briefcase, LifeBuoy, 
  Download, ArrowRight, CheckCircle, Search, ExternalLink, 
  Sparkles, ShieldCheck, Clock, User, Send
} from 'lucide-react';
import { studentServices, quickNotices } from '../data/collegeData';

export const Students = () => {
  const [activeTab, setActiveTab] = useState('exams');
  const [enrollNo, setEnrollNo] = useState('');
  const [attendanceResult, setAttendanceResult] = useState(null);
  const [grievanceData, setGrievanceData] = useState({ name: '', roll: '', category: 'Academic', desc: '' });
  const [grievanceSubmitted, setGrievanceSubmitted] = useState(false);

  const handleCheckAttendance = (e) => {
    e.preventDefault();
    if (!enrollNo.trim()) return;
    setAttendanceResult({
      studentName: 'Aman Tripathi',
      course: 'B.A. (History, Pol Sci, English) - Semester IV',
      overallAttendance: '86.4%',
      status: 'Eligible for Semester Examination',
      subjects: [
        { name: 'Ancient History IV', attended: '32/36', pct: '88.8%' },
        { name: 'Political Science IV', attended: '28/34', pct: '82.3%' },
        { name: 'English Literature IV', attended: '30/34', pct: '88.2%' }
      ]
    });
  };

  const handleGrievanceSubmit = (e) => {
    e.preventDefault();
    setGrievanceSubmitted(true);
  };

  return (
    <div className="bg-[#FFFDF9] dark:bg-[#0E1626] text-gray-800 dark:text-gray-100 min-h-screen">
      
      {/* Header Banner */}
      <section className="relative py-16 bg-gradient-to-r from-[#0F284E] via-[#1B365D] to-[#2563EB] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#93C5FD_1px,transparent_1px)] [background-size:24px_24px] opacity-15"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-200 bg-black/20 px-3 py-1 rounded-full inline-block mb-3 border border-blue-300/30">
            Digital Campus Services
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif">
            Student Support & Life Hub
          </h1>
          <p className="mt-3 text-sm sm:text-base text-blue-100 max-w-2xl mx-auto font-light">
            One-stop digital gateway for examination schedules, semester results, state scholarships, smart attendance, student societies, and placement drives.
          </p>
        </div>
      </section>

      {/* Main Student Portal Container */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Navigation Grid of Services */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {[
            { id: 'exams', label: 'Examinations', icon: FileText },
            { id: 'scholarships', label: 'Scholarships', icon: Award },
            { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
            { id: 'calendar', label: 'Academic Calendar', icon: Calendar },
            { id: 'clubs', label: 'Clubs & NSS/NCC', icon: UsersRound },
            { id: 'grievance', label: 'Grievance Redress', icon: LifeBuoy }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`p-3.5 rounded-xl text-center flex flex-col items-center justify-center gap-2 border transition cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#1B365D] text-white border-blue-400 shadow-md'
                    : 'bg-white dark:bg-[#111A2E] text-gray-700 dark:text-gray-300 border-blue-100 dark:border-blue-900/60 hover:bg-blue-50 dark:hover:bg-blue-950'
                }`}
              >
                <Icon size={20} className={activeTab === tab.id ? 'text-amber-400' : 'text-[#2563EB]'} />
                <span className="text-xs font-bold">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Examination Notices & Results */}
        {activeTab === 'exams' && (
          <div className="space-y-8">
            <div className="bg-white dark:bg-[#111A2E] rounded-2xl p-6 sm:p-8 border border-blue-100 dark:border-blue-900/60 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4">
                <div>
                  <h3 className="text-xl font-bold font-serif text-gray-900 dark:text-white">
                    Examination Schedule & Hall Tickets
                  </h3>
                  <p className="text-xs text-gray-500">
                    Conducted in accordance with University of Allahabad semester guidelines.
                  </p>
                </div>
                <a
                  href="https://allduniv.ac.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:underline"
                >
                  <span>University Result Portal</span>
                  <ExternalLink size={13} />
                </a>
              </div>

              <div className="space-y-3">
                {[
                  { title: "B.A. & B.Sc. Even Semester (IV & VI) Examination Schedule 2026", date: "August 12, 2026", type: "Admit Card & Routine" },
                  { title: "B.A. LL.B. (5-Year) End Semester Back-Paper Examination Notice", date: "August 09, 2026", type: "Back Paper Form" },
                  { title: "M.A. & M.Com. Semester II Examination Form Submission Deadline", date: "August 05, 2026", type: "Exam Form" },
                  { title: "Ph.D. Coursework Examination Schedule for 2025-26 Batch", date: "August 01, 2026", type: "Doctoral Routine" }
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-blue-50/40 dark:bg-gray-800/70 border border-blue-100 dark:border-gray-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-xs font-bold text-gray-900 dark:text-white">
                        {item.title}
                      </div>
                      <div className="text-[10px] text-gray-500 mt-0.5">
                        Published: {item.date} • Category: {item.type}
                      </div>
                    </div>
                    <button
                      onClick={() => alert(`Downloading notice: ${item.title}`)}
                      className="self-start sm:self-auto px-4 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-semibold shadow hover:bg-[#1d4ed8] transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download size={13} />
                      Download PDF
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Scholarships */}
        {activeTab === 'scholarships' && (
          <div className="bg-white dark:bg-[#111A2E] rounded-2xl p-6 sm:p-8 border border-blue-100 dark:border-blue-900/60 shadow-sm space-y-6">
            <div>
              <h3 className="text-xl font-bold font-serif text-gray-900 dark:text-white">
                Government & Trust Scholarship Assistance
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                ISDC Scholarship Cell assists students with state, central, and trust welfare schemes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-xl bg-blue-50/60 dark:bg-gray-800 border border-blue-200 dark:border-gray-700 space-y-2">
                <div className="text-xs font-bold text-[#2563EB] uppercase">State Government</div>
                <h4 className="text-sm font-bold text-gray-900 dark:text-white">UP Post-Matric Scholarship</h4>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Fee reimbursement and maintenance allowances for SC, ST, OBC, General (EWS) and Minority category students.
                </p>
                <div className="pt-2 text-xs font-bold text-[#1B365D] dark:text-blue-300">
                  Portal: scholarship.up.gov.in
                </div>
              </div>

              <div className="p-5 rounded-xl bg-blue-50/60 dark:bg-gray-800 border border-blue-200 dark:border-gray-700 space-y-2">
                <div className="text-xs font-bold text-[#1B365D] dark:text-blue-400 uppercase">Central Government</div>
                <h4 className="text-sm font-bold text-gray-900 dark:text-white">National Scholarship Portal (NSP)</h4>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Central sector schemes for meritorious college students, single girl child scholarships, and disability support.
                </p>
                <div className="pt-2 text-xs font-bold text-[#2563EB] dark:text-blue-300">
                  Portal: scholarships.gov.in
                </div>
              </div>

              <div className="p-5 rounded-xl bg-amber-50/60 dark:bg-gray-800 border border-amber-200 dark:border-gray-700 space-y-2">
                <div className="text-xs font-bold text-[#E67E22] uppercase">Institutional Bursary</div>
                <h4 className="text-sm font-bold text-gray-900 dark:text-white">Iswar Saran Trust Merit Award</h4>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Financial assistance for underprivileged students excelling in academics, debate, legal moot courts, and athletics.
                </p>
                <div className="pt-2 text-xs font-bold text-[#E67E22]">
                  Apply via Principal Secretariat
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Attendance Portal Demo */}
        {activeTab === 'attendance' && (
          <div className="bg-white dark:bg-[#111A2E] rounded-2xl p-6 sm:p-8 border border-blue-100 dark:border-blue-900/60 shadow-sm space-y-6">
            <div>
              <h3 className="text-xl font-bold font-serif text-gray-900 dark:text-white">
                Smart ERP Student Attendance Portal
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                Real-time tracking synchronized with biometric and classroom lecture logs.
              </p>
            </div>

            <form onSubmit={handleCheckAttendance} className="max-w-md space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Enter Student Roll / Enrollment Number
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="e.g. 24ISDCBA0142"
                    value={enrollNo}
                    onChange={(e) => setEnrollNo(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-blue-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2563EB]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-bold shadow hover:bg-[#1d4ed8] transition flex-shrink-0 cursor-pointer"
                  >
                    Check
                  </button>
                </div>
              </div>
            </form>

            {attendanceResult && (
              <div className="p-5 rounded-xl bg-blue-50/70 dark:bg-gray-800/80 border border-blue-200 dark:border-gray-700 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-blue-100 dark:border-gray-700 pb-3 gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white">
                      {attendanceResult.studentName}
                    </h4>
                    <div className="text-xs text-gray-500">{attendanceResult.course}</div>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-blue-100 text-[#1B365D] text-xs font-bold border border-blue-200">
                    Overall: {attendanceResult.overallAttendance}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {attendanceResult.subjects.map((sub, i) => (
                    <div key={i} className="p-3 bg-white dark:bg-[#111A2E] rounded-lg border border-blue-100 dark:border-gray-700">
                      <div className="text-xs font-bold text-gray-900 dark:text-white">{sub.name}</div>
                      <div className="text-[11px] text-gray-500 mt-1">Lectures: {sub.attended}</div>
                      <div className="text-xs font-bold text-[#2563EB] mt-0.5">{sub.pct} Attendance</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Academic Calendar */}
        {activeTab === 'calendar' && (
          <div className="bg-white dark:bg-[#111A2E] rounded-2xl p-6 sm:p-8 border border-blue-100 dark:border-blue-900/60 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold font-serif text-gray-900 dark:text-white">
                  Academic Calendar 2026-27
                </h3>
                <p className="text-xs text-gray-500">University of Allahabad Constituent Schedule</p>
              </div>
              <button
                onClick={() => alert('Downloading official Academic Calendar 2026-27 PDF')}
                className="px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow"
              >
                <Download size={13} />
                Download PDF
              </button>
            </div>

            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {[
                { date: "July 15 - August 15, 2026", event: "CUET-UG & PGAT Admission Counseling & Enrollment", status: "Active" },
                { date: "August 20, 2026", event: "Commencement of Classes for Odd Semesters (I, III, V)", status: "Upcoming" },
                { date: "October 10-15, 2026", event: "Mid-Semester Internal Assessments & Project Submissions", status: "Scheduled" },
                { date: "November 25 - December 20, 2026", event: "University End-Semester Examinations (Odd Semesters)", status: "Scheduled" },
                { date: "January 05, 2027", event: "Commencement of Even Semester Classes", status: "Scheduled" },
                { date: "February 20-22, 2027", event: "Annual Inter-College Cultural Fest & Sports Meet 'Tarang'", status: "Annual Fest" }
              ].map((cal, idx) => (
                <div key={idx} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold text-gray-900 dark:text-white">{cal.event}</div>
                    <div className="text-[11px] text-gray-500">{cal.date}</div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-[#1B365D] dark:text-blue-300 self-start sm:self-auto border border-blue-200 dark:border-blue-800">
                    {cal.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Clubs & NSS/NCC */}
        {activeTab === 'clubs' && (
          <div className="bg-white dark:bg-[#111A2E] rounded-2xl p-6 sm:p-8 border border-blue-100 dark:border-blue-900/60 shadow-sm space-y-6">
            <div>
              <h3 className="text-xl font-bold font-serif text-gray-900 dark:text-white">
                Student Societies, NSS & NCC Wings
              </h3>
              <p className="text-xs text-gray-500">Nurturing holistic creativity, leadership, and public service.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-xl bg-blue-50/40 dark:bg-gray-800 border border-blue-100 dark:border-gray-700 space-y-2">
                <div className="text-xs font-bold text-[#2563EB] uppercase">Community Service</div>
                <h4 className="text-sm font-bold text-gray-900 dark:text-white">National Service Scheme (NSS)</h4>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  4 active units conducting rural health camps, blood donation drives, tree plantation, and adult literacy missions.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-blue-50/40 dark:bg-gray-800 border border-blue-100 dark:border-gray-700 space-y-2">
                <div className="text-xs font-bold text-[#1B365D] dark:text-blue-300 uppercase">Defense & Discipline</div>
                <h4 className="text-sm font-bold text-gray-900 dark:text-white">National Cadet Corps (NCC)</h4>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Army and Naval wings providing 'B' and 'C' certificate training with annual Republic Day parade contingents.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-blue-50/40 dark:bg-gray-800 border border-blue-100 dark:border-gray-700 space-y-2">
                <div className="text-xs font-bold text-[#2563EB] uppercase">Legal Empowerment</div>
                <h4 className="text-sm font-bold text-gray-900 dark:text-white">ISDC Legal Aid Clinic</h4>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Faculty of Law student clinic providing free legal counseling and rights awareness workshops to local residents.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 6: Grievance Redressal */}
        {activeTab === 'grievance' && (
          <div className="bg-white dark:bg-[#111A2E] rounded-2xl p-6 sm:p-8 border border-blue-100 dark:border-blue-900/60 shadow-sm space-y-6">
            <div>
              <h3 className="text-xl font-bold font-serif text-gray-900 dark:text-white">
                Online Student Grievance Redressal Cell
              </h3>
              <p className="text-xs text-gray-500">Zero tolerance towards ragging, harassment, and procedural delays.</p>
            </div>

            {grievanceSubmitted ? (
              <div className="p-6 bg-blue-50 dark:bg-blue-950/40 rounded-xl border border-blue-200 dark:border-blue-800 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-[#1B365D] dark:text-blue-300 flex items-center justify-center mx-auto">
                  <CheckCircle size={28} />
                </div>
                <h4 className="text-base font-bold text-blue-900 dark:text-blue-200">Grievance Registered Successfully</h4>
                <p className="text-xs text-blue-800 dark:text-blue-300 max-w-md mx-auto">
                  Your grievance ticket has been routed to the Proctorial Board & Grievance Redressal Committee. Tracking ID: <span className="font-mono font-bold">GRV-2026-{Math.floor(1000 + Math.random() * 9000)}</span>.
                </p>
                <button
                  onClick={() => setGrievanceSubmitted(false)}
                  className="px-4 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-semibold"
                >
                  Submit Another Grievance
                </button>
              </div>
            ) : (
              <form onSubmit={handleGrievanceSubmit} className="space-y-4 max-w-xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      Student Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={grievanceData.name}
                      onChange={(e) => setGrievanceData({ ...grievanceData, name: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-blue-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      Enrollment / Roll No. *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 24ISDCBA0142"
                      value={grievanceData.roll}
                      onChange={(e) => setGrievanceData({ ...grievanceData, roll: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-blue-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Grievance Category *
                  </label>
                  <select
                    value={grievanceData.category}
                    onChange={(e) => setGrievanceData({ ...grievanceData, category: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-blue-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option value="Academic">Academic / Lecture Scheduling</option>
                    <option value="Examination">Examination & Grade Marksheet</option>
                    <option value="Library">Library & Digital Access</option>
                    <option value="Scholarship">Scholarship Verification Issue</option>
                    <option value="Anti-Ragging">Anti-Ragging / Security Concern</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Description of Issue *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your issue with dates and relevant particulars..."
                    value={grievanceData.desc}
                    onChange={(e) => setGrievanceData({ ...grievanceData, desc: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-blue-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#1B365D] to-[#2563EB] text-white text-xs font-bold shadow hover:brightness-110 transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Send size={14} />
                  Submit Grievance to Proctorial Board
                </button>
              </form>
            )}
          </div>
        )}

      </section>

    </div>
  );
};
