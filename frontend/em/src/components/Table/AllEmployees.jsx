import  { useState , useEffect, useContext} from 'react';
import UserContext from '../Context/UserContext';
import {
    Search,
    MoreVertical,
    Eye,
    Edit,
    Trash2
} from 'lucide-react';
import axios from 'axios';
import Cookies from "js-cookie"
import Modal from '../Modal/Modal';
const AllEmployees = (props) => {
  const { url } = useContext(UserContext);
    const [searchTerm, setSearchTerm] = useState('');
    const [dropdownOpen, setDropdownOpen] = useState(null);
    const [data, setData] = useState([]);
    useEffect(() => {
        axios.get(url+"/api/v1/employees/",
            {
                headers: {
                    'Authorization': `Bearer ${Cookies.get('token')}`,
                }
            }
        ).then(resp => {
            console.log(resp.data);
            setData(resp.data)
        }).catch(e => {
            console.log(e);

        })
    }, [])
    const filteredData = data.filter(item =>
        item.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.national_id.includes(searchTerm) ||
        item.phone_number.includes(searchTerm)
    );
    const [modalProperty , setModalProperty] = useState(["",false])
    const handleAction = (action, item) => {
        props.sendItemToParent(item)
        setDropdownOpen(null);
        if(action === "view"){
            setModalProperty(["view" , true])
        }else if(action === "edit"){
            setModalProperty(["edit" , true])
        }
    };
    const insideModal = (action) =>{
      if(action === "view"){
            return props.view
        }else if(action === "edit"){
            return props.edit
        }
    }
    return (
        <>
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-white mb-2">{props.title}</h1>
                <p className="text-gray-400"> {props.subTitle} </p>
            </div>

            <div className="mb-6">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="جستجو بر اساس نام، نام خانوادگی، نام کاربری، کد ملی یا شماره تلفن..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl px-12 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all duration-200"
                    />
                    <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                </div>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700/50">
                <div className="bg-gray-700/30 px-6 py-4 border-b border-gray-700/50">
                    <h2 className="text-lg font-semibold text-white">لیست کارمندان ({filteredData.length})</h2>
                </div>

                <div>
                    <table className="w-full">
                        <thead className="bg-gray-700/20">
                            <tr>
                                <th className="text-right px-6 py-4 text-sm font-medium text-gray-300 border-b border-gray-700/30">ردیف</th>
                                <th className="text-right px-6 py-4 text-sm font-medium text-gray-300 border-b border-gray-700/30">نام</th>
                                <th className="text-right px-6 py-4 text-sm font-medium text-gray-300 border-b border-gray-700/30">نام خانوادگی</th>
                                <th className="text-right px-6 py-4 text-sm font-medium text-gray-300 border-b border-gray-700/30">کد ملی</th>
                                <th className="text-right px-6 py-4 text-sm font-medium text-gray-300 border-b border-gray-700/30">شماره تلفن</th>
                                <th className="text-right px-6 py-4 text-sm font-medium text-gray-300 border-b border-gray-700/30">دپارتمان</th>
                                <th className="text-center px-6 py-4 text-sm font-medium text-gray-300 border-b border-gray-700/30">عملیات</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredData.length > 0 ? (
                                filteredData.map((item, index) => (
                                    <tr key={item.id} className="hover:bg-gray-700/20 transition-colors duration-200 border-b border-gray-700/20 last:border-b-0 text-right">
                                        <td className="px-6 py-4 text-gray-300">{index + 1}</td>
                                        <td className="px-6 py-4 text-white font-medium">{item.first_name}</td>
                                        <td className="px-6 py-4 text-white font-medium">{item.last_name}</td>
                                        <td className="px-6 py-4 text-gray-300 font-mono">{item.national_id}</td>
                                        <td className="px-6 py-4 text-gray-300 font-mono">{item.phone_number}</td>
                                        <td className="px-6 py-4 text-gray-300">{item.department}</td>
                                        <td className="px-6 py-4 text-center">
                                            <div className="relative inline-block">
                                                <button
                                                    onClick={() => setDropdownOpen(dropdownOpen === item.id ? null : item.id)}
                                                    className="p-2 rounded-lg bg-gray-700/50 hover:bg-gray-600/50 text-gray-300 hover:text-white transition-colors duration-200"
                                                >
                                                    <MoreVertical className="w-4 h-4" />
                                                </button>
                                                {dropdownOpen === item.id && (
                                                    <>
                                                        <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(null)} />
                                                        <div className="absolute left-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-xl z-20">
                                                            <button
                                                                onClick={() => handleAction('view', item)}
                                                                className="w-full flex items-center gap-3 px-4 py-3 text-right text-gray-300 hover:text-white hover:bg-gray-700/50 transition-colors duration-200 rounded-t-lg"
                                                            >
                                                                <Eye className="w-4 h-4" />
                                                                مشاهده
                                                            </button>
                                                            <button
                                                                onClick={() => handleAction('edit', item)}
                                                                className="w-full flex items-center gap-3 px-4 py-3 text-right text-gray-300 hover:text-white hover:bg-gray-700/50 transition-colors duration-200"
                                                            >
                                                                <Edit className="w-4 h-4" />
                                                                ویرایش
                                                            </button>
                                                            {/* <button
                                                                onClick={() => handleAction('delete', item)}
                                                                className="w-full flex items-center gap-3 px-4 py-3 text-right text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors duration-200 rounded-b-lg"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                                حذف
                                                            </button> */}
                                                        </div>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="px-6 py-12 text-center text-gray-400">
                                        <div className="flex flex-col items-center gap-2">
                                            <Search className="w-12 h-12 text-gray-600" />
                                            <p>هیچ نتیجه‌ای یافت نشد</p>
                                            <p className="text-sm">لطفاً جستجوی خود را تغییر دهید</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-xl p-4 border border-gray-700/50">
                    <h3 className="text-sm text-gray-400 mb-1">کل کارمندان</h3>
                    <p className="text-2xl font-bold text-white">{data.length}</p>
                </div>
                <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl p-4 border border-gray-700/50">
                    <h3 className="text-sm text-gray-400 mb-1">نتایج جستجو</h3>
                    <p className="text-2xl font-bold text-white">{filteredData.length}</p>
                </div>
                <div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-xl p-4 border border-gray-700/50">
                    <h3 className="text-sm text-gray-400 mb-1">وضعیت</h3>
                    <p className="text-lg font-semibold text-green-400">فعال</p>
                </div>
            </div>
            <Modal  isOpen={modalProperty[1]} onClose={()=>{setModalProperty(["",false])}}>
              {insideModal(modalProperty[0])}
            </Modal>
        </>
    );
};

export default AllEmployees;
