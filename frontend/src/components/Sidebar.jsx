
import "./Sidebar.css";
import { useAuth } from "../context/AuthContext";

function Sidebar() {

    const { currentUser, logOut } = useAuth();

    const userName = currentUser?.name || "User"
    const userInitial = userName.charAt(0).toUpperCase()
    return (
        <aside className="sidebar">

            {/* Workspace Branding */}
            <div className="sidebar-brand">
                <div className="sidebar-brand-icon">T</div>

                <div className="sidebar-brand-info">
                    <h2>TeamChat</h2>
                    <span>Workspace</span>
                </div>

                <span className="workspace-menu">⌄</span>
            </div>

            {/* Workspace Navigation */}
            <nav className="sidebar-navigation">

                <div className="sidebar-section">
                    <h3>CHANNELS</h3>

                    <div className="sidebar-item active">
                        <span className="sidebar-item-icon">#</span>
                        <span>general</span>
                    </div>

                    <div className="sidebar-item">
                        <span className="sidebar-item-icon">#</span>
                        <span>development</span>
                    </div>

                    <div className="sidebar-item">
                        <span className="sidebar-item-icon">#</span>
                        <span>announcements</span>
                    </div>

                    <button className="sidebar-add">
                        <span>＋</span> Add channels
                    </button>
                </div>

                <div className="sidebar-section">
                    <h3>DIRECT MESSAGES</h3>

                    <div className="sidebar-item">
                        <span className="user-avatar avatar-purple">R</span>
                        <span>Rahul</span>
                        <span className="online-indicator"></span>
                    </div>

                    <div className="sidebar-item">
                        <span className="user-avatar avatar-blue">A</span>
                        <span>Amit</span>
                    </div>

                    <div className="sidebar-item">
                        <span className="user-avatar avatar-pink">P</span>
                        <span>Priya</span>
                    </div>

                    <button className="sidebar-add">
                        <span>＋</span> Add teammates
                    </button>
                </div>

            </nav>

            {/* User Profile / Logout */}
            <div className="sidebar-bottom">
                <div className="sidebar-profile">
                    <div className="profile-avatar">{userInitial}</div>

                    <div className="profile-info">
                        <strong>{userName}</strong>
                        <span>Active</span>
                    </div>

                    <span className="profile-status"></span>
                </div>

                <button className="sidebar-logout" onClick={logOut}>
                    <span>↪</span>
                    Logout
                </button>
            </div>

        </aside>
    );
}

export default Sidebar;
