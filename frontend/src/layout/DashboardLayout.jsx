
import Sidebar from "../components/Sidebar";
import ChatArea from "../components/ChatArea";

function DashboardLayout() {
    return (
        <div className="app dashboard-layout">
            <Sidebar />
            <ChatArea />
        </div>
    );
}

export default DashboardLayout;
