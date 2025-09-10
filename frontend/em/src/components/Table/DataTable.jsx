import  {  useState } from 'react';
import { Users , UserPlus} from 'lucide-react';
import AddUser from '../AddUser/AddUser';
import AllEmployees from './AllEmployees';
import ViewAndEditEmployee from './ViewAndEditEmployee';
const DataTable = () => {
  
  const [activeTab, setActiveTab] = useState('all-employees');
  const tabs = [
    { id: 'all-employees', label: 'کل کارمندان', icon: Users },
    { id: 'add-employee', label: 'افزودن کارمند', icon: UserPlus },
  ];
  const [ChildItem , setChildItem] = useState("")
  const receiveItemFromChild = (item)=>{
     setChildItem(item)
     console.log(item);
  }
  const view = () =>{
    return <ViewAndEditEmployee item={ChildItem} viewOrEdit={"view"}/>
  }
  const edit = () =>{
    return <ViewAndEditEmployee item={ChildItem} viewOrEdit={"edit"}/>
  }
const renderContent = () => {
    switch (activeTab) {
      case 'all-employees':
        return <AllEmployees
        view={view()}
        edit={edit()}
        sendItemToParent={receiveItemFromChild}
        title={"پروفایل کلیه کارمندان"} 
        subTitle={"مشاهده اطلاعات کارمندان"}
        />;
      case 'add-employee':
        return <AddUser/>;
    }
  }
  return (
    <div className="bg-gray-900 min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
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
        {/* Header */}
       <main className="max-w-7xl mx-auto px-6 py-8">
        {renderContent()}
      </main>
      </div>

      {/* Background Animation */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
    </div>
  );
};

export default DataTable;