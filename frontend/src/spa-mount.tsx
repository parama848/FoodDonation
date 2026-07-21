import { useEffect, useState } from "react";

// TanStack Start's route components hand every URL off to our plain-React SPA
// (BrowserRouter + react-router-dom) rendered client-side only. This avoids
// SSR/hydration issues from react-router-dom's use of window and lets the
// whole app live in JSX under src/App.jsx as specified.
export function SpaMount() {
  const [App, setApp] = useState<null | React.ComponentType>(null);

  useEffect(() => {
    let mounted = true;
    import("./App.jsx").then((mod) => {
      if (mounted) setApp(() => mod.default);
    });
    return () => {
      mounted = false;
    };
  }, []);

  if (!App) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] dark:bg-[#0F172A]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#2563EB] border-t-transparent" />
      </div>
    );
  }
  return <App />;
}
