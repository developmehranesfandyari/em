import React, { useState , useContext } from 'react';
import { User, Phone, FileText, Upload, X, Plus, Trash2, Eye, MapPin, CreditCard } from 'lucide-react';
import axios from 'axios';
import Cookies from "js-cookie"
import UserContext from '../Context/UserContext';
const InputField = ({ name, label, type = "text", required = false, options = null, formData, handleInputChange, validationErrors }) => (
  <div className="space-y-2">
    <label className="block text-sm font-medium text-gray-300">
      {label} {required && <span className="text-red-400">*</span>}
    </label>
    {options ? (
      <select
        name={name}
        value={formData[name]}
        onChange={handleInputChange}
        className={`w-full px-4 py-3 bg-gray-700/50 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent ${
          validationErrors[name] ? 'border-red-500' : 'border-gray-600'
        }`}
        required={required}
      >
        <option value="">انتخاب کنید</option>
        {options.map(option => (
          <option key={option.value || option.id || option} value={option.value || option.id || option}>
            {option.label || option.name || option}
          </option>
        ))}
      </select>
    ) : (
      <input
        type={type}
        name={name}
        value={formData[name]}
        onChange={handleInputChange}
        className={`w-full px-4 py-3 bg-gray-700/50 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent ${
          validationErrors[name] ? 'border-red-500' : 'border-gray-600'
        }`}
        required={required}
      />
    )}
    {validationErrors[name] && (
      <p className="text-red-400 text-sm">{validationErrors[name]}</p>
    )}
  </div>
);

const FileUploadComponent = ({ type, label, accept = "*/*", required = false, uploadedFiles, handleFileUpload, removeFile }) => {
  const file = type === 'otherDocs' ? null : uploadedFiles[type];
  
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-300">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      
      {!file ? (
        <div className="relative">
          <input
            type="file"
            accept={accept}
            onChange={(e) => {
              const selectedFile = e.target.files[0];
              if (selectedFile) handleFileUpload(type, selectedFile);
            }}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div className="border-2 border-dashed border-gray-600 rounded-lg p-4 text-center hover:border-purple-500 transition-colors">
            <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
            <p className="text-sm text-gray-400">کلیک کنید یا فایل را بکشید</p>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between bg-gray-700/50 rounded-lg p-3">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-purple-400" />
            <span className="text-sm text-gray-300">{file.name}</span>
          </div>
          <button
            type="button"
            onClick={() => removeFile(type)}
            className="p-1 text-red-400 hover:text-red-300"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

const AddUser = () => {
  const { url } = useContext(UserContext);
  const [formData, setFormData] = useState({
    // مشخصات فردی
    first_name: '',
    middle_name: '',
    last_name: '',
    national_id: '',
    passport_number: '',
    phone_number: '',
    personal_email: '',
    date_of_birth: '',
    marital_status: '',
    gender: '',
    nationality: '',
    
    // آدرس
    address: '',
    city: '',
    state: '',
    postal_code: '',
    country: '',
    
    // تماس اضطراری
    emergency_contact_name: '',
    emergency_contact_phone: '',
    emergency_contact_relationship: '',
    
    // اطلاعات شغلی
    department_id: '',
    position_id: '',
    reporting_manager_id: '',
    employment_type: '',
    employment_status: 'active',
    hire_date: '',
    probation_end_date: '',
    
    // اطلاعات مالی
    base_salary: '',
    currency: 'USD',
    bank_name: '',
    bank_account_number: '',
    bank_routing_number: '',
    
    // تاریخچه شغلی
    workHistory: []
  });

  const [uploadedFiles, setUploadedFiles] = useState({
    nationalCard: null,
    birthCertificate: null,
    educationCertificate: null,
    guarantorDoc: null,
    otherDocs: []
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [validationErrors, setValidationErrors] = useState({});

  const departments = [
    { id: 1, name: 'فناوری اطلاعات' },
    { id: 2, name: 'منابع انسانی' },
    { id: 44, name: 'مالی و حسابداری' },
    { id: 45, name: 'بازاریابی' },
  ];

  const positions = [
    { id: 1, name: 'مدیر' },
    { id: 2, name: 'کارشناس ارشد' },
    { id: 3, name: 'کارشناس' },
    { id: 4, name: 'کارمند' },
    { id: 5, name: 'کارآموز' }
  ];

  const employmentTypes = [
    { value: 'full_time', label: 'تمام وقت' },
    { value: 'part_time', label: 'پاره وقت' },
    { value: 'contract', label: 'پیمانکار' },
    { value: 'internship', label: 'کارآموز' }
  ];

  const maritalStatuses = [
    { value: 'single', label: 'مجرد' },
    { value: 'married', label: 'متأهل' },
    { value: 'divorced', label: 'مطلقه' },
    { value: 'widowed', label: 'بیوه' }
  ];

  const genders = [
    { value: 'male', label: 'مرد' },
    { value: 'female', label: 'زن' }
  ];

  const currencies = [
    { value: 'USD', label: 'دلار آمریکا' },
    { value: 'EUR', label: 'یورو' },
    { value: 'IRR', label: 'ریال ایران' }
  ];

  // Required fields for each step
  const stepRequiredFields = {
    1: ['first_name', 'last_name', 'national_id', 'phone_number', 'date_of_birth', 'marital_status', 'gender', 'nationality'],
    2: ['address', 'city', 'country', 'emergency_contact_name', 'emergency_contact_phone', 'emergency_contact_relationship'],
    3: ['department_id', 'position_id', 'employment_type', 'hire_date', 'base_salary', 'currency'],
    4: [] // Documents step - validation handled separately
  };

  const validateStep = (step) => {
    const errors = {};
    const requiredFields = stepRequiredFields[step] || [];
    
    requiredFields.forEach(field => {
      if (!formData[field] || formData[field].toString().trim() === '') {
        errors[field] = 'این فیلد الزامی است';
      }
    });

    // Additional validations
    if (step === 1) {
      // Email validation
      if (formData.personal_email && !/\S+@\S+\.\S+/.test(formData.personal_email)) {
        errors.personal_email = 'فرمت ایمیل صحیح نیست';
      }
      
      // Phone validation
      if (formData.phone_number && !/^[0-9+\-\s()]+$/.test(formData.phone_number)) {
        errors.phone_number = 'فرمت شماره تلفن صحیح نیست';
      }
    }

    if (step === 3) {
      // Salary validation
      if (formData.base_salary && (isNaN(formData.base_salary) || formData.base_salary <= 0)) {
        errors.base_salary = 'حقوق باید عدد مثبت باشد';
      }
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear validation error when user starts typing
    if (validationErrors[name]) {
      setValidationErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleFileUpload = (type, file) => {
    if (type === 'otherDocs') {
      setUploadedFiles(prev => ({
        ...prev,
        otherDocs: [...prev.otherDocs, { name: file.name, file }]
      }));
    } else {
      setUploadedFiles(prev => ({
        ...prev,
        [type]: { name: file.name, file }
      }));
    }
  };

  const removeFile = (type, index = null) => {
    if (type === 'otherDocs' && index !== null) {
      setUploadedFiles(prev => ({
        ...prev,
        otherDocs: prev.otherDocs.filter((_, i) => i !== index)
      }));
    } else {
      setUploadedFiles(prev => ({
        ...prev,
        [type]: null
      }));
    }
  };

  const addWorkHistory = () => {
    setFormData(prev => ({
      ...prev,
      workHistory: [...prev.workHistory, { company: '', position: '', duration: '' }]
    }));
  };

  const removeWorkHistory = (index) => {
    setFormData(prev => ({
      ...prev,
      workHistory: prev.workHistory.filter((_, i) => i !== index)
    }));
  };

  const updateWorkHistory = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      workHistory: prev.workHistory.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };


  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(Math.min(4, currentStep + 1));
    }
  };

  const handlePrevious = () => {
    setCurrentStep(Math.max(1, currentStep - 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Final validation
    let isValid = true;
    for (let step = 1; step <= 4; step++) {
      if (!validateStep(step)) {
        isValid = false;
        break;
      }
    }

    if (!isValid) {
      alert('لطفاً تمام فیلدهای الزامی را پر کنید');
      return;
    }

    // Generate final JSON
    const finalData = {
      first_name: formData.first_name,
      last_name: formData.last_name,
      gender: formData.gender,
      date_of_birth: formData.date_of_birth,
      marital_status: formData.marital_status,
      nationality: formData.nationality,
      phone_number: formData.phone_number,
      personal_email: formData.personal_email,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      postal_code: formData.postal_code,
      country: formData.country,
      emergency_contact_name: formData.emergency_contact_name,
      emergency_contact_phone: formData.emergency_contact_phone,
      emergency_contact_relationship: formData.emergency_contact_relationship,
      department_id: parseInt(formData.department_id),
      position_id: parseInt(formData.position_id),
      reporting_manager_id: parseInt(formData.reporting_manager_id) || null,
      employment_type: formData.employment_type,
      employment_status: formData.employment_status,
      hire_date: formData.hire_date,
      probation_end_date: formData.probation_end_date,
      base_salary: parseFloat(formData.base_salary),
      currency: formData.currency,
      bank_name: formData.bank_name,
      bank_account_number: formData.bank_account_number,
      bank_routing_number: formData.bank_routing_number,
      national_id: formData.national_id,
      passport_number: formData.passport_number,
    };

    console.log('Final Employee Data:', JSON.stringify(finalData, null, 2));
    console.log('Uploaded Files:', uploadedFiles);
    axios.post(url+"/api/v1/employees/", finalData,
      {
        headers: {
          'Authorization': `Bearer ${Cookies.get("token")}`
        }
      }
    ).then(res=>{
      console.log(res);
      
    }).catch(e=>{
      console.log(e);
      
    })
    // alert('کارمند با موفقیت ثبت شد!');
  };

  const steps = [
    { id: 1, title: 'مشخصات فردی', icon: User },
    { id: 2, title: 'آدرس و تماس', icon: MapPin },
    { id: 3, title: 'اطلاعات شغلی', icon: CreditCard },
    { id: 4, title: 'مدارک و تاریخچه', icon: FileText }
  ];

  return (
    <div className="min-h-screen bg-gray-900 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">فرم وارد کردن کارمند</h1>
          <p className="text-gray-400">اطلاعات کارمند جدید را وارد کنید</p>
        </div>

        {/* Step Indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4 space-x-reverse">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;
              
              return (
                <React.Fragment key={step.id}>
                  <div className="flex items-center">
                    <div className={`
                      w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-200
                      ${isActive 
                        ? 'bg-gradient-to-r from-purple-500 to-blue-500 border-transparent text-white' 
                        : isCompleted 
                          ? 'bg-green-500 border-green-500 text-white'
                          : 'border-gray-600 text-gray-400'
                      }
                    `}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="mr-3 text-right">
                      <p className={`text-sm font-medium ${isActive ? 'text-white' : 'text-gray-400'}`}>
                        {step.title}
                      </p>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-0.5 ${isCompleted ? 'bg-green-500' : 'bg-gray-600'}`} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Form */}
        <div className="bg-gray-800/95 backdrop-blur-xl rounded-2xl p-6 lg:p-8 border border-gray-700/50">
          {/* Step 1: مشخصات فردی */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <User className="w-6 h-6 text-purple-400" />
                مشخصات فردی
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField 
                  name="first_name" 
                  label="نام" 
                  required 
                  formData={formData}
                  handleInputChange={handleInputChange}
                  validationErrors={validationErrors}
                />
                <InputField 
                  name="last_name" 
                  label="نام خانوادگی" 
                  required 
                  formData={formData}
                  handleInputChange={handleInputChange}
                  validationErrors={validationErrors}
                />
                <InputField 
                  name="national_id" 
                  label="کد ملی" 
                  required 
                  formData={formData}
                  handleInputChange={handleInputChange}
                  validationErrors={validationErrors}
                />
                <InputField 
                  name="passport_number" 
                  label="شماره پاسپورت" 
                  formData={formData}
                  handleInputChange={handleInputChange}
                  validationErrors={validationErrors}
                />
                <InputField 
                  name="phone_number" 
                  label="شماره تماس" 
                  type="tel" 
                  required 
                  formData={formData}
                  handleInputChange={handleInputChange}
                  validationErrors={validationErrors}
                />
                <InputField 
                  name="personal_email" 
                  label="ایمیل شخصی" 
                  type="email" 
                  formData={formData}
                  handleInputChange={handleInputChange}
                  validationErrors={validationErrors}
                  required 
                />
                <InputField 
                  name="date_of_birth" 
                  label="تاریخ تولد" 
                  type="date" 
                  required 
                  formData={formData}
                  handleInputChange={handleInputChange}
                  validationErrors={validationErrors}
                />
                <InputField 
                  name="marital_status" 
                  label="وضعیت تأهل" 
                  options={maritalStatuses} 
                  required 
                  formData={formData}
                  handleInputChange={handleInputChange}
                  validationErrors={validationErrors}
                />
                <InputField 
                  name="gender" 
                  label="جنسیت" 
                  options={genders} 
                  required 
                  formData={formData}
                  handleInputChange={handleInputChange}
                  validationErrors={validationErrors}
                />
                <InputField 
                  name="nationality" 
                  label="ملیت" 
                  required 
                  formData={formData}
                  handleInputChange={handleInputChange}
                  validationErrors={validationErrors}
                />
              </div>
            </div>
          )}

          {/* Step 2: آدرس و تماس */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-purple-400" />
                آدرس و اطلاعات تماس
              </h2>
              
              <div className="space-y-6">
                <InputField 
                  name="address" 
                  label="آدرس کامل" 
                  required 
                  formData={formData}
                  handleInputChange={handleInputChange}
                  validationErrors={validationErrors}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <InputField 
                    name="city" 
                    label="شهر" 
                    required 
                    formData={formData}
                    handleInputChange={handleInputChange}
                    validationErrors={validationErrors}
                  />
                  <InputField 
                    name="state" 
                    label="استان" 
                    formData={formData}
                    handleInputChange={handleInputChange}
                    validationErrors={validationErrors}
                  />
                  <InputField 
                    name="postal_code" 
                    label="کد پستی" 
                    formData={formData}
                    handleInputChange={handleInputChange}
                    validationErrors={validationErrors}
                  />
                  <InputField 
                    name="country" 
                    label="کشور" 
                    required 
                    formData={formData}
                    handleInputChange={handleInputChange}
                    validationErrors={validationErrors}
                  />
                </div>
                
                <div className="border-t border-gray-700 pt-6">
                  <h3 className="text-lg font-semibold text-white mb-4">اطلاعات تماس اضطراری</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputField 
                      name="emergency_contact_name" 
                      label="نام شخص تماس اضطراری" 
                      required 
                      formData={formData}
                      handleInputChange={handleInputChange}
                      validationErrors={validationErrors}
                    />
                    <InputField 
                      name="emergency_contact_phone" 
                      label="شماره تماس اضطراری" 
                      type="tel" 
                      required 
                      formData={formData}
                      handleInputChange={handleInputChange}
                      validationErrors={validationErrors}
                    />
                    <InputField 
                      name="emergency_contact_relationship" 
                      label="نسبت با کارمند" 
                      required 
                      formData={formData}
                      handleInputChange={handleInputChange}
                      validationErrors={validationErrors}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: اطلاعات شغلی و مالی */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <CreditCard className="w-6 h-6 text-purple-400" />
                اطلاعات شغلی و مالی
              </h2>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <InputField 
                    name="department_id" 
                    label="دپارتمان" 
                    options={departments} 
                    required 
                    formData={formData}
                    handleInputChange={handleInputChange}
                    validationErrors={validationErrors}
                  />
                  <InputField 
                    name="position_id" 
                    label="سمت" 
                    options={positions} 
                    required 
                    formData={formData}
                    handleInputChange={handleInputChange}
                    validationErrors={validationErrors}
                  />
                  <InputField 
                    name="reporting_manager_id" 
                    label="مدیر مستقیم" 
                    options={[]} 
                    formData={formData}
                    handleInputChange={handleInputChange}
                    validationErrors={validationErrors}
                  />
                  <InputField 
                    name="employment_type" 
                    label="نوع استخدام" 
                    options={employmentTypes} 
                    required 
                    formData={formData}
                    handleInputChange={handleInputChange}
                    validationErrors={validationErrors}
                  />
                  <InputField 
                    name="hire_date" 
                    label="تاریخ شروع همکاری" 
                    type="date" 
                    required 
                    formData={formData}
                    handleInputChange={handleInputChange}
                    validationErrors={validationErrors}
                  />
                  <InputField 
                    name="probation_end_date" 
                    label="پایان دوره آزمایشی" 
                    type="date" 
                    formData={formData}
                    handleInputChange={handleInputChange}
                    validationErrors={validationErrors}
                  />
                </div>
                
                <div className="border-t border-gray-700 pt-6">
                  <h3 className="text-lg font-semibold text-white mb-4">اطلاعات مالی</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputField 
                      name="base_salary" 
                      label="حقوق پایه" 
                      type="number" 
                      required 
                      formData={formData}
                      handleInputChange={handleInputChange}
                      validationErrors={validationErrors}
                    />
                    <InputField 
                      name="currency" 
                      label="واحد پول" 
                      options={currencies} 
                      required 
                      formData={formData}
                      handleInputChange={handleInputChange}
                      validationErrors={validationErrors}
                    />
                    <InputField 
                      name="bank_name" 
                      label="نام بانک" 
                      formData={formData}
                      handleInputChange={handleInputChange}
                      validationErrors={validationErrors}
                    />
                    <InputField 
                      name="bank_account_number" 
                      label="شماره حساب" 
                      formData={formData}
                      handleInputChange={handleInputChange}
                      validationErrors={validationErrors}
                    />
                    <InputField 
                      name="bank_routing_number" 
                      label="شماره روتینگ" 
                      formData={formData}
                      handleInputChange={handleInputChange}
                      validationErrors={validationErrors}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: مدارک و تاریخچه */}
          {currentStep === 4 && (
            <div className="space-y-8">
              <div>
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <FileText className="w-6 h-6 text-purple-400" />
                  مدارک و تاریخچه شغلی
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <FileUploadComponent 
                    type="nationalCard" 
                    label="کارت ملی / شناسنامه" 
                    accept="image/*,.pdf"
                    required 
                    uploadedFiles={uploadedFiles}
                    handleFileUpload={handleFileUpload}
                    removeFile={removeFile}
                  />
                  <FileUploadComponent 
                    type="educationCertificate" 
                    label="مدرک تحصیلی" 
                    accept="image/*,.pdf"
                    uploadedFiles={uploadedFiles}
                    handleFileUpload={handleFileUpload}
                    removeFile={removeFile}
                  />
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-300">سایر مدارک</label>
                    <div className="relative">
                      <input
                        type="file"
                        multiple
                        onChange={(e) => {
                          Array.from(e.target.files).forEach(file => {
                            handleFileUpload('otherDocs', file);
                          });
                        }}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <button
                        type="button"
                        className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors flex items-center gap-2"
                      >
                        <Plus className="w-4 h-4" />
                        افزودن فایل
                      </button>
                    </div>
                  </div>
                  
                  {uploadedFiles.otherDocs.map((doc, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-700/50 rounded-lg p-3">
                      <div className="flex items-center gap-2">
                        <FileText className="w-5 h-5 text-purple-400" />
                        <span className="text-sm text-gray-300">{doc.name}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile('otherDocs', index)}
                        className="p-1 text-red-400 hover:text-red-300"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-700 pt-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">تاریخچه شغلی</h3>
                  <button
                    type="button"
                    onClick={addWorkHistory}
                    className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    افزودن سابقه
                  </button>
                </div>
                
                {formData.workHistory.map((history, index) => (
                  <div key={index} className="bg-gray-700/30 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-gray-300 font-medium">سابقه شغلی {index + 1}</h4>
                      <button
                        type="button"
                        onClick={() => removeWorkHistory(index)}
                        className="p-1 text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <input
                        type="text"
                        placeholder="نام شرکت"
                        value={history.company}
                        onChange={(e) => updateWorkHistory(index, 'company', e.target.value)}
                        className="px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                      <input
                        type="text"
                        placeholder="سمت"
                        value={history.position}
                        onChange={(e) => updateWorkHistory(index, 'position', e.target.value)}
                        className="px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                      <input
                        type="text"
                        placeholder="مدت همکاری"
                        value={history.duration}
                        onChange={(e) => updateWorkHistory(index, 'duration', e.target.value)}
                        className="px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-8 border-t border-gray-700">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="px-6 py-3 bg-gray-600 hover:bg-gray-500 disabled:bg-gray-800 disabled:text-gray-500 text-white rounded-lg transition-colors disabled:cursor-not-allowed"
            >
              قبلی
            </button>
            
            {currentStep < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white rounded-lg transition-colors"
              >
                بعدی
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-lg transition-colors"
              >
                ثبت کارمند
              </button>
            )}
          </div>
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

export default AddUser;