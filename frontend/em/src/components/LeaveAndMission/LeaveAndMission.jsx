import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  Plane,
  Car,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  Edit3,
  X,
  MapPin,
  Users,
  TrendingUp,
  Award,
  Coffee,
  Briefcase,
  Home,
  ChevronRight,
  Eye
} from 'lucide-react';
import Modal from '../Modal/Modal';
import LeaveRequestForm from './LeaveForm';
import Mission from './Mission';

const LeaveAndMission = () => {
  const [activeModal, setActiveModal] = useState(null);

  // Sample data
  const pendingRequests = [
    {
      id: 1,
      type: 'مرخصی',
      requestDate: '2025-06-10',
      startDate: '2025-06-15',
      endDate: '2025-06-17',
      days: 3,
      reason: 'مرخصی استحقاقی',
      status: 'pending',
      icon: Calendar
    },
    {
      id: 2,
      type: 'ماموریت',
      requestDate: '2025-06-08',
      startDate: '2025-06-20',
      endDate: '2025-06-21',
      days: 2,
      destination: 'اصفهان',
      reason: 'جلسه با مشتری',
      status: 'approved',
      icon: Car
    },
    {
      id: 3,
      type: 'وام',
      requestDate: '2025-06-05',
      amount: '10,000,000',
      reason: 'خرید خانه',
      status: 'rejected',
      icon: Award
    }
  ];

  const leaveStatus = {
    remaining: 12,
    used: 8,
    total: 20
  };

  const weeklyMissions = [
    {
      id: 1,
      date: '2025-06-09',
      destination: 'تهران',
      purpose: 'جلسه هیئت مدیره',
      status: 'approved',
      duration: '1 روز'
    },
    {
      id: 2,
      date: '2025-06-11',
      destination: 'شیراز',
      purpose: 'بازدید از پروژه',
      status: 'pending',
      duration: '2 روز'
    }
  ];

  const todayStatus = {
    type: 'حضور',
    checkIn: '08:30',
    checkOut: null,
    status: 'present'
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'approved':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'rejected':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending':
        return 'در انتظار تأیید';
      case 'approved':
        return 'تایید شده';
      case 'rejected':
        return 'رد شده';
      default:
        return 'نامشخص';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <AlertCircle className="w-4 h-4" />;
      case 'approved':
        return <CheckCircle className="w-4 h-4" />;
      case 'rejected':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const ProgressBar = ({ current, total, label }) => {
    const percentage = (current / total) * 100;

    return (
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-300">{label}</span>
          <span className="text-gray-400">{current}/{total}</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>
    );
  };

  const QuickActionButton = ({ icon: Icon, label, color, onClick }) => (
    <button
      onClick={onClick}
      className={`w-full p-4 rounded-xl border-2 border-dashed ${color} transition-all duration-200 hover:scale-105 hover:shadow-lg group`}
    >
      <div className="flex flex-col items-center gap-2">
        <Icon className="w-6 h-6 group-hover:scale-110 transition-transform" />
        <span className="text-sm font-medium">{label}</span>
      </div>
    </button>
  );
  const insideModal = (a) => {
    if (a === "leave") {
      return <>
        <LeaveRequestForm />
      </>
    } else if (a === "mission") {
      return <>
        <Mission/>
      </>
    }
  }
  return (
    <div className="min-h-screen bg-gray-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">داشبورد مرخصی و ماموریت</h1>
          <p className="text-gray-400">مدیریت درخواست‌ها و وضعیت حضور و غیاب</p>
        </div>

        {/* Today Status Card */}
        <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/30 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <Home className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">وضعیت امروز</h3>
                <p className="text-gray-300">
                  {todayStatus.type} • ورود: {todayStatus.checkIn}
                  {todayStatus.checkOut && ` • خروج: ${todayStatus.checkOut}`}
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg border border-green-500/30">
                <Clock className="w-4 h-4 inline mr-2" />
                در حال کار
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Pending Requests */}
            <div className="bg-gray-800/95 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-yellow-400" />
                  درخواست‌های در انتظار تأیید
                </h2>
                <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-sm">
                  {pendingRequests.filter(req => req.status === 'pending').length} درخواست
                </span>
              </div>

              <div className="space-y-4">
                {pendingRequests.map((request) => {
                  const Icon = request.icon;
                  return (
                    <div key={request.id} className="bg-gray-700/50 rounded-xl p-4 border border-gray-600/50">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                            <Icon className="w-6 h-6 text-purple-400" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-white">{request.type}</h3>
                            <p className="text-sm text-gray-400">
                              درخواست: {new Date(request.requestDate).toLocaleDateString('fa-IR')}
                            </p>
                            {request.startDate && (
                              <p className="text-sm text-gray-400">
                                از {new Date(request.startDate).toLocaleDateString('fa-IR')}
                                {request.endDate && ` تا ${new Date(request.endDate).toLocaleDateString('fa-IR')}`}
                                {request.days && ` (${request.days} روز)`}
                              </p>
                            )}
                            {request.destination && (
                              <p className="text-sm text-gray-400">
                                <MapPin className="w-3 h-3 inline mr-1" />
                                {request.destination}
                              </p>
                            )}
                            {request.amount && (
                              <p className="text-sm text-gray-400">
                                مبلغ: {request.amount} ریال
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className={`px-3 py-1 rounded-lg border text-sm flex items-center gap-1 ${getStatusColor(request.status)}`}>
                            {getStatusIcon(request.status)}
                            {getStatusText(request.status)}
                          </div>
                          {request.status === 'pending' && (
                            <div className="flex gap-1">
                              <button className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors">
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors">
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                          {request.status === 'approved' && (
                            <button className="p-2 bg-gray-600 hover:bg-gray-500 text-white rounded-lg transition-colors">
                              <Eye className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Weekly Missions */}
            <div className="bg-gray-800/95 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Car className="w-5 h-5 text-blue-400" />
                  ماموریت‌های هفته جاری
                </h2>
                <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm">
                  {weeklyMissions.length} ماموریت
                </span>
              </div>

              <div className="space-y-4">
                {weeklyMissions.map((mission) => (
                  <div key={mission.id} className="bg-gray-700/50 rounded-xl p-4 border border-gray-600/50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                          <MapPin className="w-5 h-5 text-blue-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-white">{mission.destination}</h3>
                          <p className="text-sm text-gray-400">{mission.purpose}</p>
                          <p className="text-xs text-gray-500">
                            {new Date(mission.date).toLocaleDateString('fa-IR')} • {mission.duration}
                          </p>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-lg border text-sm flex items-center gap-1 ${getStatusColor(mission.status)}`}>
                        {getStatusIcon(mission.status)}
                        {getStatusText(mission.status)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-800/95 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-yellow-400" />
                آمار این ماه
              </h2>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Coffee className="w-4 h-4 text-green-400" />
                    <span className="text-gray-300">روزهای حضور</span>
                  </div>
                  <span className="text-green-400 font-bold">18 روز</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Plane className="w-4 h-4 text-blue-400" />
                    <span className="text-gray-300">روزهای مرخصی</span>
                  </div>
                  <span className="text-blue-400 font-bold">2 روز</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Car className="w-4 h-4 text-purple-400" />
                    <span className="text-gray-300">روزهای ماموریت</span>
                  </div>
                  <span className="text-purple-400 font-bold">3 روز</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Leave Status */}
            <div className="bg-gray-800/95 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-green-400" />
                وضعیت مرخصی‌ها
              </h2>

              <div className="space-y-6">
                <div className="text-center">
                  <div className="relative w-32 h-32 mx-auto mb-4">
                    <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                      <path
                        className="text-gray-700"
                        stroke="currentColor"
                        strokeWidth="3"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className="text-purple-500"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeDasharray={`${(leaveStatus.remaining / leaveStatus.total) * 100}, 100`}
                        strokeLinecap="round"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-2xl font-bold text-white">{leaveStatus.remaining}</span>
                      <span className="text-sm text-gray-400">روز مانده</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-gray-700/30 rounded-lg">
                    <span className="text-gray-300">مرخصی مانده</span>
                    <span className="text-green-400 font-bold">{leaveStatus.remaining} روز</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-700/30 rounded-lg">
                    <span className="text-gray-300">استفاده شده</span>
                    <span className="text-purple-400 font-bold">{leaveStatus.used} روز</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-700/30 rounded-lg">
                    <span className="text-gray-300">مجموع سالیانه</span>
                    <span className="text-blue-400 font-bold">{leaveStatus.total} روز</span>
                  </div>
                </div>

                <ProgressBar
                  current={leaveStatus.used}
                  total={leaveStatus.total}
                  label="میزان استفاده از مرخصی"
                />
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gray-800/95 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Plus className="w-5 h-5 text-purple-400" />
                عملیات سریع
              </h2>

              <div className="grid grid-cols-1 gap-4">
                <QuickActionButton
                  icon={Calendar}
                  label="درخواست مرخصی جدید"
                  color="border-green-500/50 bg-green-500/10 text-green-400 hover:bg-green-500/20"
                  onClick={() => setActiveModal('leave')}
                />
                <QuickActionButton
                  icon={Car}
                  label="ثبت ماموریت جدید"
                  color="border-blue-500/50 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20"
                  onClick={() => setActiveModal('mission')}
                />
                <QuickActionButton
                  icon={TrendingUp}
                  label="گزارش حضور و غیاب"
                  color="border-yellow-500/50 bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20"
                  onClick={() => setActiveModal('report')}
                />
              </div>
            </div>

            {/* Statistics */}

          </div>
        </div>

        {/* Background Animation */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-green-500/5 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: '4s' }}></div>
        </div>
      </div>
      <Modal isOpen={activeModal === "" ? false : true} onClose={() => { setActiveModal("") }}>
        {insideModal(activeModal)}
      </Modal>
    </div>
  );
};

export default LeaveAndMission;