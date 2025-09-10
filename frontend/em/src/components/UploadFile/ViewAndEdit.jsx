import React, { useState } from 'react';
import { 
  FileText, 
  Upload, 
  Eye, 
  Download, 
  Trash2, 
  Edit3, 
  Save, 
  X, 
  Plus,
  Calendar,
  User,
  AlertCircle
} from 'lucide-react';

const ViewAndEdit = (props) => {
  const [activeView, setActiveView] = useState(props.viewOrEdit); // 'view' or 'edit'
  const [documents, setDocuments] = useState([
    {
      id: 1,
      name: 'کارت ملی',
      fileName: 'national-id.pdf',
      uploadDate: '1403/03/15',
      size: '2.5 MB',
      type: 'PDF',
      status: 'تایید شده',
      required: true
    },
    {
      id: 2,
      name: 'شناسنامه',
      fileName: 'birth-certificate.jpg',
      uploadDate: '1403/03/15',
      size: '1.8 MB',
      type: 'JPG',
      status: 'در انتظار بررسی',
      required: true
    },
    {
      id: 3,
      name: 'مدرک تحصیلی',
      fileName: 'degree.pdf',
      uploadDate: '1403/03/10',
      size: '3.2 MB',
      type: 'PDF',
      status: 'تایید شده',
      required: true
    },
    {
      id: 4,
      name: 'گواهی کار',
      fileName: 'work-certificate.pdf',
      uploadDate: '1403/02/28',
      size: '1.1 MB',
      type: 'PDF',
      status: 'رد شده',
      required: false
    }
  ]);

  const [editingDoc, setEditingDoc] = useState(null);
  const [newDocName, setNewDocName] = useState('');

  const getStatusColor = (status) => {
    switch (status) {
      case 'تایید شده':
        return 'text-green-400 bg-green-500/20';
      case 'در انتظار بررسی':
        return 'text-yellow-400 bg-yellow-500/20';
      case 'رد شده':
        return 'text-red-400 bg-red-500/20';
      default:
        return 'text-gray-400 bg-gray-500/20';
    }
  };

  const getTypeIcon = (type) => {
    return <FileText className="w-5 h-5" />;
  };

  const handleFileUpload = (docId, event) => {
    const file = event.target.files[0];
    if (file) {
      setDocuments(docs => docs.map(doc => 
        doc.id === docId 
          ? { ...doc, fileName: file.name, size: (file.size / (1024 * 1024)).toFixed(1) + ' MB', status: 'در انتظار بررسی' }
          : doc
      ));
    }
  };

  const handleDeleteDocument = (docId) => {
    setDocuments(docs => docs.filter(doc => doc.id !== docId));
  };

  const handleEditDocument = (doc) => {
    setEditingDoc(doc.id);
    setNewDocName(doc.name);
  };

  const handleSaveEdit = (docId) => {
    setDocuments(docs => docs.map(doc => 
      doc.id === docId 
        ? { ...doc, name: newDocName }
        : doc
    ));
    setEditingDoc(null);
    setNewDocName('');
  };

  const handleAddDocument = () => {
    const newDoc = {
      id: Date.now(),
      name: 'مدرک جدید',
      fileName: '',
      uploadDate: '1403/03/20',
      size: '',
      type: '',
      status: 'آپلود نشده',
      required: false
    };
    setDocuments([...documents, newDoc]);
    setEditingDoc(newDoc.id);
    setNewDocName('مدرک جدید');
  };

  // View Component
  var item = props.item
  const DocumentsView = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-1">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-r from-purple-500/20 to-blue-500/20">
            <FileText className="w-6 h-6 text-purple-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">مدارک کارمند {item.first_name+" "+item.last_name}</h2>
            <p className="text-gray-400">مشاهده مدارک آپلود شده</p>
          </div>
        </div>
        {/* <button
          onClick={() => setActiveView('edit')}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-200"
        >
          <Edit3 className="w-4 h-4" />
          ویرایش مدارک
        </button> */}
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {documents.map((doc) => (
          <div key={doc.id} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-gray-600/50 transition-all duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                {getTypeIcon(doc.type)}
                <div>
                  <h3 className="text-lg font-semibold text-white  text-right">{doc.name}</h3>
                  {doc.required && (
                    <span className="text-xs text-red-400 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" />
                      اجباری
                    </span>
                  )}
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(doc.status)}`}>
                {doc.status}
              </span>
            </div>

            {doc.fileName ? (
              <div className="space-y-3">
                <div className="text-sm text-gray-400 text-right">
                  <p><span className="text-gray-300">نام فایل:</span> {doc.fileName}</p>
                  <p><span className="text-gray-300">حجم:</span> {doc.size}</p>
                  <p className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span className="text-gray-300">تاریخ آپلود:</span> {doc.uploadDate}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button className="flex items-center gap-2 px-3 py-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-colors text-sm">
                    <Eye className="w-4 h-4" />
                    مشاهده
                  </button>
                  <button className="flex items-center gap-2 px-3 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors text-sm">
                    <Download className="w-4 h-4" />
                    دانلود
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-4">
                <Upload className="w-8 h-8 text-gray-500 mx-auto mb-2" />
                <p className="text-gray-400 text-sm">فایلی آپلود نشده</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  // Edit Component
  const DocumentsEdit = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-1">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-r from-purple-500/20 to-blue-500/20">
            <Edit3 className="w-6 h-6 text-purple-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">ویرایش مدارک</h2>
            <p className="text-gray-400">مدیریت و ویرایش مدارک کارمند</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleAddDocument}
            className="flex items-center gap-2 px-4 py-2 bg-green-500/20 text-green-400 rounded-xl hover:bg-green-500/30 transition-all duration-200"
          >
            <Plus className="w-4 h-4" />
            افزودن مدرک
          </button>
          {/* <button
            onClick={() => setActiveView('view')}
            className="flex items-center gap-2 px-4 py-2 bg-gray-700/50 text-gray-300 rounded-xl hover:bg-gray-600/50 transition-all duration-200"
          >
            <Eye className="w-4 h-4" />
            مشاهده
          </button> */}
        </div>
      </div>

      {/* Documents List */}
      <div className="space-y-4">
        {documents.map((doc) => (
          <div key={doc.id} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50">
            <div className="flex items-center justify-between gap-1">
              <div className="flex-1">
                {editingDoc === doc.id ? (
                  <div className="flex items-center gap-3">
                    <input
                      type="text"
                      value={newDocName}
                      onChange={(e) => setNewDocName(e.target.value)}
                      className="flex-1 px-3 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
                      placeholder="نام مدرک"
                    />
                    <button
                      onClick={() => handleSaveEdit(doc.id)}
                      className="p-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors"
                    >
                      <Save className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setEditingDoc(null)}
                      className="p-2 bg-gray-500/20 text-gray-400 rounded-lg hover:bg-gray-500/30 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    {getTypeIcon(doc.type)}
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white text-right">{doc.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        {doc.fileName && <span>{doc.fileName}</span>}
                        {doc.size && <span>{doc.size}</span>}
                        <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(doc.status)}`}>
                          {doc.status}
                        </span>
                        {doc.required && (
                          <span className="text-red-400 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            اجباری
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                <label className="flex items-center gap-2 px-3 py-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-colors cursor-pointer">
                  <Upload className="w-4 h-4" />
                  آپلود
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => handleFileUpload(doc.id, e)}
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                  />
                </label>
                
                <button
                  onClick={() => handleEditDocument(doc)}
                  className="p-2 bg-yellow-500/20 text-yellow-400 rounded-lg hover:bg-yellow-500/30 transition-colors"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                
                <button
                  onClick={() => handleDeleteDocument(doc.id)}
                  className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-6xl mx-auto">
        {activeView === 'view' ? <DocumentsView /> : <DocumentsEdit />}
      </div>

      {/* Background Animation */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
    </div>
  );
};

export default ViewAndEdit;