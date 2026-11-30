import React, { useState, useEffect } from 'react';
import HeaderNav from './components/HeaderNav';
import AdminDashboard from './components/AdminDashboard';
import OperatorDashboard from './components/OperatorDashboard';
import CustomerDashboard from './components/CustomerDashboard';
import ShipmentsDirectoryView from './components/ShipmentsDirectoryView';
import LiveTrackingMapView from './components/LiveTrackingMapView';
import ExceptionCenterView from './components/ExceptionCenterView';
import MasterDataAndAuditView from './components/MasterDataAndAuditView';
import TechReferencePortal from './components/TechReferencePortal';
import ShipmentItemsModal from './components/ShipmentItemsModal';
import NewShipmentModal from './components/NewShipmentModal';
import PaymentModal from './components/PaymentModal';
import LoginView from './components/LoginView';
import { 
  GROUP_C_SHIPMENTS, 
  GROUP_C_CARRIERS, 
  GROUP_C_AUDIT_LOGS 
} from './data/groupCData';
import { 
  DEFAULT_USERS, 
  getActiveSession, 
  setActiveSession 
} from './data/authUsers';
import { Ship, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function App() {
  // Authentication State with LocalStorage Session Persistence
  const [authUser, setAuthUser] = useState(() => getActiveSession());
  const [currentUserRole, setCurrentUserRole] = useState(() => {
    const session = getActiveSession();
    return session?.role || 'operator';
  });

  // Visual Theme State (Default: 'light' / Clean White Background as requested)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('cargotrace_theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.className = theme === 'light' ? 'theme-light light' : 'theme-dark dark';
    document.body.className = theme === 'light' ? 'theme-light light' : 'theme-dark dark';
  }, [theme]);

  const handleToggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('cargotrace_theme', nextTheme);
  };

  const [activeView, setActiveView] = useState('dashboard'); // 'dashboard', 'shipments', 'tracking', 'exceptions', 'master', 'audit', 'tech-spec'
  const [currency, setCurrency] = useState('AUD'); // 'AUD', 'IDR', 'SGD', 'USD' (Multi-currency for Group C)
  const [searchQuery, setSearchQuery] = useState('');

  // Core Data States initialized with Group C (Southeast Asia → Australia)
  const [shipments, setShipments] = useState(GROUP_C_SHIPMENTS);
  const [carriers, setCarriers] = useState(GROUP_C_CARRIERS);
  const [auditLogs, setAuditLogs] = useState(GROUP_C_AUDIT_LOGS);
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'EXCEPTION', title: 'DAFF Biosecurity Hold', msg: 'MV Ever Given (TRC-2026-P771) requires AFAS timber certificate re-verification prior to Melbourne berth.', time: '2h ago', read: false },
    { id: 2, type: 'STATUS', title: 'Swanson Dock Arrival Scheduled', msg: 'Vessel entered Victorian coastal waters on heading 142° SE at 19.4 knots.', time: '4h ago', read: false },
    { id: 3, type: 'CLEARANCE', title: 'Phytosanitary Clearance Complete', msg: 'Consignment TRC-2026-D990 cleared Australian quarantine inspection.', time: '1d ago', read: true }
  ]);

  // Modals
  const [selectedShipmentForItems, setSelectedShipmentForItems] = useState(null);
  const [isNewShipmentModalOpen, setIsNewShipmentModalOpen] = useState(false);
  const [selectedShipmentForPayment, setSelectedShipmentForPayment] = useState(null);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg, type = 'info') => {
    setToastMessage({ msg, type });
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Login Handler
  const handleLoginSuccess = (user, rememberMe = true) => {
    setAuthUser(user);
    setCurrentUserRole(user.role);
    if (rememberMe) {
      setActiveSession(user);
    }

    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const newLog = {
      id: Date.now(),
      user: user.name,
      role: user.role === 'admin' ? 'Administrator' : user.role === 'operator' ? 'Logistics Operator' : 'Corporate Consignee',
      action: 'USER_LOGIN',
      model: 'UserSession',
      model_id: user.email,
      old_val: 'OFFLINE',
      new_val: `AUTHENTICATED (Sanctum Token #${user.token ? user.token.substring(0, 8) : 'ACTIVE'})`,
      ip: '192.168.1.103',
      time: nowStr
    };
    setAuditLogs((prev) => [newLog, ...prev]);

    showToast(`Autentikasi berhasil! Selamat datang, ${user.name} (${user.role.toUpperCase()})`, 'success');
  };

  // Logout Handler
  const handleLogout = () => {
    const prev = authUser;
    setActiveSession(null);
    setAuthUser(null);

    if (prev) {
      const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 19);
      const newLog = {
        id: Date.now(),
        user: prev.name,
        role: prev.role === 'admin' ? 'Administrator' : prev.role === 'operator' ? 'Logistics Operator' : 'Corporate Consignee',
        action: 'USER_LOGOUT',
        model: 'UserSession',
        model_id: prev.email,
        old_val: 'AUTHENTICATED',
        new_val: 'REVOKED (Session Cleared)',
        ip: '192.168.1.103',
        time: nowStr
      };
      setAuditLogs((prevLogs) => [newLog, ...prevLogs]);
    }

    showToast('Sesi ditutup. Anda telah berhasil keluar (Logout).', 'info');
  };

  // Switch role persona handler from HeaderNav dropdown
  const handleSwitchUserRole = (newRole) => {
    const targetUser = DEFAULT_USERS.find(u => u.role === newRole) || {
      ...authUser,
      role: newRole,
      name: newRole === 'admin' ? 'Captain Alexander Hart' : newRole === 'operator' ? 'Sarah Jenkins' : 'Bambang Wijaya'
    };
    setAuthUser(targetUser);
    setCurrentUserRole(newRole);
    setActiveSession(targetUser);

    if (activeView === 'audit' && newRole !== 'admin') {
      setActiveView('dashboard');
    }

    showToast(`Beralih ke persona: ${targetUser.name} (${newRole.toUpperCase()})`, 'info');
  };

  // Advance Shipment Status with Business Rules Validation (Slide 06)
  const handleAdvanceStatus = (shipmentId) => {
    const target = shipments.find((s) => s.id === shipmentId);
    if (!target) return;

    const statusOrder = ['CREATED', 'BOOKED', 'PICKED_UP', 'IN_TRANSIT', 'DELIVERED'];
    const curIdx = statusOrder.indexOf(target.status);

    if (curIdx === -1 || curIdx >= statusOrder.length - 1) {
      showToast('Status DELIVERED is terminal! Cannot advance further according to Finite State Machine business rules.', 'error');
      return;
    }

    const nextStatus = statusOrder[curIdx + 1];
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const actorName = authUser?.name || currentUserRole;

    const newEvent = {
      id: Date.now(),
      status: nextStatus,
      location: nextStatus === 'DELIVERED' ? target.destination.name : 'Port Phillip Pilot Station',
      coords: nextStatus === 'DELIVERED' ? target.destination.coords : [-38.2500, 144.6000],
      time: nowStr,
      desc: `Status transitioned to ${nextStatus} by ${actorName} via ShipmentService.`
    };

    const updatedShipments = shipments.map((s) => {
      if (s.id === shipmentId) {
        return {
          ...s,
          status: nextStatus,
          current_location: newEvent.location,
          tracking_events: [...s.tracking_events, newEvent]
        };
      }
      return s;
    });

    setShipments(updatedShipments);

    // Add Audit Log
    const newLog = {
      id: Date.now(),
      user: actorName,
      role: currentUserRole === 'admin' ? 'Administrator' : 'Logistics Operator',
      action: 'STATUS_TRANSITION',
      model: 'Shipment',
      model_id: target.shipment_number,
      old_val: target.status,
      new_val: nextStatus,
      ip: '192.168.1.103',
      time: nowStr
    };
    setAuditLogs([newLog, ...auditLogs]);

    showToast(`Status updated successfully: ${target.status} ➔ ${nextStatus}`, 'success');
  };

  // Update Exception Status (OPEN -> INVESTIGATING -> RESOLVED) (Slide 08)
  const handleUpdateExceptionStatus = (shipmentId, exId) => {
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 19);

    const updated = shipments.map((s) => {
      if (s.id === shipmentId) {
        const nextExs = (s.exceptions || []).map((ex) => {
          if (ex.id === exId) {
            const nextSt = ex.status === 'OPEN' ? 'INVESTIGATING' : ex.status === 'INVESTIGATING' ? 'RESOLVED' : 'OPEN';
            return { ...ex, status: nextSt, resolved_at: nextSt === 'RESOLVED' ? nowStr : null };
          }
          return ex;
        });
        return { ...s, exceptions: nextExs };
      }
      return s;
    });

    setShipments(updated);
    showToast('Exception ticket workflow status updated.', 'success');
  };

  // Add Exception
  const handleAddException = (shipmentId, exData) => {
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const newEx = {
      id: Date.now(),
      type: exData.type,
      severity: exData.severity,
      status: 'OPEN',
      detected_at: nowStr,
      desc: exData.desc
    };

    const updated = shipments.map((s) => {
      if (s.id === shipmentId) {
        return {
          ...s,
          is_delayed: true,
          delay_severity: exData.severity === 'CRITICAL' ? 'HIGH' : exData.severity,
          exceptions: [newEx, ...(s.exceptions || [])]
        };
      }
      return s;
    });

    setShipments(updated);

    const newNotif = {
      id: Date.now(),
      type: 'EXCEPTION',
      title: `${exData.type} Disruption`,
      msg: exData.desc,
      time: 'Just now',
      read: false
    };
    setNotifications([newNotif, ...notifications]);

    showToast(`Exception ${exData.type} registered. Delay flag triggered!`, 'error');
  };

  // Create Shipment
  const handleCreateShipment = (newShipment) => {
    setShipments([newShipment, ...shipments]);

    const newLog = {
      id: Date.now(),
      user: authUser?.name || currentUserRole,
      role: currentUserRole === 'admin' ? 'Administrator' : 'Logistics Operator',
      action: 'CREATE_SHIPMENT',
      model: 'Shipment',
      model_id: newShipment.shipment_number,
      old_val: '-',
      new_val: `${newShipment.status} (Payment: ${newShipment.financials?.paymentStatus || 'PENDING'})`,
      ip: '192.168.1.103',
      time: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    setAuditLogs([newLog, ...auditLogs]);

    showToast(`Konsinyasi ${newShipment.shipment_number} berhasil didaftarkan dalam status ${newShipment.status}!`, 'success');
  };

  // Handle Freight Payment Processing
  const handleProcessPayment = (shipmentId, paymentDetails) => {
    const target = shipments.find(s => s.id === shipmentId);
    if (!target) return;

    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 19);

    const updatedShipments = shipments.map((s) => {
      if (s.id === shipmentId) {
        return {
          ...s,
          financials: {
            ...(s.financials || {}),
            paymentStatus: 'PAID',
            paidAt: nowStr,
            paymentMethod: paymentDetails.method,
            invoiceNumber: paymentDetails.invoiceNumber
          }
        };
      }
      return s;
    });

    setShipments(updatedShipments);

    // Add to Forensic Audit Log
    const newLog = {
      id: Date.now(),
      user: authUser?.name || currentUserRole,
      role: currentUserRole === 'admin' ? 'Administrator' : currentUserRole === 'operator' ? 'Logistics Operator' : 'Corporate Consignee',
      action: 'PAYMENT_SETTLED',
      model: 'ShipmentInvoice',
      model_id: paymentDetails.invoiceNumber,
      old_val: 'PENDING',
      new_val: `PAID (${paymentDetails.settledAmount} via ${paymentDetails.method.toUpperCase()})`,
      ip: '192.168.1.103',
      time: nowStr
    };
    setAuditLogs([newLog, ...auditLogs]);

    // Push in-app notification
    const newNotif = {
      id: Date.now(),
      type: 'CLEARANCE',
      title: 'Freight Settlement Confirmed',
      msg: `Payment of ${paymentDetails.settledAmount} settled for ${target.shipment_number}. Port discharge permit released.`,
      time: 'Just now',
      read: false
    };
    setNotifications([newNotif, ...notifications]);

    showToast(`Pembayaran tagihan ${paymentDetails.invoiceNumber} berhasil! Kwitansi resmi diterbitkan.`, 'success');
  };

  // If user is not authenticated, render Login Screen
  if (!authUser) {
    return (
      <div className={`min-h-screen ${theme === 'light' ? 'theme-light bg-slate-50 text-slate-900' : 'theme-dark bg-slate-950 text-slate-100'}`}>
        {toastMessage && (
          <div className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl shadow-2xl text-xs font-semibold flex items-center gap-2 border animate-in slide-in-from-bottom duration-200 ${
            toastMessage.type === 'error' ? 'bg-red-950/95 text-red-200 border-red-800' :
            toastMessage.type === 'success' ? 'bg-emerald-950/95 text-emerald-200 border-emerald-800' :
            'bg-cyan-950/95 text-cyan-200 border-cyan-800'
          }`}>
            {toastMessage.type === 'error' ? <AlertTriangle className="w-4 h-4 text-red-400" /> : <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
            <span>{toastMessage.msg}</span>
          </div>
        )}
        <LoginView 
          onLoginSuccess={handleLoginSuccess}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex flex-col font-sans selection:bg-cyan-600 selection:text-white ${
      theme === 'light' ? 'theme-light bg-slate-50 text-slate-900' : 'theme-dark bg-slate-950 text-slate-100'
    }`}>
      
      {/* Toast Feedback */}
      {toastMessage && (
        <div className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl shadow-2xl text-xs font-semibold flex items-center gap-2 border animate-in slide-in-from-bottom duration-200 ${
          toastMessage.type === 'error' ? 'bg-red-950/95 text-red-200 border-red-800' :
          toastMessage.type === 'success' ? 'bg-emerald-950/95 text-emerald-200 border-emerald-800' :
          'bg-cyan-950/95 text-cyan-200 border-cyan-800'
        }`}>
          {toastMessage.type === 'error' ? <AlertTriangle className="w-4 h-4 text-red-400" /> : <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
          <span>{toastMessage.msg}</span>
        </div>
      )}

      {/* Main Top Header with User Profile, Role Switcher & Multi-Currency */}
      <HeaderNav
        activeView={activeView}
        setActiveView={setActiveView}
        currentUserRole={currentUserRole}
        setCurrentUserRole={setCurrentUserRole}
        currentUser={authUser}
        onLogout={handleLogout}
        onSwitchUserRole={handleSwitchUserRole}
        currency={currency}
        setCurrency={setCurrency}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenNewShipmentModal={() => setIsNewShipmentModalOpen(true)}
        notifications={notifications}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Application Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        {/* VIEW 1: Role-Differentiated Dashboards (Each Role has a Distinct Dashboard!) */}
        {activeView === 'dashboard' && (
          <>
            {currentUserRole === 'admin' && (
              <AdminDashboard
                shipments={shipments}
                carriers={carriers}
                auditLogs={auditLogs}
                currency={currency}
                currentUser={authUser}
                onOpenShipments={() => setActiveView('shipments')}
                onOpenTechSpecs={() => setActiveView('tech-spec')}
              />
            )}

            {currentUserRole === 'operator' && (
              <OperatorDashboard
                shipments={shipments}
                currentUser={authUser}
                onOpenTracking={(s) => setActiveView('tracking')}
                onOpenExceptions={() => setActiveView('exceptions')}
                onAdvanceStatus={handleAdvanceStatus}
                onOpenItemsModal={(s) => setSelectedShipmentForItems(s)}
              />
            )}

            {currentUserRole === 'customer' && (
              <CustomerDashboard
                shipments={shipments}
                currency={currency}
                currentUser={authUser}
                onOpenTracking={(s) => setActiveView('tracking')}
                onOpenItemsModal={(s) => setSelectedShipmentForItems(s)}
                onOpenPaymentModal={(s) => setSelectedShipmentForPayment(s)}
              />
            )}
          </>
        )}

        {/* VIEW 2: Shipments Directory */}
        {activeView === 'shipments' && (
          <ShipmentsDirectoryView
            shipments={shipments}
            currency={currency}
            onOpenTracking={() => setActiveView('tracking')}
            onOpenItemsModal={(s) => setSelectedShipmentForItems(s)}
            onOpenPaymentModal={(s) => setSelectedShipmentForPayment(s)}
            onAdvanceStatus={handleAdvanceStatus}
            currentUserRole={currentUserRole}
            onOpenNewShipmentModal={() => setIsNewShipmentModalOpen(true)}
          />
        )}

        {/* VIEW 3: Animated Live Vessel Radar on Leaflet Map */}
        {activeView === 'tracking' && (
          <LiveTrackingMapView
            currency={currency}
            onAdvanceStatus={handleAdvanceStatus}
            currentUserRole={currentUserRole}
          />
        )}

        {/* VIEW 4: Biosecurity & Exception Management Hub */}
        {activeView === 'exceptions' && (
          <ExceptionCenterView
            shipments={shipments}
            onUpdateExceptionStatus={handleUpdateExceptionStatus}
            onAddException={handleAddException}
            currentUserRole={currentUserRole}
          />
        )}

        {/* VIEW 5: Master Ports & Carriers */}
        {activeView === 'master' && (
          <MasterDataAndAuditView
            currentUserRole={currentUserRole}
            activeSubTab="carriers"
          />
        )}

        {/* VIEW 6: Forensic Audit Logs (Admin Only) */}
        {activeView === 'audit' && (
          <MasterDataAndAuditView
            currentUserRole={currentUserRole}
            activeSubTab="audit"
          />
        )}

        {/* VIEW 7: Technical Specifications & ERD Portal (Full Slide 01-25 Content) */}
        {activeView === 'tech-spec' && (
          <TechReferencePortal />
        )}

      </main>

      {/* Modals */}
      {selectedShipmentForItems && (
        <ShipmentItemsModal
          shipment={selectedShipmentForItems}
          onClose={() => setSelectedShipmentForItems(null)}
        />
      )}

      {isNewShipmentModalOpen && (
        <NewShipmentModal
          currency={currency}
          currentUser={authUser}
          onClose={() => setIsNewShipmentModalOpen(false)}
          onCreateShipment={handleCreateShipment}
        />
      )}

      {selectedShipmentForPayment && (
        <PaymentModal
          shipment={selectedShipmentForPayment}
          currency={currency}
          currentUser={authUser}
          onClose={() => setSelectedShipmentForPayment(null)}
          onProcessPayment={handleProcessPayment}
        />
      )}

      {/* Logistics SaaS Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-900/90 text-slate-400 py-6 px-4 sm:px-6 lg:px-8 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold">
              <Ship className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-white tracking-tight">CargoTrace Platform</span>
              <p className="text-[11px] text-slate-400">Southeast Asia ➔ Australia Maritime Trade Lane (Group C Corridor)</p>
            </div>
          </div>

          <div className="text-center md:text-right space-y-0.5">
            <p className="font-semibold text-slate-300">
              "Build it. Test it. Explain it."
            </p>
            <p className="text-[10px] text-slate-500 font-mono">
              Group C 24h Delay Threshold • Australian DAFF Biosecurity • Multi-Currency (AUD / IDR / SGD / USD)
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
}
