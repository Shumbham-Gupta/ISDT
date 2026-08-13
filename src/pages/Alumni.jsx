import React, { useState } from 'react';
import { 
  Users, Award, Sparkles, Send, CheckCircle, 
  MapPin, Briefcase, GraduationCap, Heart, Globe, 
  ChevronRight, ArrowRight
} from 'lucide-react';
import { distinguishedAlumni } from '../data/collegeData';

export const Alumni = () => {
  const [formData, setFormData] = useState({
    name: '',
    batch: '',
    course: 'B.A.',
    profession: '',
    organization: '',
    city: 'Prayagraj',
    email: '',
    phone: '',
    contribution: 'Mentorship'
  });
  const [registered, setRegistered] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setRegistered(true);
  };

  return (
    <div className="bg-[#FFFDF9] dark:bg-[#0E1626] text-gray-800 dark:text-gray-100 min-h-screen">
      
      {/* Header Banner */}
      <section className="relative py-16 bg-gradient-to-r from-[#0F284E] via-[#1B365D] to-[#2563EB] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#93C5FD_1px,transparent_1px)] [background-size:24px_24px] opacity-15"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-200 bg-black/20 px-3 py-1 rounded-full inline-block mb-3 border border-blue-300/30">
            Global Legacy & Brotherhood
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif">
            ISDC Alumni Association (ISDCAA)
          </h1>
          <p className="mt-3 text-sm sm:text-base text-blue-100 max-w-2xl mx-auto font-light">
            Connecting generations of graduates across the judiciary, civil services, defense laboratories, corporate industry, and academia.
          </p>
        </div>
      </section>

      {/* Distinguished Alumni Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider">
            Pride of the College
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold font-serif text-gray-900 dark:text-white mt-1">
            Distinguished Alumni
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-2">
            Celebrating alumni who exemplify the foundational values of Babu Iswar Saran through outstanding national contributions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {distinguishedAlumni.map((alum, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-[#111A2E] rounded-2xl border border-blue-100 dark:border-blue-900/60 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group hover:border-[#2563EB]"
            >
              <div>
                <div className="h-48 overflow-hidden bg-gray-100 dark:bg-gray-800">
                  <img
                    src={alum.image}
                    alt={alum.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-5">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-[#1B365D] dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                    {alum.batch}
                  </span>
                  <h3 className="text-base font-bold font-serif text-gray-900 dark:text-white mt-2 group-hover:text-[#2563EB] transition">
                    {alum.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#2563EB] dark:text-blue-400 mt-0.5">
                    {alum.position}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">
                    {alum.achievement}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-blue-50/50 dark:bg-blue-950/40 border-t border-blue-100 dark:border-blue-900/40 text-[11px] text-gray-500 flex items-center justify-between">
                <span>ISDC Chapter</span>
                <span className="text-[#1B365D] dark:text-blue-300 font-semibold">Distinguished Fellow</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Alumni Association & Registration Form */}
      <section className="bg-[#F4F8FC] dark:bg-[#0A192F] py-16 border-y border-blue-200/50 dark:border-blue-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Association info */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider">
                Stay Connected
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold font-serif text-gray-900 dark:text-white">
                Join the ISDC Alumni Network
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                Whether you graduated in 1975 or 2025, you remain an integral pillar of the ISDC family. Reconnect with batchmates, mentor current students, conduct guest lectures, and support college endowments.
              </p>

              <div className="space-y-3 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                <div className="flex items-start gap-2.5">
                  <CheckCircle size={16} className="text-[#2563EB] flex-shrink-0 mt-0.5" />
                  <span>Annual Global Alumni Meet every December on campus</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle size={16} className="text-[#2563EB] flex-shrink-0 mt-0.5" />
                  <span>Student Mentorship & Mock Interview Panels</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle size={16} className="text-[#2563EB] flex-shrink-0 mt-0.5" />
                  <span>Regional Chapters in Prayagraj, New Delhi, Lucknow & Bengaluru</span>
                </div>
              </div>
            </div>

            {/* Right Registration Card */}
            <div className="lg:col-span-7 bg-white dark:bg-[#111A2E] p-8 rounded-3xl border border-blue-100 dark:border-blue-900/60 shadow-xl">
              <h3 className="text-xl font-bold font-serif text-gray-900 dark:text-white mb-1">
                Alumni Registration & Directory Form
              </h3>
              <p className="text-xs text-gray-500 mb-6">
                Register to receive institutional newsletters, election ballots, and reunion invites.
              </p>

              {registered ? (
                <div className="p-6 bg-blue-50 dark:bg-blue-950/40 rounded-2xl border border-blue-200 dark:border-blue-800 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-blue-100 text-[#1B365D] dark:text-blue-300 flex items-center justify-center mx-auto">
                    <CheckCircle size={28} />
                  </div>
                  <h4 className="text-base font-bold text-blue-900 dark:text-blue-200">
                    Welcome Home, {formData.name}!
                  </h4>
                  <p className="text-xs text-blue-800 dark:text-blue-300 max-w-md mx-auto">
                    Your alumni membership profile for class of <strong className="text-gray-900 dark:text-white">{formData.batch}</strong> has been logged into the ISDCAA Global Directory.
                  </p>
                  <div className="p-2.5 bg-white dark:bg-gray-800 rounded-lg text-xs font-mono font-bold text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-gray-700">
                    ISDCAA-MEM-{Math.floor(10000 + Math.random() * 90000)}
                  </div>
                  <button
                    onClick={() => setRegistered(false)}
                    className="px-4 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-semibold"
                  >
                    Edit Profile
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Smt. Vandana Mishra"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2563EB]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                        Passing Batch Year *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 1998 or 2015"
                        value={formData.batch}
                        onChange={(e) => setFormData({ ...formData, batch: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2563EB]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                        Course Graduated *
                      </label>
                      <select
                        value={formData.course}
                        onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2563EB]"
                      >
                        <option value="B.A.">Bachelor of Arts (B.A.)</option>
                        <option value="B.Sc.">Bachelor of Science (B.Sc.)</option>
                        <option value="B.Com.">Bachelor of Commerce (B.Com.)</option>
                        <option value="B.A. LL.B.">B.A. LL.B. (5-Year Law)</option>
                        <option value="M.A.">Master of Arts (M.A.)</option>
                        <option value="M.Com.">Master of Commerce (M.Com.)</option>
                        <option value="Ph.D.">Doctor of Philosophy (Ph.D.)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                        Current Designation / Profession *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Advocate / IAS / Scientist / Manager"
                        value={formData.profession}
                        onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2563EB]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="alumni@domain.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2563EB]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="10-digit mobile"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2563EB]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      How would you like to contribute back to ISDC?
                    </label>
                    <select
                      value={formData.contribution}
                      onChange={(e) => setFormData({ ...formData, contribution: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2563EB]"
                    >
                      <option value="Mentorship">Mentoring Students & Career Guidance</option>
                      <option value="GuestLectures">Delivering Guest Lectures & Workshops</option>
                      <option value="Internships">Offering Internships & Placements</option>
                      <option value="Endowments">Sponsoring Scholarships & Endowments</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#1B365D] via-[#2563EB] to-[#E67E22] text-white text-xs font-bold shadow-md hover:shadow-lg transition cursor-pointer"
                  >
                    Submit Alumni Registration
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};
