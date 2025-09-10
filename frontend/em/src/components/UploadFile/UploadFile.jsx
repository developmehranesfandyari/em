import { useState } from "react";
import AllEmployees from "../Table/AllEmployees";
import ViewAndEdit from "./ViewAndEdit";

const UploadFile = () => {
  
//   const [activeTab, setActiveTab] = useState('all-employees');
//   const tabs = [
//     { id: 'all-employees', label: 'کل کارمندان', icon: Users },
//     { id: 'add-employee', label: 'افزودن کارمند', icon: UserPlus },
//   ];
// 
  const [ChildItem , setChildItem] = useState("")
  const receiveItemFromChild = (item)=>{
     setChildItem(item)
     console.log(item);
     
  }
  const view = () =>{
    return <ViewAndEdit item={ChildItem} viewOrEdit={"view"}/>
  }
  const edit = () =>{
    return <ViewAndEdit item={ChildItem} viewOrEdit={"edit"}/>
  }
  
  return (
    <div className="bg-gray-900 min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
       <main className="max-w-7xl mx-auto px-6 py-8">
        <AllEmployees 
        title={"مدارک کارمندان"} 
        subTitle={"مشاهده و ویرایش مدارک کارمندان"}
        view={view()}
        edit={edit()}
        sendItemToParent={receiveItemFromChild}
        />
        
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

export default UploadFile;