import React, { useState } from 'react';
import { 
  Users, 
  FileText, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  Plus,
  User,
  Briefcase,
  Mail,
  Phone,
  Upload,
  File,
  Download
} from 'lucide-react';

const ResumeManagementSystem = () => {
  const [activeTab, setActiveTab] = useState('resume-entry');
  const [uploadedFile, setUploadedFile] = useState(null);

  // State for resumes
  const [resumes, setResumes] = useState([
    {
      id: 1,
      name: 'احمد محمدی',
      position: 'توسعه‌دهنده فرانت‌اند',
      email: 'ahmad@example.com',
      phone: '09123456789',
      experience: '3 سال',
      skills: 'React, JavaScript, CSS',
      status: 'pending',
      submittedBy: 'علی رضایی',
      submittedAt: '1403/03/15',
      interviewDate: null,
      interviewers: [],
      interviewResult: null,
      resumeFile: 'احمد_محمدی_رزومه.pdf'
    },
    {
      id: 2,
      name: 'فاطمه احمدی',
      position: 'طراح UI/UX',
      email: 'fateme@example.com',
      phone: '09198765432',
      experience: '5 سال',
      skills: 'Figma, Adobe XD, Sketch',
      status: 'approved',
      submittedBy: 'مریم کریمی',
      submittedAt: '1403/03/10',
      interviewDate: '1403/03/25',
      interviewers: ['مهندس صادقی', 'خانم نوری'],
      interviewResult: null,
      resumeFile: 'فاطمه_احمدی_رزومه.pdf'
    },
    {
      id: 3,
      name: 'علی حسینی',
      position: 'برنامه‌نویس بک‌اند',
      email: 'ali@example.com',
      phone: '09187654321',
      experience: '4 سال',
      skills: 'Node.js, Python, MongoDB',
      status: 'rejected',
      submittedBy: 'محمد رضایی',
      submittedAt: '1403/03/05',
      interviewDate: null,
      interviewers: [],
      interviewResult: null,
      resumeFile: 'علی_حسینی_رزومه.pdf'
    }
  ]);

  const [interviews, setInterviews] = useState([
    {
      id: 1,
      resumeId: 2,
      candidateName: 'فاطمه احمدی',
      position: 'طراح UI/UX',
      date: '1403/03/25',
      time: '10:00',
      interviewers: ['مهندس صادقی', 'خانم نوری'],
      status: 'scheduled',
      result: null,
      feedback: ''
    }
  ]);

  // Form states
  const [resumeForm, setResumeForm] = useState({
    name: '',
    position: '',
    email: '',
    phone: '',
    experience: '',
    skills: ''
  });

  const tabs = [
    { id: 'resume-entry', label: 'ثبت رزومه', icon: FileText },
    { id: 'resume-approval', label: 'تایید رزومه‌ها', icon: CheckCircle },
    { id: 'interview-schedule', label: 'زمان‌بندی مصاحبه', icon: Calendar },
    { id: 'interview-results', label: 'نتایج مصاحبه', icon: Users }
  ];

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  const handleResumeSubmit = () => {
    if (!resumeForm.name || !resumeForm.position || !resumeForm.email || !resumeForm.phone || !resumeForm.experience || !resumeForm.skills) {
      alert('لطفاً تمام فیلدها را پر کنید');
      return;
    }
    const newResume = {
      id: Date.now(),
      ...resumeForm,
      status: 'pending',
      submittedBy: 'کاربر فعلی',
      submittedAt: new Date().toLocaleDateString('fa-IR'),
      interviewDate: null,
      interviewers: [],
      interviewResult: null,
      resumeFile: uploadedFile ? uploadedFile.name : null
    };
    setResumes([...resumes, newResume]);
    setResumeForm({
      name: '',
      position: '',
      email: '',
      phone: '',
      experience: '',
      skills: ''
    });
    setUploadedFile(null);
  };

  const handleResumeApproval = (id, status) => {
    setResumes(resumes.map(resume => 
      resume.id === id ? { ...resume, status } : resume
    ));
  };

  const handleInterviewSchedule = (resumeId, date, time, interviewers) => {
    setResumes(resumes.map(resume => 
      resume.id === resumeId 
        ? { ...resume, interviewDate: date, interviewers }
        : resume
    ));

    const resume = resumes.find(r => r.id === resumeId);
    const newInterview = {
      id: Date.now(),
      resumeId,
      candidateName: resume.name,
      position: resume.position,
      date,
      time,
      interviewers,
      status: 'scheduled',
      result: null,
      feedback: ''
    };
    setInterviews([...interviews, newInterview]);
  };

  const handleInterviewResult = (interviewId, result, feedback) => {
    setInterviews(interviews.map(interview =>
      interview.id === interviewId
        ? { ...interview, result, feedback, status: 'completed' }
        : interview
    ));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      case 'approved':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
      case 'rejected':
        return 'bg-red-500/20 text-red-300 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending':
        return 'در انتظار بررسی';
      case 'approved':
        return 'تایید شده';
      case 'rejected':
        return 'رد شده';
      default:
        return status;
    }
  };

  const renderResumeEntry = () => (
    <div className="space-y-8">
      <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-xl rounded-3xl border border-slate-700/50 p-8 shadow-2xl">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-500/25">
            <FileText className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">ثبت رزومه جدید</h1>
            <p className="text-slate-400">اطلاعات کاندید را وارد کنید</p>
          </div>
        </div>

        <div className="space-y-8">
          {/* File Upload Section */}
          <div className="bg-slate-800/40 rounded-2xl border-2 border-dashed border-slate-600/50 p-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-violet-500/25">
                <Upload className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">آپلود فایل رزومه</h3>
              <p className="text-slate-400 mb-6">فایل PDF یا Word رزومه را انتخاب کنید</p>
              
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileUpload}
                className="hidden"
                id="resume-upload"
              />
              <label
                htmlFor="resume-upload"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-violet-500/25 transition-all duration-200 cursor-pointer"
              >
                <File className="w-5 h-5" />
                انتخاب فایل
              </label>
              
              {uploadedFile && (
                <div className="mt-4 flex items-center gap-2 justify-center text-emerald-300">
                  <CheckCircle className="w-5 h-5" />
                  <span>{uploadedFile.name}</span>
                </div>
              )}
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-3">
                نام و نام خانوادگی
              </label>
              <input
                type="text"
                value={resumeForm.name}
                onChange={(e) => setResumeForm({...resumeForm, name: e.target.value})}
                className="w-full px-4 py-4 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-200"
                placeholder="نام کامل را وارد کنید"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-3">
                موقعیت شغلی
              </label>
              <input
                type="text"
                value={resumeForm.position}
                onChange={(e) => setResumeForm({...resumeForm, position: e.target.value})}
                className="w-full px-4 py-4 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-200"
                placeholder="مثال: توسعه‌دهنده فرانت‌اند"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-3">
                ایمیل
              </label>
              <input
                type="email"
                value={resumeForm.email}
                onChange={(e) => setResumeForm({...resumeForm, email: e.target.value})}
                className="w-full px-4 py-4 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-200"
                placeholder="example@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-3">
                شماره تماس
              </label>
              <input
                type="tel"
                value={resumeForm.phone}
                onChange={(e) => setResumeForm({...resumeForm, phone: e.target.value})}
                className="w-full px-4 py-4 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-200"
                placeholder="09123456789"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-3">
                سابقه کار
              </label>
              <input
                type="text"
                value={resumeForm.experience}
                onChange={(e) => setResumeForm({...resumeForm, experience: e.target.value})}
                className="w-full px-4 py-4 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-200"
                placeholder="مثال: 3 سال"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-3">
                مهارت‌ها
              </label>
              <input
                type="text"
                value={resumeForm.skills}
                onChange={(e) => setResumeForm({...resumeForm, skills: e.target.value})}
                className="w-full px-4 py-4 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-200"
                placeholder="مثال: React, JavaScript, CSS"
                required
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleResumeSubmit}
            className="w-full bg-gradient-to-r from-violet-500 to-purple-600 text-white py-4 px-8 rounded-xl font-semibold text-lg hover:shadow-lg hover:shadow-violet-500/25 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            ثبت رزومه
          </button>
        </div>
      </div>
    </div>
  );

  const renderResumeApproval = () => {
    const pendingResumes = resumes.filter(resume => resume.status === 'pending');

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/25">
            <CheckCircle className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">تایید رزومه‌ها</h1>
            <p className="text-slate-400">{pendingResumes.length} رزومه در انتظار بررسی</p>
          </div>
        </div>

        {pendingResumes.length > 0 ? (
          <div className="space-y-6">
            {pendingResumes.map((resume) => (
              <div key={resume.id} className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-6 shadow-xl">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                      <User className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{resume.name}</h3>
                      <p className="text-slate-400 text-lg">{resume.position}</p>
                    </div>
                  </div>
                  <span className={`px-4 py-2 rounded-xl text-sm font-semibold border ${getStatusColor(resume.status)}`}>
                    {getStatusText(resume.status)}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center gap-3 text-slate-300">
                    <Mail className="w-5 h-5 text-violet-400" />
                    <span>{resume.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <Phone className="w-5 h-5 text-violet-400" />
                    <span>{resume.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <Briefcase className="w-5 h-5 text-violet-400" />
                    <span>سابقه کار: {resume.experience}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <User className="w-5 h-5 text-violet-400" />
                    <span>ثبت شده توسط: {resume.submittedBy}</span>
                  </div>
                </div>

                <div className="bg-slate-800/40 rounded-xl p-4 mb-6">
                  <p className="text-slate-300"><strong className="text-white">مهارت‌ها:</strong> {resume.skills}</p>
                </div>

                {resume.resumeFile && (
                  <div className="flex items-center gap-3 mb-6 text-slate-300">
                    <File className="w-5 h-5 text-violet-400" />
                    <span>{resume.resumeFile}</span>
                    <button className="text-violet-400 hover:text-violet-300 transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={() => handleResumeApproval(resume.id, 'approved')}
                    className="flex-1 bg-emerald-500/20 text-emerald-300 py-3 px-6 rounded-xl font-semibold hover:bg-emerald-500/30 transition-all duration-200 border border-emerald-500/30"
                  >
                    تایید
                  </button>
                  <button
                    onClick={() => handleResumeApproval(resume.id, 'rejected')}
                    className="flex-1 bg-red-500/20 text-red-300 py-3 px-6 rounded-xl font-semibold hover:bg-red-500/30 transition-all duration-200 border border-red-500/30"
                  >
                    رد
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-slate-500" />
            </div>
            <h3 className="text-2xl font-bold text-slate-400 mb-2">رزومه‌ای برای تایید وجود ندارد</h3>
            <p className="text-slate-500 text-lg">تمام رزومه‌ها بررسی شده‌اند</p>
          </div>
        )}
      </div>
    );
  };

  const renderInterviewSchedule = () => {
    const approvedResumes = resumes.filter(resume => resume.status === 'approved' && !resume.interviewDate);

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
            <Calendar className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">زمان‌بندی مصاحبه</h1>
            <p className="text-slate-400">{approvedResumes.length} کاندید برای زمان‌بندی مصاحبه</p>
          </div>
        </div>

        {approvedResumes.length > 0 ? (
          <div className="space-y-6">
            {approvedResumes.map((resume) => (
              <div key={resume.id} className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-6 shadow-xl">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg">
                      <User className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{resume.name}</h3>
                      <p className="text-slate-400 text-lg">{resume.position}</p>
                    </div>
                  </div>
                  <span className={`px-4 py-2 rounded-xl text-sm font-semibold border ${getStatusColor(resume.status)}`}>
                    {getStatusText(resume.status)}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-3">
                      تاریخ مصاحبه
                    </label>
                    <input
                      type="text"
                      placeholder="1403/04/15"
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-3">
                      ساعت مصاحبه
                    </label>
                    <input
                      type="time"
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-3">
                      مصاحبه کنندگان
                    </label>
                    <input
                      type="text"
                      placeholder="نام مصاحبه کنندگان"
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                </div>

                <button
                  onClick={() => {
                    const date = '1403/04/15';
                    const time = '10:00';
                    const interviewers = ['مهندس صادقی', 'خانم نوری'];
                    handleInterviewSchedule(resume.id, date, time, interviewers);
                  }}
                  className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-200"
                >
                  تعیین زمان مصاحبه
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Calendar className="w-12 h-12 text-slate-500" />
            </div>
            <h3 className="text-2xl font-bold text-slate-400 mb-2">رزومه‌ای برای زمان‌بندی وجود ندارد</h3>
            <p className="text-slate-500 text-lg">ابتدا رزومه‌ها را تایید کنید</p>
          </div>
        )}
      </div>
    );
  };

  const renderInterviewResults = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
          <Users className="w-7 h-7 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">نتایج مصاحبه</h1>
          <p className="text-slate-400">{interviews.length} مصاحبه انجام شده</p>
        </div>
      </div>

      {interviews.length > 0 ? (
        <div className="space-y-6">
          {interviews.map((interview) => (
            <div key={interview.id} className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-6 shadow-xl">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                    <User className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{interview.candidateName}</h3>
                    <p className="text-slate-400 text-lg">{interview.position}</p>
                  </div>
                </div>
                <span className={`px-4 py-2 rounded-xl text-sm font-semibold border ${
                  interview.status === 'completed' 
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' 
                    : 'bg-blue-500/20 text-blue-300 border-blue-500/30'
                }`}>
                  {interview.status === 'completed' ? 'تکمیل شده' : 'زمان‌بندی شده'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-3 text-slate-300">
                  <Calendar className="w-5 h-5 text-indigo-400" />
                  <span>{interview.date} - {interview.time}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <Users className="w-5 h-5 text-indigo-400" />
                  <span>مصاحبه کنندگان: {interview.interviewers.join(', ')}</span>
                </div>
              </div>

              {interview.status === 'scheduled' && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-4">
                      نتیجه مصاحبه
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button className="p-4 bg-emerald-500/20 text-emerald-300 rounded-xl border border-emerald-500/30 hover:bg-emerald-500/30 transition-all duration-200 font-semibold">
                        قبول
                      </button>
                      <button className="p-4 bg-red-500/20 text-red-300 rounded-xl border border-red-500/30 hover:bg-red-500/30 transition-all duration-200 font-semibold">
                        رد
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-3">
                      نظرات و بازخورد
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                      placeholder="نظرات خود را درباره کاندید وارد کنید..."
                    />
                  </div>

                  <button
                    onClick={() => handleInterviewResult(interview.id, 'passed', 'کاندید مناسبی است')}
                    className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-500/25 transition-all duration-200"
                  >
                    ثبت نتیجه
                  </button>
                </div>
              )}

              {interview.status === 'completed' && (
                <div className="bg-slate-800/40 rounded-xl p-6 border border-slate-700/50">
                  <div className="flex items-center gap-3 mb-4">
                    {interview.result === 'passed' ? (
                      <CheckCircle className="w-6 h-6 text-emerald-400" />
                    ) : (
                      <XCircle className="w-6 h-6 text-red-400" />
                    )}
                    <span className={`font-bold text-lg ${
                      interview.result === 'passed' ? 'text-emerald-400' : 'text-red-400'
                    }`}>
                      {interview.result === 'passed' ? 'قبول شده' : 'رد شده'}
                    </span>
                  </div>
                  <p className="text-slate-300 text-lg">{interview.feedback}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Users className="w-12 h-12 text-slate-500" />
          </div>
          <h3 className="text-2xl font-bold text-slate-400 mb-2">مصاحبه‌ای زمان‌بندی نشده</h3>
          <p className="text-slate-500 text-lg">ابتدا مصاحبه‌ها را زمان‌بندی کنید</p>
        </div>
      )}
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'resume-entry':
        return renderResumeEntry();
      case 'resume-approval':
        return renderResumeApproval();
      case 'interview-schedule':
        return renderInterviewSchedule();
      case 'interview-results':
        return renderInterviewResults();
      default:
        return renderResumeEntry();
    }
  };

  return (
    <div className="min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-4">
          {/* Tabs */}
          <nav className="flex gap-2 overflow-x-auto headerBg p-1 rounded-3xl">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center gap-3 px-6 py-3 rounded-3xl font-semibold transition-all duration-200 whitespace-nowrap
                    ${isActive
                      ? 'bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-lg shadow-violet-500/25'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
     

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {renderContent()}
      </main>

      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>
    </div>
  );
};

export default ResumeManagementSystem;