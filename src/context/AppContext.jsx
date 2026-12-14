import { createContext, useContext, useMemo, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [toast, setToast] = useState(null);
  const [preferredDepartment, setPreferredDepartment] = useState('General Medicine');
  const value = useMemo(() => ({
    toast,
    preferredDepartment,
    setPreferredDepartment,
    notify: message => setToast({ id: Date.now(), message }),
    dismissToast: () => setToast(null),
  }), [toast, preferredDepartment]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside AppProvider');
  return context;
};
