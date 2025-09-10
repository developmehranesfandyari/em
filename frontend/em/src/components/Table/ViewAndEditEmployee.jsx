import React, { useState } from 'react';
import { 
  User, 
  MapPin, 
  Briefcase, 
  CreditCard, 
  FileText, 
  Phone, 
  Mail, 
  Calendar,
  Building,
  DollarSign,
  Shield,
  Edit3,
  Save,
  X,
  Eye,
  Download,
  Heart
} from 'lucide-react';

const ViewAndEditEmployee = (props) => {
  // Sample employee data
  const [employeeData, setEmployeeData] = useState({
    employee_id: "EMP-1234567890",
    first_name: "علی",
    middle_name: "محمد",
    last_name: "احمدی",
    gender: "male",
    date_of_birth: "1990-05-15",
    marital_status: "married",
    nationality: "ایرانی",
    phone_number: "09123456789",
    personal_email: "ali.ahmadi@email.com",
    address: "تهران، خیابان ولیعصر، پلاک 123",
    city: "تهران",
    state: "تهران",
    postal_code: "1234567890",
    country: "ایران",
    emergency_contact_name: "مریم احمدی",
    emergency_contact_phone: "09987654321",
    emergency_contact_relationship: "همسر",
    department_id: 1,
    position_id: 2,
    reporting_manager_id: 1,
    employment_type: "full_time",
    employment_status: "active",
    hire_date: "2020-03-01",
    probation_end_date: "2020-08-31",
    base_salary: 50000000,
    currency: "IRR",
    bank_name: "بانک ملی ایران",
    bank_account_number: "1234567890123456",
    bank_routing_number: "627760",
    national_id: "1234567890",
    passport_number: "A12345678",
    user_id: 1
  });

  const [activeTab, setActiveTab] = useState('personal');
  const [editMode, setEditMode] = useState({});
  const [editData, setEditData] = useState({});

  // Static data for dropdowns
  const departments = {
    1: 'فناوری اطلاعات',
    2: 'منابع انسانی',
    3: 'مالی و حسابداری'
  };

  const positions = {
    1: 'مدیر',
    2: 'کارشناس ارشد',
    3: 'کارشناس'
  };

  const employmentTypes = {
    'full_time': 'تمام وقت',
    'part_time': 'پاره وقت',
    'contract': 'پیمانکار'
  };

  const maritalStatuses = {
    'single': 'مجرد',
    'married': 'متأهل',
    'divorced': 'مطلقه'
  };

  const genders = {
    'male': 'مرد',
    'female': 'زن'
  };

  const tabs = [
    { id: 'personal', label: 'اطلاعات شخصی', icon: User },
    { id: 'contact', label: 'اطلاعات تماس', icon: Phone },
    { id: 'employment', label: 'اطلاعات شغلی', icon: Briefcase },
    { id: 'financial', label: 'اطلاعات مالی', icon: CreditCard },
    { id: 'documents', label: 'مدارک', icon: FileText }
  ];

  const handleEdit = (section) => {
    setEditMode({ ...editMode, [section]: true });
    setEditData({ ...editData, [section]: { ...employeeData } });
  };

  const handleSave = (section) => {
    setEmployeeData({ ...employeeData, ...editData[section] });
    setEditMode({ ...editMode, [section]: false });
    setEditData({ ...editData, [section]: {} });
  };

  const handleCancel = (section) => {
    setEditMode({ ...editMode, [section]: false });
    setEditData({ ...editData, [section]: {} });
  };

  const handleInputChange = (section, field, value) => {
    setEditData({
      ...editData,
      [section]: {
        ...editData[section],
        [field]: value
      }
    });
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('fa-IR');
  };

  const formatSalary = (amount, currency) => {
    if (!amount) return '-';
    return `${amount.toLocaleString('fa-IR')} ${currency}`;
  };

  const EditableField = ({ 
    section, 
    field, 
    label, 
    value, 
    type = 'text', 
    options = null,
    isEditing 
  }) => {
    const displayValue = options ? options[value] || value : value;
    const editValue = editData[section]?.[field] !== undefined ? editData[section][field] : value;

    if (isEditing) {
      if (options) {
        return (
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">{label}</label>
            <select
              value={editValue}
              onChange={(e) => handleInputChange(section, field, e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              {Object.entries(options).map(([key, val]) => (
                <option key={key} value={key}>{val}</option>
              ))}
            </select>
          </div>
        );
      }
      
      return (
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-300">{label}</label>
          <input
            type={type}
            value={editValue}
            onChange={(e) => handleInputChange(section, field, e.target.value)}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
      );
    }

    return (
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-400">{label}</label>
        <p className="text-white">{displayValue || '-'}</p>
      </div>
    );
  };

  const renderPersonalInfo = () => {
    const isEditing = editMode.personal;
    
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <User className="w-5 h-5 text-purple-400" />
            اطلاعات شخصی
          </h3>
          <div className="flex gap-2">
            {isEditing ? (
              <>
                <button
                  onClick={() => handleSave('personal')}
                  className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg flex items-center gap-2 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  ذخیره
                </button>
                <button
                  onClick={() => handleCancel('personal')}
                  className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg flex items-center gap-2 transition-colors"
                >
                  <X className="w-4 h-4" />
                  لغو
                </button>
              </>
            ) : (
              <button
                onClick={() => handleEdit('personal')}
                className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg flex items-center gap-2 transition-colors"
              >
                <Edit3 className="w-4 h-4" />
                ویرایش
              </button>
            )}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <EditableField
            section="personal"
            field="first_name"
            label="نام"
            value={employeeData.first_name}
            isEditing={isEditing}
          />
          <EditableField
            section="personal"
            field="middle_name"
            label="نام میانی"
            value={employeeData.middle_name}
            isEditing={isEditing}
          />
          <EditableField
            section="personal"
            field="last_name"
            label="نام خانوادگی"
            value={employeeData.last_name}
            isEditing={isEditing}
          />
          <EditableField
            section="personal"
            field="national_id"
            label="کد ملی"
            value={employeeData.national_id}
            isEditing={isEditing}
          />
          <EditableField
            section="personal"
            field="passport_number"
            label="شماره پاسپورت"
            value={employeeData.passport_number}
            isEditing={isEditing}
          />
          <EditableField
            section="personal"
            field="date_of_birth"
            label="تاریخ تولد"
            value={isEditing ? employeeData.date_of_birth : formatDate(employeeData.date_of_birth)}
            type="date"
            isEditing={isEditing}
          />
          <EditableField
            section="personal"
            field="gender"
            label="جنسیت"
            value={employeeData.gender}
            options={genders}
            isEditing={isEditing}
          />
          <EditableField
            section="personal"
            field="marital_status"
            label="وضعیت تأهل"
            value={employeeData.marital_status}
            options={maritalStatuses}
            isEditing={isEditing}
          />
          <EditableField
            section="personal"
            field="nationality"
            label="ملیت"
            value={employeeData.nationality}
            isEditing={isEditing}
          />
        </div>
      </div>
    );
  };

  const renderContactInfo = () => {
    const isEditing = editMode.contact;
    
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Phone className="w-5 h-5 text-purple-400" />
            اطلاعات تماس
          </h3>
          <div className="flex gap-2">
            {isEditing ? (
              <>
                <button
                  onClick={() => handleSave('contact')}
                  className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg flex items-center gap-2 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  ذخیره
                </button>
                <button
                  onClick={() => handleCancel('contact')}
                  className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg flex items-center gap-2 transition-colors"
                >
                  <X className="w-4 h-4" />
                  لغو
                </button>
              </>
            ) : (
              <button
                onClick={() => handleEdit('contact')}
                className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg flex items-center gap-2 transition-colors"
              >
                <Edit3 className="w-4 h-4" />
                ویرایش
              </button>
            )}
          </div>
        </div>
        
        <div className="space-y-8">
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Mail className="w-4 h-4 text-blue-400" />
              اطلاعات تماس شخصی
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <EditableField
                section="contact"
                field="phone_number"
                label="شماره تماس"
                value={employeeData.phone_number}
                type="tel"
                isEditing={isEditing}
              />
              <EditableField
                section="contact"
                field="personal_email"
                label="ایمیل شخصی"
                value={employeeData.personal_email}
                type="email"
                isEditing={isEditing}
              />
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-green-400" />
              آدرس
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <EditableField
                  section="contact"
                  field="address"
                  label="آدرس کامل"
                  value={employeeData.address}
                  isEditing={isEditing}
                />
              </div>
              <EditableField
                section="contact"
                field="city"
                label="شهر"
                value={employeeData.city}
                isEditing={isEditing}
              />
              <EditableField
                section="contact"
                field="state"
                label="استان"
                value={employeeData.state}
                isEditing={isEditing}
              />
              <EditableField
                section="contact"
                field="postal_code"
                label="کد پستی"
                value={employeeData.postal_code}
                isEditing={isEditing}
              />
              <EditableField
                section="contact"
                field="country"
                label="کشور"
                value={employeeData.country}
                isEditing={isEditing}
              />
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Shield className="w-4 h-4 text-red-400" />
              اطلاعات تماس اضطراری
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <EditableField
                section="contact"
                field="emergency_contact_name"
                label="نام شخص تماس اضطراری"
                value={employeeData.emergency_contact_name}
                isEditing={isEditing}
              />
              <EditableField
                section="contact"
                field="emergency_contact_phone"
                label="شماره تماس اضطراری"
                value={employeeData.emergency_contact_phone}
                type="tel"
                isEditing={isEditing}
              />
              <EditableField
                section="contact"
                field="emergency_contact_relationship"
                label="نسبت با کارمند"
                value={employeeData.emergency_contact_relationship}
                isEditing={isEditing}
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderEmploymentInfo = () => {
    const isEditing = editMode.employment;
    
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-purple-400" />
            اطلاعات شغلی
          </h3>
          <div className="flex gap-2">
            {isEditing ? (
              <>
                <button
                  onClick={() => handleSave('employment')}
                  className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg flex items-center gap-2 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  ذخیره
                </button>
                <button
                  onClick={() => handleCancel('employment')}
                  className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg flex items-center gap-2 transition-colors"
                >
                  <X className="w-4 h-4" />
                  لغو
                </button>
              </>
            ) : (
              <button
                onClick={() => handleEdit('employment')}
                className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg flex items-center gap-2 transition-colors"
              >
                <Edit3 className="w-4 h-4" />
                ویرایش
              </button>
            )}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">شناسه کارمند</label>
            <p className="text-white font-mono">{employeeData.employee_id}</p>
          </div>
          <EditableField
            section="employment"
            field="department_id"
            label="دپارتمان"
            value={employeeData.department_id}
            options={departments}
            isEditing={isEditing}
          />
          <EditableField
            section="employment"
            field="position_id"
            label="سمت"
            value={employeeData.position_id}
            options={positions}
            isEditing={isEditing}
          />
          <EditableField
            section="employment"
            field="employment_type"
            label="نوع استخدام"
            value={employeeData.employment_type}
            options={employmentTypes}
            isEditing={isEditing}
          />
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">وضعیت استخدام</label>
            <p className="text-white">
              <span className={`px-2 py-1 rounded-full text-xs ${
                employeeData.employment_status === 'active' 
                  ? 'bg-green-500/20 text-green-400' 
                  : 'bg-red-500/20 text-red-400'
              }`}>
                {employeeData.employment_status === 'active' ? 'فعال' : 'غیرفعال'}
              </span>
            </p>
          </div>
          <EditableField
            section="employment"
            field="hire_date"
            label="تاریخ شروع همکاری"
            value={isEditing ? employeeData.hire_date : formatDate(employeeData.hire_date)}
            type="date"
            isEditing={isEditing}
          />
          <EditableField
            section="employment"
            field="probation_end_date"
            label="پایان دوره آزمایشی"
            value={isEditing ? employeeData.probation_end_date : formatDate(employeeData.probation_end_date)}
            type="date"
            isEditing={isEditing}
          />
        </div>
      </div>
    );
  };

  const renderFinancialInfo = () => {
    const isEditing = editMode.financial;
    
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-purple-400" />
            اطلاعات مالی
          </h3>
          <div className="flex gap-2">
            {isEditing ? (
              <>
                <button
                  onClick={() => handleSave('financial')}
                  className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg flex items-center gap-2 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  ذخیره
                </button>
                <button
                  onClick={() => handleCancel('financial')}
                  className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg flex items-center gap-2 transition-colors"
                >
                  <X className="w-4 h-4" />
                  لغو
                </button>
              </>
            ) : (
              <button
                onClick={() => handleEdit('financial')}
                className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg flex items-center gap-2 transition-colors"
              >
                <Edit3 className="w-4 h-4" />
                ویرایش
              </button>
            )}
          </div>
        </div>
        
        <div className="space-y-8">
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-green-400" />
              اطلاعات حقوق
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <EditableField
                section="financial"
                field="base_salary"
                label="حقوق پایه"
                value={isEditing ? employeeData.base_salary : formatSalary(employeeData.base_salary, employeeData.currency)}
                type="number"
                isEditing={isEditing}
              />
              <EditableField
                section="financial"
                field="currency"
                label="واحد پول"
                value={employeeData.currency}
                isEditing={isEditing}
              />
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Building className="w-4 h-4 text-blue-400" />
              اطلاعات بانکی
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <EditableField
                section="financial"
                field="bank_name"
                label="نام بانک"
                value={employeeData.bank_name}
                isEditing={isEditing}
              />
              <EditableField
                section="financial"
                field="bank_account_number"
                label="شماره حساب"
                value={employeeData.bank_account_number}
                isEditing={isEditing}
              />
              <EditableField
                section="financial"
                field="bank_routing_number"
                label="شماره روتینگ"
                value={employeeData.bank_routing_number}
                isEditing={isEditing}
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderDocuments = () => {
    const documents = [
      { name: 'کارت ملی', file: 'national_card.pdf', type: 'PDF', size: '2.1 MB' },
      { name: 'مدرک تحصیلی', file: 'education_cert.pdf', type: 'PDF', size: '1.8 MB' },
      { name: 'رزومه', file: 'resume.pdf', type: 'PDF', size: '856 KB' },
    ];

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-purple-400" />
            مدارک و فایل‌ها
          </h3>
          <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg flex items-center gap-2 transition-colors">
            <FileText className="w-4 h-4" />
            افزودن مدرک
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {documents.map((doc, index) => (
            <div key={index} className="bg-gray-700/50 rounded-lg p-4 border border-gray-600">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-purple-400" />
                  <span className="font-medium text-white">{doc.name}</span>
                </div>
                <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded">
                  {doc.type}
                </span>
              </div>
              <p className="text-sm text-gray-400 mb-3">{doc.file}</p>
              <p className="text-xs text-gray-500 mb-4">{doc.size}</p>
              <div className="flex gap-2">
                <button className="flex-1 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded text-sm flex items-center justify-center gap-1 transition-colors">
                  <Eye className="w-3 h-3" />
                  مشاهده
                </button>
                <button className="flex-1 px-3 py-2 bg-green-500 hover:bg-green-600 text-white rounded text-sm flex items-center justify-center gap-1 transition-colors">
                  <Download className="w-3 h-3" />
                  دانلود
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'personal':
        return renderPersonalInfo();
      case 'contact':
        return renderContactInfo();
      case 'employment':
        return renderEmploymentInfo();
      case 'financial':
        return renderFinancialInfo();
      case 'documents':
        return renderDocuments();
      default:
        return renderPersonalInfo();
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            {employeeData.first_name} {employeeData.middle_name} {employeeData.last_name}
          </h1>
          <p className="text-gray-400 mb-2">{departments[employeeData.department_id]} • {positions[employeeData.position_id]}</p>
          <p className="text-sm text-gray-500">شناسه کارمند: {employeeData.employee_id}</p>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          {/* Desktop Tabs */}
          <div className="hidden md:flex bg-gray-800/50 rounded-lg p-1 backdrop-blur-sm border border-gray-700/50">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                      : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile Tabs */}
          <div className="md:hidden">
            <select
              value={activeTab}
              onChange={(e) => setActiveTab(e.target.value)}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              {tabs.map((tab) => (
                <option key={tab.id} value={tab.id}>
                  {tab.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Content */}
        <div className="bg-gray-800/95 backdrop-blur-xl rounded-2xl p-6 lg:p-8 border border-gray-700/50">
          {renderTabContent()}
        </div>

        {/* Background Animation */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
      </div>
    </div>
  );
};

export default ViewAndEditEmployee;