import React, { useState } from 'react';
import { 
  User, 
  Building, 
  Calendar, 
  FileText, 
  Clock, 
  CheckCircle, 
  XCircle, 
  MapPin,
  DollarSign,
  BookOpen,
  Award,
  Bell,
  Plus,
  TrendingUp,
  Users,
  AlertCircle,
  Download
} from 'lucide-react';

const MyDashboardEmployee = () => {
  const [activeRequest, setActiveRequest] = useState(null);

  // نمونه داده‌ها
  const employeeData = {
    name: "علی احمدی",
    position: "توسعه‌دهنده نرم‌افزار",
    department: "فناوری اطلاعات",
    hireDate: "1402/03/15",
    contractType: "تمام‌وقت",
    employeeId: "EMP001",
    todayStatus: "حاضر",
    checkInTime: "08:15",
    remainingLeave: 12,
    usedLeave: 8,
    lastSalary: "15,500,000",
    salaryStatus: "پرداخت شده",
    currentCourses: ["آموزش امنیت اطلاعات", "مدیریت پروژه"],
    lastEvaluation: { score: 85, date: "1402/12/01" },
    certificates: ["گواهی React Developer", "Scrum Master"]
  };

  const requests = [
    { id: 1, type: "مرخصی", date: "1403/03/20", status: "تایید شده", icon: Calendar },
    { id: 2, type: "ماموریت", date: "1403/03/18", status: "در انتظار", icon: MapPin },
    { id: 3, type: "وام", date: "1403/03/15", status: "رد شده", icon: DollarSign }
  ];

  const notifications = [
    { id: 1, message: "جلسه تیم فردا ساعت 10", type: "meeting", urgent: false },
    { id: 2, message: "پایان قرارداد در 30 روز", type: "contract", urgent: true },
    { id: 3, message: "فیش حقوقی آماده است", type: "salary", urgent: false }
  ];

  const StatusCard = ({ title, value, icon: Icon, color, subtitle }) => (
    <div className="bg-gray-800/95 backdrop-blur-xl border border-gray-700/50 rounded-xl p-6 hover:bg-gray-700/50 transition-all duration-200">
      <div className="flex items-center justify-between mb-3">
        <div className={`p-3 rounded-lg bg-gradient-to-br ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="text-right">
          <h3 className="text-2xl font-bold text-white">{value}</h3>
          {subtitle && <p className="text-sm text-gray-400 mt-1">{subtitle}</p>}
        </div>
      </div>
      <p className="text-gray-300 font-medium">{title}</p>
    </div>
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'تایید شده': return 'text-green-400 bg-green-500/20';
      case 'در انتظار': return 'text-yellow-400 bg-yellow-500/20';
      case 'رد شده': return 'text-red-400 bg-red-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      {/* Background Animation */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">پروفایل کارمند</h1>
          <p className="text-gray-400">مشاهده و مدیریت اطلاعات شخصی</p>
        </div>

        {/* بخش اطلاعات شخصی */}
        <div className="bg-gray-800/95 backdrop-blur-xl border border-gray-700/50 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-6 mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white mb-1">{employeeData.name}</h2>
              <p className="text-purple-400 font-medium mb-2">{employeeData.position}</p>
              <p className="text-gray-400">کد کارمندی: {employeeData.employeeId}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <StatusCard 
              title="دپارتمان" 
              value={employeeData.department}
              icon={Building}
              color="from-blue-500 to-cyan-500"
            />
            <StatusCard 
              title="تاریخ استخدام" 
              value={employeeData.hireDate}
              icon={Calendar}
              color="from-green-500 to-emerald-500"
            />
            <StatusCard 
              title="نوع قرارداد" 
              value={employeeData.contractType}
              icon={FileText}
              color="from-orange-500 to-red-500"
            />
            <StatusCard 
              title="وضعیت امروز" 
              value={employeeData.todayStatus}
              icon={CheckCircle}
              color="from-purple-500 to-pink-500"
              subtitle={`ورود: ${employeeData.checkInTime}`}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {/* مرخصی‌ها */}
          <div className="bg-gray-800/95 backdrop-blur-xl border border-gray-700/50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Calendar className="w-6 h-6 text-purple-400" />
                مرخصی‌ها
              </h3>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center p-4 bg-green-500/20 rounded-lg border border-green-500/30">
                <span className="text-green-400 font-medium">مرخصی مانده</span>
                <span className="text-2xl font-bold text-green-400">{employeeData.remainingLeave} روز</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-yellow-500/20 rounded-lg border border-yellow-500/30">
                <span className="text-yellow-400 font-medium">استفاده شده</span>
                <span className="text-2xl font-bold text-yellow-400">{employeeData.usedLeave} روز</span>
              </div>
            </div>
            
            <button className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium py-3 rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-200 flex items-center justify-center gap-2">
              <Plus className="w-5 h-5" />
              درخواست مرخصی جدید
            </button>
          </div>

          {/* حقوق و مزایا */}
          <div className="bg-gray-800/95 backdrop-blur-xl border border-gray-700/50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <DollarSign className="w-6 h-6 text-green-400" />
                حقوق و مزایا
              </h3>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="p-4 bg-gray-700/50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-400">آخرین حقوق</span>
                  <span className="text-green-400 font-bold">{employeeData.lastSalary} تومان</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 text-sm">{employeeData.salaryStatus}</span>
                </div>
              </div>
            </div>
            
            <button className="w-full bg-gray-700/50 hover:bg-gray-600/50 text-gray-300 hover:text-white font-medium py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-2">
              <Download className="w-5 h-5" />
              مشاهده فیش‌های قبلی
            </button>
          </div>

          {/* آموزش و ارزیابی */}
          <div className="bg-gray-800/95 backdrop-blur-xl border border-gray-700/50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-blue-400" />
                آموزش و ارزیابی
              </h3>
            </div>
            
            <div className="space-y-4 mb-6">
              <div>
                <h4 className="text-gray-300 font-medium mb-2">دوره‌های در حال اجرا</h4>
                {employeeData.currentCourses.map((course, index) => (
                  <div key={index} className="p-3 bg-blue-500/20 rounded-lg mb-2 border border-blue-500/30">
                    <span className="text-blue-400 text-sm">{course}</span>
                  </div>
                ))}
              </div>
              
              <div className="p-4 bg-gray-700/50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-400">آخرین ارزیابی</span>
                  <span className="text-purple-400 font-bold">{employeeData.lastEvaluation.score}/100</span>
                </div>
                <div className="w-full bg-gray-600 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full" 
                    style={{ width: `${employeeData.lastEvaluation.score}%` }}
                  ></div>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-gray-300 font-medium mb-2 flex items-center gap-2">
                <Award className="w-4 h-4" />
                گواهی‌های اخیر
              </h4>
              {employeeData.certificates.map((cert, index) => (
                <div key={index} className="p-2 bg-yellow-500/20 rounded text-yellow-400 text-sm mb-1 border border-yellow-500/30">
                  {cert}
                </div>
              ))}
            </div>
          </div>

          {/* درخواست‌ها */}
          <div className="bg-gray-800/95 backdrop-blur-xl border border-gray-700/50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <FileText className="w-6 h-6 text-orange-400" />
                درخواست‌ها
              </h3>
              <button className="p-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-200">
                <Plus className="w-4 h-4 text-white" />
              </button>
            </div>
            
            <div className="space-y-3">
              {requests.map((request) => {
                const Icon = request.icon;
                return (
                  <div key={request.id} className="p-4 bg-gray-700/50 rounded-lg hover:bg-gray-600/50 transition-all duration-200">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5 text-gray-400" />
                        <span className="text-white font-medium">{request.type}</span>
                      </div>
                      <span 
                        className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}
                      >
                        {request.status}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm">{request.date}</p>
                  </div>
                );
              })}
            </div>
            
            <button className="w-full mt-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium py-3 rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-200 flex items-center justify-center gap-2">
              <Plus className="w-5 h-5" />
              درخواست جدید
            </button>
          </div>

          {/* اعلان‌ها */}
          <div className="bg-gray-800/95 backdrop-blur-xl border border-gray-700/50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Bell className="w-6 h-6 text-red-400" />
                اعلان‌ها
              </h3>
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            </div>
            
            <div className="space-y-3">
              {notifications.map((notification) => (
                <div 
                  key={notification.id} 
                  className={`p-4 rounded-lg border transition-all duration-200 hover:bg-gray-600/30 ${
                    notification.urgent 
                      ? 'bg-red-500/20 border-red-500/30' 
                      : 'bg-gray-700/50 border-gray-600/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {notification.urgent ? (
                      <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    ) : (
                      <Bell className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${
                        notification.urgent ? 'text-red-300' : 'text-gray-300'
                      }`}>
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        نوع: {notification.type}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* وظایف و یادآوری‌ها */}
          <div className="bg-gray-800/95 backdrop-blur-xl border border-gray-700/50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-400" />
                وظایف امروز
              </h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gray-700/50 rounded-lg">
                <input type="checkbox" className="w-4 h-4 text-purple-500 bg-gray-600 border-gray-500 rounded focus:ring-purple-500" />
                <span className="text-gray-300">بررسی ایمیل‌های جدید</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-700/50 rounded-lg">
                <input type="checkbox" checked className="w-4 h-4 text-purple-500 bg-gray-600 border-gray-500 rounded focus:ring-purple-500" />
                <span className="text-gray-300 line-through">شرکت در جلسه تیم</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-700/50 rounded-lg">
                <input type="checkbox" className="w-4 h-4 text-purple-500 bg-gray-600 border-gray-500 rounded focus:ring-purple-500" />
                <span className="text-gray-300">تکمیل گزارش پروژه</span>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-purple-500/20 rounded-lg border border-purple-500/30">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-purple-400" />
                <span className="text-purple-400 font-medium">یادآوری مهم</span>
              </div>
              <p className="text-purple-300 text-sm">
                پایان قرارداد در <span className="font-bold">30 روز</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyDashboardEmployee;