"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Users,
  User,
  LogOut,
  UserPlus,
  FileText,
  UserCircle,
  TestTube,
  Pill,
  PlusCircle,
  Clock,
  Calendar,
  MessageSquare,
  ContactRound,
  FolderCode,
  LayoutDashboard,
  Menu,
  X,
  Stethoscope,
  Activity,
} from "lucide-react";
import { logout } from "@/app/actions/auth";

const menuItems = [
  {
    id: "misc-management",
    label: "Misc Management",
    icon: FolderCode,
    subItems: [
      {
        id: "add-test",
        label: "Add Test",
        path: "/add-test",
        icon: TestTube,
      },
      {
        id: "add-medicine",
        label: "Add Medicine",
        path: "/add-medicine",
        icon: Pill,
      },
      {
        id: "add-dosage",
        label: "Add Dosage",
        path: "/add-dosage",
        icon: PlusCircle,
      },
      {
        id: "add-frequency",
        label: "Add Frequency",
        path: "/add-frequency",
        icon: Clock,
      },
      {
        id: "add-days",
        label: "Add Days",
        path: "/add-days",
        icon: Calendar,
      },
      {
        id: "add-remarks",
        label: "Add Remarks",
        path: "/add-remarks",
        icon: MessageSquare,
      },
    ],
  },
  {
    id: "patient-management",
    label: "Patient Management",
    icon: Users,
    subItems: [
      {
        id: "add-patient",
        label: "Add Patient",
        path: "/add-patient",
        icon: UserPlus,
      },
      {
        id: "all-patients",
        label: "All Patients",
        path: "/all-patients",
        icon: ContactRound,
      },
      {
        id: "create-prescription",
        label: "Create Prescription",
        path: "/create-prescription",
        icon: FileText,
      },
    ],
  },
  {
    id: "my-profile",
    label: "My Profile",
    icon: User,
    subItems: [
      {
        id: "my-profile",
        label: "My Profile",
        path: "/my-profile",
        icon: UserCircle,
      },
    ],
  },
];

export default function Sidebar({ children }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState(["patient-management"]);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const router = useRouter();
  const pathname = usePathname();

  const isAuthPage =
    pathname === "/login" ||
    pathname === "/signup" ||
    pathname === "/" ||
    pathname === "/privacy-policy";

  const activeMenu = menuItems.find((menu) =>
    menu.subItems.some((item) => item.path === pathname),
  );

  const activeItem = menuItems
    .flatMap((menu) => menu.subItems)
    .find((item) => item.path === pathname);

  useEffect(() => {
    if (activeMenu) {
      setExpandedMenus((prev) =>
        prev.includes(activeMenu.id) ? prev : [...prev, activeMenu.id],
      );
    }
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const toggleMenu = (menuId) => {
    setExpandedMenus((prev) =>
      prev.includes(menuId)
        ? prev.filter((id) => id !== menuId)
        : [...prev, menuId],
    );
  };

  const handleNavigation = (path) => {
    router.push(path);
    setMobileOpen(false);
  };

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await logout();
      window.location.replace("/login");
    } catch (error) {
      console.error("Logout failed:", error);
      setIsLoggingOut(false);
    }
  };

  if (isAuthPage) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
        {children}
      </div>
    );
  }

  const SidebarContent = ({ mobile = false }) => (
    <div className="flex h-full flex-col bg-white">
      {/* Brand */}
      <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-gray-100 px-5">
        <button
          type="button"
          onClick={() => handleNavigation("/create-prescription")}
          className="flex min-w-0 items-center gap-3"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-700 shadow-md shadow-emerald-600/20">
            <Activity className="h-6 w-6 text-white" />
          </div>

          {(!isCollapsed || mobile) && (
            <div className="min-w-0 text-left">
              <h1 className="truncate text-xl font-extrabold tracking-tight text-gray-900">
                Med<span className="text-emerald-600">Puls</span>
              </h1>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-400">
                Healthcare Dashboard
              </p>
            </div>
          )}
        </button>

        {mobile ? (
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden rounded-lg p-2 text-gray-500 transition hover:bg-emerald-50 hover:text-emerald-700 lg:block"
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? (
              <ChevronRight className="h-5 w-5" />
            ) : (
              <ChevronLeft className="h-5 w-5" />
            )}
          </button>
        )}
      </div>

      {/* Dashboard label */}
      {(!isCollapsed || mobile) && (
        <div className="px-5 pb-2 pt-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gray-400">
            Workspace
          </p>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 space-y-2 overflow-y-auto px-3 py-3">
        {menuItems.map((menu) => {
          const MenuIcon = menu.icon;
          const isExpanded = expandedMenus.includes(menu.id);
          const isActiveGroup = activeMenu?.id === menu.id;

          return (
            <div key={menu.id} className="space-y-1">
              <button
                type="button"
                onClick={() => {
                  if (isCollapsed && !mobile) {
                    setIsCollapsed(false);
                    setExpandedMenus((prev) =>
                      prev.includes(menu.id) ? prev : [...prev, menu.id],
                    );
                  } else {
                    toggleMenu(menu.id);
                  }
                }}
                className={`flex w-full items-center rounded-xl px-3 py-3 text-sm font-semibold transition-all ${
                  isActiveGroup
                    ? "bg-emerald-50/80 text-emerald-700"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                } ${
                  isCollapsed && !mobile ? "justify-center" : "justify-between"
                }`}
                title={isCollapsed && !mobile ? menu.label : ""}
              >
                <span className="flex min-w-0 items-center gap-3">
                  <MenuIcon className="h-5 w-5 shrink-0" />

                  {(!isCollapsed || mobile) && (
                    <span className="truncate">{menu.label}</span>
                  )}
                </span>

                {(!isCollapsed || mobile) && (
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                  />
                )}
              </button>

              {isExpanded && (!isCollapsed || mobile) && (
                <div className="ml-5 space-y-1 border-l border-gray-100 py-1 pl-3">
                  {menu.subItems.map((item) => {
                    const ItemIcon = item.icon;
                    const isActive = pathname === item.path;

                    return (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() => handleNavigation(item.path)}
                        className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] transition-all ${
                          isActive
                            ? "bg-emerald-600 font-semibold text-white shadow-md shadow-emerald-600/15"
                            : "text-gray-500 hover:bg-emerald-50 hover:text-emerald-700"
                        }`}
                      >
                        <ItemIcon
                          className={`h-4 w-4 shrink-0 ${
                            isActive
                              ? "text-white"
                              : "text-gray-400 group-hover:text-emerald-600"
                          }`}
                        />

                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom Account / Logout */}
      <div className="shrink-0 border-t border-gray-100 p-3">
        {(!isCollapsed || mobile) && (
          <div className="mb-3 flex items-center gap-3 rounded-xl bg-gray-50 p-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100">
              <Stethoscope className="h-5 w-5 text-emerald-700" />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-semibold text-gray-800">
                Doctor Workspace
              </p>
              <p className="mt-0.5 text-[10px] text-gray-400">
                MedPuls Account
              </p>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50 ${
            isCollapsed && !mobile ? "justify-center" : ""
          }`}
          title={isCollapsed && !mobile ? "Log out" : ""}
        >
          <LogOut className="h-5 w-5 shrink-0" />
          {(!isCollapsed || mobile) && (
            <span>{isLoggingOut ? "Logging out..." : "Log Out"}</span>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Desktop Sidebar */}
      <aside
        className={`relative z-30 hidden h-screen shrink-0 border-r border-gray-100 bg-white transition-all duration-300 ease-in-out lg:block ${
          isCollapsed ? "w-[76px]" : "w-[280px]"
        }`}
      >
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close sidebar overlay"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-gray-950/40 backdrop-blur-[2px]"
          />

          <aside className="absolute inset-y-0 left-0 w-[290px] max-w-[85vw] shadow-2xl">
            <SidebarContent mobile />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Mobile Topbar */}
        <header className="z-20 flex h-[64px] shrink-0 items-center justify-between border-b border-gray-100 bg-white px-4 lg:hidden">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-xl p-2 text-gray-600 transition hover:bg-emerald-50 hover:text-emerald-700"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-green-700">
                <Activity className="h-5 w-5 text-white" />
              </div>

              <span className="text-lg font-extrabold tracking-tight text-gray-900">
                Med<span className="text-emerald-600">Puls</span>
              </span>
            </div>
          </div>

          <div className="flex max-w-[45%] items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
            <span className="truncate text-xs font-medium text-emerald-700">
              {activeItem?.label || "Dashboard"}
            </span>
          </div>
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto bg-gradient-to-b from-slate-50 to-white">
          {children}
        </main>
      </div>
    </div>
  );
}
