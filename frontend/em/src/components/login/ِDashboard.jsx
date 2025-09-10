import  { useContext, useState } from 'react';
import {
    LayoutDashboard,
    Users,
    UploadCloud,
    CalendarCheck,
    Wallet,
    TrendingUp,
    GraduationCap,
    FileInput,
    MessageCircle,
    CalendarDays,
    FileText,
    PackageCheck,
    BarChart3,
    Settings2,
    AlertOctagon,
    Handshake,
    Menu,
    LogOut,
    ChevronRight,
    ChevronLeft,
    X,
    Route
} from 'lucide-react';

import UserContext from '../Context/UserContext';
import DataTable from '../Table/DataTable';
import AddUser from '../AddUser/AddUser';
import AddResume from '../AddResume/AddResume';
import MyDashboardEmployee from '../MyDashboard/MyDashboardEmployee';
import UploadFile from '../UploadFile/UploadFile';
import LeaveAndMission from '../LeaveAndMission/LeaveAndMission';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { logOut } = useContext(UserContext);
    const menuItems = [
        { id: 'dashboard', label: 'داشبورد', icon: LayoutDashboard },
        { id: 'employees', label: 'کارمندان', icon: Users },
        { id: 'add-resume', label: 'استخدام', icon: Handshake },
        { id: 'upload-docs', label: 'مدارک پرسنلی', icon: UploadCloud },
        { id: 'leaveandmission', label: 'مرخصی و ماموریت', icon: Route },
        { id: 'attendance', label: 'ورود و خروج', icon: CalendarCheck },
        { id: 'payroll', label: 'حقوق و دستمزد', icon: Wallet },
        { id: 'evaluation', label: 'ارزیابی عملکرد', icon: TrendingUp },
        { id: 'training', label: 'دوره‌های آموزشی', icon: GraduationCap },
        { id: 'services', label: 'درخواست‌ها و خدمات', icon: FileInput },
        { id: 'communications', label: 'پیام‌ها و اعلان‌ها', icon: MessageCircle },
        { id: 'calendar', label: 'تقویم و جلسات', icon: CalendarDays },
        { id: 'contracts', label: 'قراردادها', icon: FileText },
        { id: 'assets', label: 'دارایی‌های سازمانی', icon: PackageCheck },
        { id: 'reports', label: 'گزارشات', icon: BarChart3 },
        { id: 'settings', label: 'تنظیمات و دسترسی', icon: Settings2 },
        { id: 'penalty', label: 'جریمه‌ها', icon: AlertOctagon }
    ]


    const renderContent = () => {
        const activeItem = menuItems.find(item => item.id === activeTab);


        const pageChanger = (page) => {
            if (page === "employees") {
                return <DataTable />
            } else if (page === "add-employee") {
                return <AddUser />
            } else if (page === "add-resume") {
                return <AddResume />
            } else if (page === "dashboard") {
                return <MyDashboardEmployee/>
            }else if (page === "upload-docs") {
                return <UploadFile/>
            }else if (page === "leaveandmission") {
                return <LeaveAndMission/>
            }
        }
        return (
            <div className="p-8">
                {pageChanger(activeItem.id)}
            </div>
        );
    };

    return (
        <>
            <header className="headerBg backdrop-blur-xl border-b border-gray-700/50 p-4 lg:p-6">
                <div className="flex items-center justify-end  gap-1">
                    <button
                        onClick={() => setMobileMenuOpen(true)}
                        className="p-2 rounded-lg bg-gray-700/50 hover:bg-gray-600/50 text-gray-300 hover:text-white transition-colors duration-200 lg:hidden"
                    >
                        <Menu className="w-5 h-5" />
                    </button>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setMobileMenuOpen(true)}
                            className="p-2 rounded-lg bg-gray-700/50 hover:bg-gray-600/50 text-gray-300 hover:text-white transition-colors duration-200"
                        >
                            <LogOut onClick={() => { logOut() }} className="w-5 h-5" />
                        </button>
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                            <span className="text-white font-semibold text-sm">کاربر</span>
                        </div>

                    </div>
                </div>
            </header>
            <div className="min-h-screen bg-gray-900 flex relative">
                {/* Top Bar */}

                {/* Mobile Menu Overlay */}
                {mobileMenuOpen && (
                    <div
                        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                        onClick={() => setMobileMenuOpen(false)}
                    />
                )}

                {/* Sidebar */}

                <div className={`
        fixed lg:relative z-50 h-auto
        bg-gray-800/95 backdrop-blur-xl border-r border-gray-700/50
        transition-all duration-300 ease-in-out
        ${sidebarOpen ? 'w-64' : 'w-20'}
        ${mobileMenuOpen ? 'translate-x-0' : 't200'}
      `}>
                    {/* Sidebar Header */}
                    <div className="p-4 border-b border-gray-700/50">
                        <div className={sidebarOpen ? "flex items-center justify-between" : "flex items-center justify-center"}>
                            {sidebarOpen && (
                                <h2 className="text-xl font-bold text-white">داشبورد</h2>
                            )}
                            <button
                                onClick={() => setSidebarOpen(!sidebarOpen)}
                                className="p-2 rounded-lg bg-gray-700/50 hover:bg-gray-600/50 text-gray-300 hover:text-white transition-colors duration-200 hidden lg:flex"
                            >
                                {sidebarOpen ? (
                                    <ChevronRight className="w-4 h-4" />
                                ) : (
                                    <ChevronLeft className="w-4 h-4" />
                                )}
                            </button>
                            <button
                                onClick={() => setMobileMenuOpen(false)}
                                className="p-2 rounded-lg bg-gray-700/50 hover:bg-gray-600/50 text-gray-300 hover:text-white transition-colors duration-200 lg:hidden"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Menu Items */}
                    <nav className="p-4 space-y-2 ">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = activeTab === item.id;

                            return (
                                <button
                                    key={item.id}
                                    onClick={() => {
                                        setActiveTab(item.id);
                                        setMobileMenuOpen(false);
                                    }}
                                    className={`
                  w-full flex items-center gap-3 p-3 rounded-xl text-right
                  transition-all duration-200 group 
                  ${isActive
                                            ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/25'
                                            : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                                        }
                  ${!sidebarOpen
                                            ? 'justify-center'
                                            : ''
                                        }
                `}
                                >
                                    <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : 'group-hover:text-white'}`} />
                                    {sidebarOpen && (
                                        <span className="font-medium ">{item.label}</span>
                                    )}
                                    {!sidebarOpen && (
                                        <div className="absolute right-16 bg-gray-800 text-white px-2 py-1 rounded-md text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none border border-gray-700">
                                            {item.label}
                                        </div>
                                    )}
                                </button>
                            );
                        })}
                    </nav>
                </div>

                {/* Main Content */}
                <div className="flex-1 flex flex-col min-w-0">


                    {/* Page Content */}
                    <main className="flex-1 overflow-auto">
                        {renderContent()}
                    </main>
                </div>

                {/* Background Animation */}
                <div className="fixed inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
                </div>
            </div>
            
        </>
    );
};

export default Dashboard;