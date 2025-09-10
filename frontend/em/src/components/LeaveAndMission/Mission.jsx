import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  FileText, 
  MapPin, 
  AlertTriangle,
  CheckCircle,
  Upload,
  X,
  Plus,
  Minus,
  Info,
  Save,
  Send,
  ArrowLeft,
  Car,
  Building,
  Users
} from 'lucide-react';

const Mission = () => {
  const [formData, setFormData] = useState({
    durationType: '', // 'daily' or 'hourly'
    startDate: '',
    endDate: '',
    singleDate: '',
    startTime: '',
    endTime: '',
    destination: '',
    missionPurpose: '',
    description: '',
    transportationType: '',
    accommodationNeeded: false,
    estimatedCost: '',
    emergencyContact: '',
    emergencyPhone: '',
    workHandover: '',
    attachments: []
  });

  const [errors, setErrors] = useState({});
  const [currentStep, setCurrentStep] = useState(1);
  const [calculatedDays, setCalculatedDays] = useState(0);
  const [calculatedHours, setCalculatedHours] = useState(0);

  const durationTypes = [
    { value: 'daily', label: 'روزانه', icon: Calendar, description: 'ماموریت یک یا چند روز کامل' },
    { value: 'hourly', label: 'ساعتی', icon: Clock, description: 'ماموریت چند ساعته در یک روز' }
  ];

  const transportationTypes = [
    { value: 'personal_car', label: 'خودروی شخصی', icon: Car },
    { value: 'company_car', label: 'خودروی شرکت', icon: Building },
    { value: 'public_transport', label: 'حمل و نقل عمومی', icon: Users },
    { value: 'flight', label: 'پرواز', icon: Calendar },
    { value: 'other', label: 'سایر', icon: Plus }
  ];

  const calculateDays = (start, end) => {
    if (!start || !end) return 0;
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = Math.abs(endDate - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  };

  const calculateHours = (startTime, endTime) => {
    if (!startTime || !endTime) return 0;
    const start = new Date(`2000-01-01T${startTime}`);
    const end = new Date(`2000-01-01T${endTime}`);
    const diffTime = end - start;
    const diffHours = diffTime / (1000 * 60 * 60);
    return Math.max(0, diffHours);
  };

  const handleInputChange = (field, value) => {
    const newFormData = { ...formData, [field]: value };
    
    // Reset relevant fields when duration type changes
    if (field === 'durationType') {
      newFormData.startDate = '';
      newFormData.endDate = '';
      newFormData.singleDate = '';
      newFormData.startTime = '';
      newFormData.endTime = '';
      setCalculatedDays(0);
      setCalculatedHours(0);
    }
    
    // Calculate days for daily mission
    if (field === 'startDate' || field === 'endDate') {
      if (formData.durationType === 'daily') {
        const days = calculateDays(
          field === 'startDate' ? value : formData.startDate,
          field === 'endDate' ? value : formData.endDate
        );
        setCalculatedDays(days);
      }
    }
    
    // Calculate hours for hourly mission
    if (field === 'startTime' || field === 'endTime') {
      if (formData.durationType === 'hourly') {
        const hours = calculateHours(
          field === 'startTime' ? value : formData.startTime,
          field === 'endTime' ? value : formData.endTime
        );
        setCalculatedHours(hours);
      }
    }
    
    setFormData(newFormData);
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleFileUpload = (files) => {
    const newFiles = Array.from(files).map(file => ({
      id: Date.now() + Math.random(),
      file,
      name: file.name,
      size: file.size
    }));
    
    setFormData(prev => ({
      ...prev,
      attachments: [...prev.attachments, ...newFiles]
    }));
  };

  const removeFile = (fileId) => {
    setFormData(prev => ({
      ...prev,
      attachments: prev.attachments.filter(file => file.id !== fileId)
    }));
  };

  const validateStep = (step) => {
    const newErrors = {};
    
    if (step === 1) {
      if (!formData.durationType) newErrors.durationType = 'نوع مدت زمان الزامی است';
      if (!formData.destination.trim()) newErrors.destination = 'مقصد ماموریت الزامی است';
      
      if (formData.durationType === 'daily') {
        if (!formData.startDate) newErrors.startDate = 'تاریخ شروع الزامی است';
        if (!formData.endDate) newErrors.endDate = 'تاریخ پایان الزامی است';
        if (formData.startDate && formData.endDate && new Date(formData.startDate) > new Date(formData.endDate)) {
          newErrors.endDate = 'تاریخ پایان نمی‌تواند قبل از تاریخ شروع باشد';
        }
      }
      
      if (formData.durationType === 'hourly') {
        if (!formData.singleDate) newErrors.singleDate = 'تاریخ ماموریت الزامی است';
        if (!formData.startTime) newErrors.startTime = 'ساعت شروع الزامی است';
        if (!formData.endTime) newErrors.endTime = 'ساعت پایان الزامی است';
        if (formData.startTime && formData.endTime && formData.startTime >= formData.endTime) {
          newErrors.endTime = 'ساعت پایان باید بعد از ساعت شروع باشد';
        }
      }
    }
    
    if (step === 2) {
      if (!formData.missionPurpose.trim()) newErrors.missionPurpose = 'هدف ماموریت الزامی است';
      if (formData.missionPurpose.length < 10) newErrors.missionPurpose = 'هدف ماموریت باید حداقل ۱۰ کاراکتر باشد';
      if (!formData.transportationType) newErrors.transportationType = 'نوع حمل و نقل الزامی است';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(3, prev + 1));
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(1, prev - 1));
  };

  const handleSubmit = (isDraft = false) => {
    if (!isDraft && !validateStep(2)) return;
    
    const submitData = {
      ...formData,
      calculatedDays: formData.durationType === 'daily' ? calculatedDays : 0,
      calculatedHours: formData.durationType === 'hourly' ? calculatedHours : 0,
      isDraft,
      submittedAt: new Date().toISOString()
    };
    
    console.log('Submitting mission request:', submitData);
    alert(isDraft ? 'درخواست به عنوان پیش‌نویس ذخیره شد!' : 'درخواست ماموریت با موفقیت ارسال شد!');
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const steps = [
    { id: 1, title: 'زمان و مقصد', icon: MapPin },
    { id: 2, title: 'جزئیات ماموریت', icon: FileText },
    { id: 3, title: 'بررسی و ارسال', icon: CheckCircle }
  ];

  const renderStepIndicator = () => (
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
  );

  const renderStep1 = () => (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <MapPin className="w-6 h-6 text-purple-400" />
        انتخاب زمان و مقصد ماموریت
      </h2>

      {/* Destination */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">
          مقصد ماموریت <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          value={formData.destination}
          onChange={(e) => handleInputChange('destination', e.target.value)}
          placeholder="شهر، استان یا آدرس دقیق مقصد..."
          className={`w-full px-4 py-3 bg-gray-700/50 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 ${
            errors.destination ? 'border-red-500' : 'border-gray-600'
          }`}
        />
        {errors.destination && <p className="text-red-400 text-sm">{errors.destination}</p>}
      </div>

      {/* Duration Type Selection */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-300">
          نوع مدت زمان <span className="text-red-400">*</span>
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {durationTypes.map((duration) => {
            const Icon = duration.icon;
            return (
              <div
                key={duration.value}
                onClick={() => handleInputChange('durationType', duration.value)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                  formData.durationType === duration.value
                    ? 'border-blue-500 bg-blue-500/20'
                    : 'border-gray-600 bg-gray-700/50 hover:border-gray-500'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <Icon className="w-5 h-5 text-blue-400" />
                  <span className="text-white font-medium">{duration.label}</span>
                </div>
                <p className="text-sm text-gray-400">{duration.description}</p>
              </div>
            );
          })}
        </div>
        {errors.durationType && <p className="text-red-400 text-sm">{errors.durationType}</p>}
      </div>

      {/* Date and Time Selection - Daily */}
      {formData.durationType === 'daily' && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">انتخاب بازه زمانی</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">
                تاریخ شروع <span className="text-red-400">*</span>
              </label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) => handleInputChange('startDate', e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className={`w-full px-4 py-3 bg-gray-700/50 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                  errors.startDate ? 'border-red-500' : 'border-gray-600'
                }`}
              />
              {errors.startDate && <p className="text-red-400 text-sm">{errors.startDate}</p>}
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">
                تاریخ پایان <span className="text-red-400">*</span>
              </label>
              <input
                type="date"
                value={formData.endDate}
                onChange={(e) => handleInputChange('endDate', e.target.value)}
                min={formData.startDate || new Date().toISOString().split('T')[0]}
                className={`w-full px-4 py-3 bg-gray-700/50 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                  errors.endDate ? 'border-red-500' : 'border-gray-600'
                }`}
              />
              {errors.endDate && <p className="text-red-400 text-sm">{errors.endDate}</p>}
            </div>
          </div>

          {/* Calculated Days */}
          {calculatedDays > 0 && (
            <div className="bg-blue-500/20 border border-blue-500/30 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <Info className="w-5 h-5 text-blue-400" />
                <span className="text-blue-400 font-medium">مدت ماموریت: {calculatedDays} روز</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Date and Time Selection - Hourly */}
      {formData.durationType === 'hourly' && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">انتخاب تاریخ و ساعت</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">
                تاریخ ماموریت <span className="text-red-400">*</span>
              </label>
              <input
                type="date"
                value={formData.singleDate}
                onChange={(e) => handleInputChange('singleDate', e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className={`w-full px-4 py-3 bg-gray-700/50 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                  errors.singleDate ? 'border-red-500' : 'border-gray-600'
                }`}
              />
              {errors.singleDate && <p className="text-red-400 text-sm">{errors.singleDate}</p>}
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">
                ساعت شروع <span className="text-red-400">*</span>
              </label>
              <input
                type="time"
                value={formData.startTime}
                onChange={(e) => handleInputChange('startTime', e.target.value)}
                className={`w-full px-4 py-3 bg-gray-700/50 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                  errors.startTime ? 'border-red-500' : 'border-gray-600'
                }`}
              />
              {errors.startTime && <p className="text-red-400 text-sm">{errors.startTime}</p>}
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">
                ساعت پایان <span className="text-red-400">*</span>
              </label>
              <input
                type="time"
                value={formData.endTime}
                onChange={(e) => handleInputChange('endTime', e.target.value)}
                className={`w-full px-4 py-3 bg-gray-700/50 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                  errors.endTime ? 'border-red-500' : 'border-gray-600'
                }`}
              />
              {errors.endTime && <p className="text-red-400 text-sm">{errors.endTime}</p>}
            </div>
          </div>

          {/* Calculated Hours */}
          {calculatedHours > 0 && (
            <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-green-400" />
                <span className="text-green-400 font-medium">
                  مدت ماموریت: {calculatedHours} ساعت
                  {calculatedHours >= 8 && (
                    <span className="text-sm text-gray-400 mr-2">
                      (معادل {Math.floor(calculatedHours / 8)} روز کاری)
                    </span>
                  )}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <FileText className="w-6 h-6 text-purple-400" />
        جزئیات و اطلاعات ماموریت
      </h2>

      {/* Mission Purpose */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">
          هدف ماموریت <span className="text-red-400">*</span>
        </label>
        <textarea
          value={formData.missionPurpose}
          onChange={(e) => handleInputChange('missionPurpose', e.target.value)}
          placeholder="هدف و علت ماموریت خود را بنویسید..."
          rows={4}
          maxLength={500}
          className={`w-full px-4 py-3 bg-gray-700/50 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none ${
            errors.missionPurpose ? 'border-red-500' : 'border-gray-600'
          }`}
        />
        <div className="flex justify-between">
          {errors.missionPurpose && <p className="text-red-400 text-sm">{errors.missionPurpose}</p>}
          <p className="text-gray-400 text-sm">{formData.missionPurpose.length}/500 کاراکتر</p>
        </div>
      </div>

      {/* Transportation Type */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-300">
          نوع حمل و نقل <span className="text-red-400">*</span>
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {transportationTypes.map((transport) => {
            const Icon = transport.icon;
            return (
              <div
                key={transport.value}
                onClick={() => handleInputChange('transportationType', transport.value)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                  formData.transportationType === transport.value
                    ? 'border-green-500 bg-green-500/20'
                    : 'border-gray-600 bg-gray-700/50 hover:border-gray-500'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5 text-green-400" />
                  <span className="text-white font-medium">{transport.label}</span>
                </div>
              </div>
            );
          })}
        </div>
        {errors.transportationType && <p className="text-red-400 text-sm">{errors.transportationType}</p>}
      </div>

      {/* Accommodation and Cost */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-300">
            نیاز به اقامت
          </label>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="accommodation"
                value="true"
                checked={formData.accommodationNeeded === true}
                onChange={() => handleInputChange('accommodationNeeded', true)}
                className="text-purple-500 focus:ring-purple-500"
              />
              <span className="text-white">بله</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="accommodation"
                value="false"
                checked={formData.accommodationNeeded === false}
                onChange={() => handleInputChange('accommodationNeeded', false)}
                className="text-purple-500 focus:ring-purple-500"
              />
              <span className="text-white">خیر</span>
            </label>
          </div>
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-300">
            تخمین هزینه (ریال)
          </label>
          <input
            type="number"
            value={formData.estimatedCost}
            onChange={(e) => handleInputChange('estimatedCost', e.target.value)}
            placeholder="0"
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
      </div>

      {/* Additional Description */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">
          توضیحات تکمیلی
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => handleInputChange('description', e.target.value)}
          placeholder="توضیحات اضافی در مورد ماموریت..."
          rows={3}
          maxLength={300}
          className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
        />
        <p className="text-gray-400 text-sm text-left">{formData.description.length}/300 کاراکتر</p>
      </div>

      {/* Emergency Contact */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-300">
            نام شخص قابل تماس در اضطراری
          </label>
          <input
            type="text"
            value={formData.emergencyContact}
            onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
            placeholder="نام و نام خانوادگی"
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-300">
            شماره تماس اضطراری
          </label>
          <input
            type="tel"
            value={formData.emergencyPhone}
            onChange={(e) => handleInputChange('emergencyPhone', e.target.value)}
            placeholder="09123456789"
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
      </div>

      {/* Work Handover */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">
          تحویل کار و وظایف
        </label>
        <textarea
          value={formData.workHandover}
          onChange={(e) => handleInputChange('workHandover', e.target.value)}
          placeholder="توضیح دهید که کارهای شما در مدت ماموریت چگونه انجام خواهد شد..."
          rows={3}
          maxLength={400}
          className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
        />
        <p className="text-gray-400 text-sm text-left">{formData.workHandover.length}/400 کاراکتر</p>
      </div>

      {/* File Upload */}
      <div className="space-y-4">
        <label className="block text-sm font-medium text-gray-300">
          پیوست‌ها (اختیاری)
        </label>
        
        <div className="relative">
          <input
            type="file"
            multiple
            onChange={(e) => handleFileUpload(e.target.files)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
          />
          <div className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center hover:border-purple-500 transition-colors">
            <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
            <p className="text-sm text-gray-400">کلیک کنید یا فایل‌ها را بکشید</p>
            <p className="text-xs text-gray-500 mt-1">PDF, DOC, JPG تا 5MB</p>
          </div>
        </div>

        {/* Uploaded Files */}
        {formData.attachments.length > 0 && (
          <div className="space-y-2">
            {formData.attachments.map((file) => (
              <div key={file.id} className="flex items-center justify-between bg-gray-700/50 rounded-lg p-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-purple-400" />
                  <span className="text-sm text-gray-300">{file.name}</span>
                  <span className="text-xs text-gray-500">({formatFileSize(file.size)})</span>
                </div>
                <button
                  onClick={() => removeFile(file.id)}
                  className="p-1 text-red-400 hover:text-red-300"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <CheckCircle className="w-6 h-6 text-purple-400" />
        بررسی و ارسال درخواست
      </h2>

      {/* Summary Card */}
      <div className="bg-gray-700/50 rounded-xl p-6 border border-gray-600">
        <h3 className="text-lg font-semibold text-white mb-4">خلاصه درخواست ماموریت</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <span className="text-sm text-gray-400">مقصد:</span>
            <p className="text-white font-medium">{formData.destination}</p>
          </div>
          
          <div className="space-y-2">
            <span className="text-sm text-gray-400">نوع مدت زمان:</span>
            <p className="text-white font-medium">
              {formData.durationType === 'daily' ? 'روزانه' : 'ساعتی'}
            </p>
          </div>
          
          {formData.durationType === 'daily' ? (
            <>
              <div className="space-y-2">
                <span className="text-sm text-gray-400">تاریخ شروع:</span>
                <p className="text-white font-medium">
                  {new Date(formData.startDate).toLocaleDateString('fa-IR')}
                </p>
              </div>
              
              <div className="space-y-2">
                <span className="text-sm text-gray-400">تاریخ پایان:</span>
                <p className="text-white font-medium">
                  {new Date(formData.endDate).toLocaleDateString('fa-IR')}
                </p>
              </div>
              
              <div className="space-y-2">
                <span className="text-sm text-gray-400">مدت زمان:</span>
                <p className="text-white font-medium">{calculatedDays} روز</p>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-2">
                <span className="text-sm text-gray-400">تاریخ:</span>
                <p className="text-white font-medium">
                  {new Date(formData.singleDate).toLocaleDateString('fa-IR')}
                </p>
              </div>
              
              <div className="space-y-2">
                <span className="text-sm text-gray-400">ساعت:</span>
                <p className="text-white font-medium">
                  از {formData.startTime} تا {formData.endTime}
                </p>
              </div>
              
              <div className="space-y-2">
                <span className="text-sm text-gray-400">مدت زمان:</span>
                <p className="text-white font-medium">{calculatedHours} ساعت</p>
              </div>
            </>
          )}
          
          <div className="space-y-2">
            <span className="text-sm text-gray-400">نوع حمل و نقل:</span>
            <p className="text-white font-medium">
              {transportationTypes.find(t => t.value === formData.transportationType)?.label}
            </p>
          </div>
          
          <div className="space-y-2">
            <span className="text-sm text-gray-400">نیاز به اقامت:</span>
            <p className="text-white font-medium">
              {formData.accommodationNeeded ? 'بله' : 'خیر'}
            </p>
          </div>
          
          {formData.estimatedCost && (
            <div className="space-y-2">
              <span className="text-sm text-gray-400">تخمین هزینه:</span>
              <p className="text-white font-medium">
                {parseInt(formData.estimatedCost).toLocaleString('fa-IR')} ریال
              </p>
            </div>
          )}
        </div>
        
        {formData.missionPurpose && (
          <div className="mt-4 pt-4 border-t border-gray-600">
            <span className="text-sm text-gray-400">هدف ماموریت:</span>
            <p className="text-white mt-1">{formData.missionPurpose}</p>
          </div>
        )}
        
        {formData.description && (
          <div className="mt-4 pt-4 border-t border-gray-600">
            <span className="text-sm text-gray-400">توضیحات تکمیلی:</span>
            <p className="text-white mt-1">{formData.description}</p>
          </div>
        )}
        
        {(formData.emergencyContact || formData.emergencyPhone) && (
          <div className="mt-4 pt-4 border-t border-gray-600">
            <span className="text-sm text-gray-400">تماس اضطراری:</span>
            <p className="text-white mt-1">
              {formData.emergencyContact} 
              {formData.emergencyPhone && ` - ${formData.emergencyPhone}`}
            </p>
          </div>
        )}
        
        {formData.workHandover && (
          <div className="mt-4 pt-4 border-t border-gray-600">
            <span className="text-sm text-gray-400">تحویل کار:</span>
            <p className="text-white mt-1">{formData.workHandover}</p>
          </div>
        )}
        
        {formData.attachments.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-600">
            <span className="text-sm text-gray-400">پیوست‌ها:</span>
            <div className="mt-2 space-y-1">
              {formData.attachments.map((file) => (
                <div key={file.id} className="text-sm text-purple-400">
                  • {file.name}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Information for hourly mission */}
      {formData.durationType === 'hourly' && calculatedHours >= 8 && (
        <div className="bg-blue-500/20 border border-blue-500/30 rounded-lg p-4">
          <div className="flex items-center gap-2">
            <Info className="w-5 h-5 text-blue-400" />
            <span className="text-blue-400 font-medium">اطلاعات</span>
          </div>
          <p className="text-blue-300 mt-2">
            ماموریت ساعتی شما ({calculatedHours} ساعت) معادل {Math.floor(calculatedHours / 8)} روز کاری 
            محاسبه خواهد شد.
          </p>
        </div>
      )}

      {/* Cost Information */}
      {formData.estimatedCost && parseInt(formData.estimatedCost) > 0 && (
        <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-lg p-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-yellow-400" />
            <span className="text-yellow-400 font-medium">توجه</span>
          </div>
          <p className="text-yellow-300 mt-2">
            هزینه‌های ماموریت پس از تأیید درخواست و ارائه مدارک مربوطه پرداخت خواهد شد.
          </p>
        </div>
      )}

      {/* Submit Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => handleSubmit(false)}
          className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <Send className="w-4 h-4" />
          ارسال درخواست
        </button>
        
        <button
          onClick={() => handleSubmit(true)}
          className="px-6 py-3 bg-gray-600 hover:bg-gray-500 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <Save className="w-4 h-4" />
          ذخیره پیش‌نویس
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 p-4">
      <div className="mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">درخواست ماموریت</h1>
          <p className="text-gray-400">فرم درخواست ماموریت خود را تکمیل کنید</p>
        </div>

        {/* Step Indicator */}
        {renderStepIndicator()}

        {/* Form Content */}
        <div className="bg-gray-800/95 backdrop-blur-xl rounded-2xl p-6 lg:p-8 border border-gray-700/50">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}

          {/* Navigation Buttons */}
          {currentStep < 3 && (
            <div className="flex justify-between pt-8 border-t border-gray-700 mt-8">
              <button
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className="px-6 py-3 bg-gray-600 hover:bg-gray-500 disabled:bg-gray-800 disabled:text-gray-500 text-white rounded-lg transition-colors disabled:cursor-not-allowed flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                قبلی
              </button>
              
              <button
                onClick={handleNext}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white rounded-lg transition-colors flex items-center gap-2"
              >
                بعدی
                <ArrowLeft className="w-4 h-4 rotate-180" />
              </button>
            </div>
          )}

          {currentStep === 3 && (
            <div className="flex justify-start pt-8 border-t border-gray-700 mt-8">
              <button
                onClick={handlePrevious}
                className="px-6 py-3 bg-gray-600 hover:bg-gray-500 text-white rounded-lg transition-colors flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                بازگشت برای ویرایش
              </button>
            </div>
          )}
        </div>

       
      </div>
    </div>
  );
};

export default Mission;