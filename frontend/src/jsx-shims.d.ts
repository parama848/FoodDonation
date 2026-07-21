// Silences TS when TanStack shell files reference our JSX-only app modules.
declare module "*.jsx";
declare module "@/App.jsx";
declare module "./App.jsx";