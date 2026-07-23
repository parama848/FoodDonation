// // import { useState } from "react";
// // import { Link, NavLink } from "react-router-dom";
// // import {
// //   Menu,
// //   X,
// //   Bell,
// //   User,
// //   LogOut,
// // } from "lucide-react";

// // import Logo from "../common/Logo";
// // import ThemeToggle from "../common/ThemeToggle";

// // import { useAuth } from "../../context/AuthContext";

// // const publicLinks = [
// //   {
// //     to: "/",
// //     label: "Home",
// //     end: true,
// //   },
// //   {
// //     to: "/about",
// //     label: "About",
// //   },
// //   {
// //     to: "/contact",
// //     label: "Contact",
// //   },
// // ];

// // const rolePaths = {
// //   donor: {
// //     profile: "/donor/profile",
// //     notifications:
// //       "/donor/notifications",
// //   },

// //   foundation: {
// //     profile:
// //       "/foundation/profile",

// //     notifications:
// //       "/foundation/notifications",
// //   },

// //   admin: {
// //     profile: "/admin/profile",

// //     notifications:
// //       "/admin/notifications",
// //   },
// // };

// // export default function Navbar() {
// //   const [open, setOpen] =
// //     useState(false);

// //   const { user, logout } =
// //     useAuth();

// //   const userPaths =
// //     rolePaths[user?.role] || {};

// //   const profilePath =
// //     userPaths.profile ||
// //     "/login";

// //   const notificationPath =
// //     userPaths.notifications ||
// //     "/login";

// //   const handleLogout =
// //     async () => {
// //       setOpen(false);

// //       await logout();
// //     };

// //   const navClass = ({
// //     isActive,
// //   }) =>
// //     `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
// //       isActive
// //         ? "text-[#111827] dark:text-white"
// //         : "text-[#6B7280] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:text-white"
// //     }`;

// //   return (
// //     <header className="sticky top-0 z-30 border-b border-[#E5E7EB]/80 bg-white/80 backdrop-blur-md dark:border-[#334155]/80 dark:bg-[#0F172A]/80">
// //       <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
// //         {/* Left Side */}

// //         <div className="flex items-center gap-4">
// //           <Logo />

// //           {!user && (
// //             <nav className="hidden lg:flex items-center gap-1">
// //               {publicLinks.map(
// //                 (link) => (
// //                   <NavLink
// //                     key={link.to}
// //                     to={link.to}
// //                     end={link.end}
// //                     className={
// //                       navClass
// //                     }
// //                   >
// //                     {link.label}
// //                   </NavLink>
// //                 )
// //               )}
// //             </nav>
// //           )}
// //         </div>

// //         {/* Right Side */}

// //         <div className="flex items-center gap-2">
// //           {/* Theme Toggle */}

// //           <div className="shrink-0">
// //             <ThemeToggle />
// //           </div>

// //           {user ? (
// //             <>
// //               {/* Notification */}

// //               <Link
// //                 to={
// //                   notificationPath
// //                 }
// //                 className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] text-[#6B7280] transition hover:bg-[#F1F5F9] hover:text-[#111827] dark:border-[#334155] dark:text-[#94A3B8] dark:hover:bg-[#1E293B] dark:hover:text-white"
// //               >
// //                 <Bell className="h-5 w-5" />
// //               </Link>

// //               {/* Profile */}

// //               <Link
// //                 to={profilePath}
// //                 className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] text-[#6B7280] transition hover:bg-[#F1F5F9] hover:text-[#111827] dark:border-[#334155] dark:text-[#94A3B8] dark:hover:bg-[#1E293B] dark:hover:text-white"
// //               >
// //                 <User className="h-5 w-5" />
// //               </Link>

// //               {/* Desktop Logout */}

// //               <button
// //                 onClick={
// //                   handleLogout
// //                 }
// //                 className="hidden md:flex h-10 w-10 items-center justify-center rounded-xl border border-red-200 text-red-500 transition hover:bg-red-50 dark:border-red-800 dark:hover:bg-red-900/20"
// //               >
// //                 <LogOut className="h-5 w-5" />
// //               </button>
// //             </>
// //           ) : (
// //             <>
// //               {/* Sign In */}

// //               <Link
// //                 to="/login"
// //                 className="rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm font-medium whitespace-nowrap text-[#111827] transition hover:bg-[#F1F5F9] dark:border-[#334155] dark:text-white dark:hover:bg-[#1E293B]"
// //               >
// //                 Sign in
// //               </Link>

// //               {/* Sign Up */}

// //               <Link
// //                 to="/register"
// //                 className="rounded-lg bg-[#2563EB] px-3 py-2 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-[#1D4ED8]"
// //               >
// //                 Sign up
// //               </Link>
// //             </>
// //           )}

// //           {/* Mobile Menu Button */}

// //           <button
// //             onClick={() =>
// //               setOpen(
// //                 (prev) =>
// //                   !prev
// //               )
// //             }
// //             className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] text-[#111827] md:hidden dark:border-[#334155] dark:text-white"
// //           >
// //             {open ? (
// //               <X className="h-5 w-5" />
// //             ) : (
// //               <Menu className="h-5 w-5" />
// //             )}
// //           </button>
// //         </div>
// //       </div>

// //       {/* Mobile Menu */}

// //       {open && (
// //         <div className="border-t border-[#E5E7EB] bg-white px-4 py-4 dark:border-[#334155] dark:bg-[#0F172A] md:hidden">
// //           <div className="flex flex-col gap-2">
// //             {!user &&
// //               publicLinks.map(
// //                 (link) => (
// //                   <NavLink
// //                     key={link.to}
// //                     to={link.to}
// //                     end={link.end}
// //                     onClick={() =>
// //                       setOpen(
// //                         false
// //                       )
// //                     }
// //                     className={({
// //                       isActive,
// //                     }) =>
// //                       `rounded-lg px-3 py-2 text-sm font-medium transition ${
// //                         isActive
// //                           ? "bg-[#F1F5F9] text-[#111827] dark:bg-[#1E293B] dark:text-white"
// //                           : "text-[#6B7280] dark:text-[#94A3B8]"
// //                       }`
// //                     }
// //                   >
// //                     {link.label}
// //                   </NavLink>
// //                 )
// //               )}

// //             {user && (
// //               <>
// //                 <Link
// //                   to={
// //                     notificationPath
// //                   }
// //                   onClick={() =>
// //                     setOpen(
// //                       false
// //                     )
// //                   }
// //                   className="rounded-lg border border-[#E5E7EB] px-4 py-2 text-center dark:border-[#334155]"
// //                 >
// //                   Notifications
// //                 </Link>

// //                 <Link
// //                   to={
// //                     profilePath
// //                   }
// //                   onClick={() =>
// //                     setOpen(
// //                       false
// //                     )
// //                   }
// //                   className="rounded-lg border border-[#E5E7EB] px-4 py-2 text-center dark:border-[#334155]"
// //                 >
// //                   Profile
// //                 </Link>

// //                 <button
// //                   onClick={
// //                     handleLogout
// //                   }
// //                   className="rounded-lg bg-red-500 px-4 py-2 text-white"
// //                 >
// //                   Logout
// //                 </button>
// //               </>
// //             )}
// //           </div>
// //         </div>
// //       )}
// //     </header>
// //   );
// // }

// import { useEffect, useRef, useState } from "react";
// import { Link, NavLink } from "react-router-dom";
// import {
//   Bell,
//   ChevronDown,
//   LogOut,
//   Menu,
//   User,
//   X,
// } from "lucide-react";

// import Logo from "../common/Logo";
// import ThemeToggle from "../common/ThemeToggle";

// import { useAuth } from "../../context/AuthContext";

// const publicLinks = [
//   {
//     to: "/",
//     label: "Home",
//     end: true,
//   },
//   {
//     to: "/about",
//     label: "About",
//   },
//   {
//     to: "/contact",
//     label: "Contact",
//   },
// ];

// const rolePaths = {
//   donor: {
//     profile: "/donor/profile",
//     notifications:
//       "/donor/notifications",
//   },

//   foundation: {
//     profile:
//       "/foundation/profile",

//     notifications:
//       "/foundation/notifications",
//   },

//   admin: {
//     profile: "/admin/profile",

//     notifications:
//       "/admin/notifications",
//   },
// };

// export default function Navbar() {
//   const { user, logout } =
//     useAuth();

//   const menuRef =
//     useRef(null);

//   const [menuOpen, setMenuOpen] =
//     useState(false);

//   const [mobileOpen, setMobileOpen] =
//     useState(false);

//   const userPaths =
//     rolePaths[user?.role] || {};

//   const profilePath =
//     userPaths.profile ||
//     "/login";

//   const notificationPath =
//     userPaths.notifications ||
//     "/login";

//   useEffect(() => {
//     function handleClickOutside(
//       event
//     ) {
//       if (
//         menuRef.current &&
//         !menuRef.current.contains(
//           event.target
//         )
//       ) {
//         setMenuOpen(false);
//       }
//     }

//     document.addEventListener(
//       "mousedown",
//       handleClickOutside
//     );

//     return () => {
//       document.removeEventListener(
//         "mousedown",
//         handleClickOutside
//       );
//     };
//   }, []);

//   const handleLogout =
//     async () => {
//       setMenuOpen(false);
//       setMobileOpen(false);

//       await logout();
//     };

//   const navClass = ({
//     isActive,
//   }) =>
//     `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
//       isActive
//         ? "text-[#111827] dark:text-white"
//         : "text-[#6B7280] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:text-white"
//     }`;

//   return (
//     <header className="sticky top-0 z-30 border-b border-[#E5E7EB]/80 bg-white/90 backdrop-blur-md dark:border-[#334155]/80 dark:bg-[#0F172A]/90">
//       <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
//         {/* Left */}

//         <div className="flex min-w-0 items-center gap-3">
//           <div className="min-w-0">
//             <Logo />
//           </div>

//           {!user && (
//             <nav className="hidden items-center gap-1 lg:flex">
//               {publicLinks.map(
//                 (link) => (
//                   <NavLink
//                     key={link.to}
//                     to={link.to}
//                     end={link.end}
//                     className={
//                       navClass
//                     }
//                   >
//                     {link.label}
//                   </NavLink>
//                 )
//               )}
//             </nav>
//           )}
//         </div>

//         {/* Right */}

//         <div className="flex shrink-0 items-center gap-2">
//           <ThemeToggle />

//           {user ? (
//             <>
//               {/* Notification */}

//               <Link
//                 to={
//                   notificationPath
//                 }
//                 className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] text-[#6B7280] transition hover:bg-[#F1F5F9] hover:text-[#111827] dark:border-[#334155] dark:text-[#94A3B8] dark:hover:bg-[#1E293B] dark:hover:text-white"
//               >
//                 <Bell className="h-5 w-5" />
//               </Link>

//               {/* Desktop profile */}

//               <div
//                 ref={menuRef}
//                 className="relative hidden md:block"
//               >
//                 <button
//                   onClick={() =>
//                     setMenuOpen(
//                       (
//                         prev
//                       ) => !prev
//                     )
//                   }
//                   className="flex items-center gap-2 rounded-xl border border-[#E5E7EB] px-2 py-1.5 transition hover:bg-[#F1F5F9] dark:border-[#334155] dark:hover:bg-[#1E293B]"
//                 >
//                   <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2563EB] text-sm font-bold text-white">
//                     {(
//                       user?.name ||
//                       user?.organizationName ||
//                       "U"
//                     )
//                       .charAt(
//                         0
//                       )
//                       .toUpperCase()}
//                   </span>

//                   <ChevronDown className="h-4 w-4 text-[#6B7280]" />
//                 </button>

//                 {menuOpen && (
//                   <div className="absolute right-0 top-14 z-50 w-52 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-xl dark:border-[#334155] dark:bg-[#0F172A]">
//                     <Link
//                       to={
//                         profilePath
//                       }
//                       onClick={() =>
//                         setMenuOpen(
//                           false
//                         )
//                       }
//                       className="flex items-center gap-3 px-4 py-3 text-sm text-[#111827] hover:bg-[#F1F5F9] dark:text-white dark:hover:bg-[#1E293B]"
//                     >
//                       <User className="h-4 w-4" />
//                       Profile
//                     </Link>

//                     <button
//                       onClick={
//                         handleLogout
//                       }
//                       className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
//                     >
//                       <LogOut className="h-4 w-4" />
//                       Sign out
//                     </button>
//                   </div>
//                 )}
//               </div>

//               {/* Mobile menu */}

//               <div
//                 ref={menuRef}
//                 className="relative md:hidden"
//               >
//                 <button
//                   onClick={() =>
//                     setMobileOpen(
//                       (
//                         prev
//                       ) => !prev
//                     )
//                   }
//                   className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] text-[#111827] dark:border-[#334155] dark:text-white"
//                 >
//                   {mobileOpen ? (
//                     <X className="h-5 w-5" />
//                   ) : (
//                     <Menu className="h-5 w-5" />
//                   )}
//                 </button>

//                 {mobileOpen && (
//                   <div className="absolute right-0 top-14 z-50 w-56 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-xl dark:border-[#334155] dark:bg-[#0F172A]">
//                     <Link
//                       to={
//                         profilePath
//                       }
//                       onClick={() =>
//                         setMobileOpen(
//                           false
//                         )
//                       }
//                       className="flex items-center gap-3 px-4 py-3 text-sm text-[#111827] hover:bg-[#F1F5F9] dark:text-white dark:hover:bg-[#1E293B]"
//                     >
//                       <User className="h-4 w-4" />
//                       Profile
//                     </Link>

//                     <button
//                       onClick={
//                         handleLogout
//                       }
//                       className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
//                     >
//                       <LogOut className="h-4 w-4" />
//                       Sign out
//                     </button>
//                   </div>
//                 )}
//               </div>
//             </>
//           ) : (
//             <>
//               <Link
//                 to="/login"
//                 className="rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm font-medium whitespace-nowrap text-[#111827] transition hover:bg-[#F1F5F9] dark:border-[#334155] dark:text-white dark:hover:bg-[#1E293B]"
//               >
//                 Sign in
//               </Link>

//               <Link
//                 to="/register"
//                 className="rounded-lg bg-[#2563EB] px-3 py-2 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-[#1D4ED8]"
//               >
//                 Sign up
//               </Link>
//             </>
//           )}
//         </div>
//       </div>

//       {/* Public mobile menu */}

//       {!user &&
//         mobileOpen && (
//           <div className="border-t border-[#E5E7EB] bg-white px-4 py-4 dark:border-[#334155] dark:bg-[#0F172A] md:hidden">
//             <div className="flex flex-col gap-2">
//               {publicLinks.map(
//                 (link) => (
//                   <NavLink
//                     key={link.to}
//                     to={link.to}
//                     end={link.end}
//                     onClick={() =>
//                       setMobileOpen(
//                         false
//                       )
//                     }
//                     className={({
//                       isActive,
//                     }) =>
//                       `rounded-lg px-3 py-2 text-sm font-medium ${
//                         isActive
//                           ? "bg-[#F1F5F9] text-[#111827] dark:bg-[#1E293B] dark:text-white"
//                           : "text-[#6B7280] dark:text-[#94A3B8]"
//                       }`
//                     }
//                   >
//                     {link.label}
//                   </NavLink>
//                 )
//               )}
//             </div>
//           </div>
//         )}
//     </header>
//   );
// }

import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Bell,
  ChevronDown,
  LogOut,
  Menu,
  User,
} from "lucide-react";

import Logo from "../common/Logo";
import ThemeToggle from "../common/ThemeToggle";

import { useAuth } from "../../context/AuthContext";

const publicLinks = [
  {
    to: "/",
    label: "Home",
    end: true,
  },
  {
    to: "/about",
    label: "About",
  },
  {
    to: "/contact",
    label: "Contact",
  },
];

const rolePaths = {
  donor: {
    profile: "/donor/profile",
    notifications: "/donor/notifications",
  },

  foundation: {
    profile: "/foundation/profile",
    notifications: "/foundation/notifications",
  },

  admin: {
    profile: "/admin/profile",
    notifications: "/admin/notifications",
  },
};

export default function Navbar({ onOpenSidebar }) {
  const { user, logout } = useAuth();

  const menuRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);

  const [mobileOpen, setMobileOpen] = useState(false);

  const userPaths = rolePaths[user?.role] || {};

  const profilePath = userPaths.profile || "/login";

  const notificationPath =
    userPaths.notifications || "/login";

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    }

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  const handleLogout = async () => {
    setMenuOpen(false);
    setMobileOpen(false);

    await logout();
  };

  const navClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? "text-[#111827] dark:text-white"
        : "text-[#6B7280] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5E7EB]/80 bg-white/90 backdrop-blur-md dark:border-[#334155]/80 dark:bg-[#0F172A]/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Left */}

        <div className="flex min-w-0 items-center gap-3">
          {/* Hamburger on left side */}

          {user && (
            <button
              onClick={onOpenSidebar}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] text-[#111827] transition hover:bg-[#F1F5F9] md:hidden dark:border-[#334155] dark:text-white dark:hover:bg-[#1E293B]"
            >
              <Menu className="h-5 w-5" />
            </button>
          )}

          <div className="min-w-0">
            <Logo />
          </div>

          {!user && (
            <nav className="hidden items-center gap-1 lg:flex">
              {publicLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={navClass}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          )}
        </div>

        {/* Right */}

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />

          {user ? (
            <>
              {/* Notifications */}

              <Link
                to={notificationPath}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] text-[#6B7280] transition hover:bg-[#F1F5F9] hover:text-[#111827] dark:border-[#334155] dark:text-[#94A3B8] dark:hover:bg-[#1E293B] dark:hover:text-white"
              >
                <Bell className="h-5 w-5" />
              </Link>

              {/* Desktop Profile */}

              {/* Profile */}

<div
  ref={menuRef}
  className="relative"
>
  <button
    onClick={() =>
      setMenuOpen((prev) => !prev)
    }
    className="flex h-10 items-center gap-2 rounded-xl border border-[#E5E7EB] px-2 py-1.5 transition hover:bg-[#F1F5F9] dark:border-[#334155] dark:hover:bg-[#1E293B]"
  >
    {user?.profileImage?.url ? (
      <img
        src={user.profileImage.url}
        alt={
          user?.name ||
          user?.organizationName ||
          "Profile"
        }
        className="h-8 w-8 rounded-full object-cover"
      />
    ) : (
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2563EB] text-sm font-bold text-white">
        {(
          user?.name ||
          user?.organizationName ||
          "U"
        )
          .charAt(0)
          .toUpperCase()}
      </span>
    )}

    <span className="hidden max-w-[120px] truncate text-sm text-[#111827] dark:text-white md:block">
      {user?.name ||
        user?.organizationName ||
        "Account"}
    </span>

    <ChevronDown className="h-4 w-4 text-[#6B7280]" />
  </button>

  {menuOpen && (
    <div className="absolute right-0 top-14 z-50 w-52 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-xl dark:border-[#334155] dark:bg-[#0F172A]">
      <Link
        to={profilePath}
        onClick={() =>
          setMenuOpen(false)
        }
        className="flex items-center gap-3 px-4 py-3 text-sm text-[#111827] hover:bg-[#F1F5F9] dark:text-white dark:hover:bg-[#1E293B]"
      >
        <User className="h-4 w-4" />
        Profile
      </Link>

      <button
        onClick={handleLogout}
        className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
      >
        <LogOut className="h-4 w-4" />
        Sign out
      </button>
    </div>
  )}
</div>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm font-medium whitespace-nowrap text-[#111827] transition hover:bg-[#F1F5F9] dark:border-[#334155] dark:text-white dark:hover:bg-[#1E293B]"
              >
                Sign in
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-[#2563EB] px-3 py-2 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-[#1D4ED8]"
              >
                Sign up
              </Link>

              <button
                onClick={() =>
                  setMobileOpen((prev) => !prev)
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] text-[#111827] md:hidden dark:border-[#334155] dark:text-white"
              >
                <Menu className="h-5 w-5" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Public Mobile Menu */}

      {!user && mobileOpen && (
        <div className="border-t border-[#E5E7EB] bg-white px-4 py-4 dark:border-[#334155] dark:bg-[#0F172A] md:hidden">
          <div className="flex flex-col gap-2">
            {publicLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() =>
                  setMobileOpen(false)
                }
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive
                      ? "bg-[#F1F5F9] text-[#111827] dark:bg-[#1E293B] dark:text-white"
                      : "text-[#6B7280] dark:text-[#94A3B8]"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}