import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { RequireAuth, RequireRole } from '@/components/routing/Guards'
import { AgriIntelLayout } from './components/layout/AgriIntelLayout'
import { PrefecturePage } from './pages/PrefecturePage'
import { PrefectureSectorPage } from './pages/PrefectureSectorPage'
import { SettingsPage as AgriSettingsPage } from './pages/SettingsPage'
import { DashboardPage as AgriDashboardPage } from './pages/DashboardPage'


const LoginPage = lazy(() => import('@/pages/Login'))
const DashboardPage = lazy(() => import('@/pages/Dashboard'))
const UsersPage = lazy(() => import('@/pages/Users'))
const AlertsPage = lazy(() => import('@/pages/Alerts'))
const SettingsPage = lazy(() => import('@/pages/Settings'))
const PredictionsPage = lazy(() => import('@/pages/Predictions'))
const AcceuilPage = lazy(() => import('@/pages/Acceuil'))
const AnalyticsPage = lazy(() => import('@/pages/Analytics'))
const ChatbotPage = lazy(() => import('@/pages/Chatbot'))
const RegisterPage = lazy(() => import('@/pages/Register'))
const ForgotPasswordPage = lazy(() => import('@/pages/ForgotPassword'))
const NotFoundPage = lazy(() => import('@/pages/NotFound'))
const ProfilePage = lazy(() => import('@/pages/Profile'))
const HelpPage = lazy(() => import('@/pages/Help'))

// New pages
const CommunityPage = lazy(() => import('@/pages/Community'))
const FileManagerPage = lazy(() => import('@/pages/FileManager'))
const UserAdminPage = lazy(() => import('@/pages/UserAdmin'))
const NotificationsPage = lazy(() => import('@/pages/Notifications'))
const ReportsPage = lazy(() => import('@/pages/Reports'))
const APIKeysPage = lazy(() => import('@/pages/APIKeys'))
const SystemMonitoringPage = lazy(() => import('@/pages/SystemMonitoring'))
const DemoShowcasePage = lazy(() => import('@/pages/DemoShowcase'))

// Newly created pages
const DataImportPage = lazy(() => import('@/pages/DataImport'))
const DataExportPage = lazy(() => import('@/pages/DataExport'))
const WorkflowsPage = lazy(() => import('@/pages/Workflows'))
const SystemConfigurationPage = lazy(() => import('@/pages/SystemConfiguration'))
const WebSocketTestPage = lazy(() => import('@/pages/WebSocketTest'))
const GeolocationPage = lazy(() => import('@/pages/Geolocation'))
const TestMapPage = lazy(() => import('@/pages/TestMap'))
const SimpleGeolocationPage = lazy(() => import('@/pages/SimpleGeolocation'))
const MapTestPage = lazy(() => import('@/pages/MapTest'))
const MinimalGeolocationPage = lazy(() => import('@/pages/MinimalGeolocation'))
const TestGeolocationPage = lazy(() => import('@/pages/TestGeolocation'))
const TestSimpleMapPage = lazy(() => import('@/pages/TestSimpleMap'))
const MinimalGeolocationTestPage = lazy(() => import('@/pages/MinimalGeolocationTest'))
const TestGeolocationDemoPage = lazy(() => import('@/pages/TestGeolocationDemo'))
const MapTestDemoPage = lazy(() => import('@/pages/MapTestDemo'))
const SimpleMapTestPage = lazy(() => import('@/pages/SimpleMapTest'))

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="container-app py-8">Chargement…</div>}>
        <Routes>
          <Route path="/" element={<AcceuilPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/chatbot" element={<ChatbotPage />} />
          <Route path="/profile" element={<RequireAuth><ProfilePage /></RequireAuth>} />
          <Route path="/help" element={<RequireAuth><HelpPage /></RequireAuth>} />
          
          {/* Agri-Intel Pages */}
          <Route path="/agri-intel" element={<AgriIntelLayout><AgriDashboardPage /></AgriIntelLayout>} />
          <Route path="/agri-intel/region/:regionName/prefecture/:prefectureName" element={<AgriIntelLayout><PrefecturePage /></AgriIntelLayout>} />
          <Route path="/agri-intel/region/:regionName/prefecture/:prefectureName/sector/:sectorName" element={<AgriIntelLayout><PrefectureSectorPage /></AgriIntelLayout>} />
          <Route path="/agri-intel/settings" element={<AgriIntelLayout><AgriSettingsPage /></AgriIntelLayout>} />

          {/* Demo Showcase */}
          <Route path="/demo" element={<DemoShowcasePage />} />
          <Route path="/test-map" element={<TestMapPage />} />
          <Route path="/simple-geolocation" element={<SimpleGeolocationPage />} />
          <Route path="/map-test" element={<MapTestPage />} />
          <Route path="/minimal-geolocation" element={<MinimalGeolocationPage />} />
          <Route path="/test-geolocation" element={<TestGeolocationPage />} />
          <Route path="/test-simple-map" element={<TestSimpleMapPage />} />
          <Route path="/minimal-geolocation-test" element={<MinimalGeolocationTestPage />} />
          <Route path="/test-geolocation-demo" element={<TestGeolocationDemoPage />} />
          <Route path="/map-test-demo" element={<MapTestDemoPage />} />
          <Route path="/simple-map-test" element={<SimpleMapTestPage />} />

          {/* Demo routes - Real pages accessible without authentication */}
          <Route path="/demo/dashboard" element={<RequireAuth><DashboardPage /></RequireAuth>} />
          <Route path="/demo/users" element={<RequireAuth><RequireRole role={["admin","analyst"]}><UsersPage /></RequireRole></RequireAuth>} />
          <Route path="/demo/community" element={<RequireAuth><CommunityPage /></RequireAuth>} />
          <Route path="/demo/files" element={<RequireAuth><FileManagerPage /></RequireAuth>} />
          <Route path="/demo/alerts" element={<RequireAuth><AlertsPage /></RequireAuth>} />
          <Route path="/demo/notifications" element={<RequireAuth><NotificationsPage /></RequireAuth>} />
          <Route path="/demo/predictions" element={<RequireAuth><PredictionsPage /></RequireAuth>} />
          <Route path="/demo/analytics" element={<RequireAuth><AnalyticsPage /></RequireAuth>} />
          <Route path="/demo/reports" element={<RequireAuth><ReportsPage /></RequireAuth>} />
          <Route path="/demo/settings" element={<RequireAuth><SettingsPage /></RequireAuth>} />
          <Route path="/demo/profile" element={<RequireAuth><ProfilePage /></RequireAuth>} />
          <Route path="/demo/help" element={<RequireAuth><HelpPage /></RequireAuth>} />
          <Route path="/demo/geolocation" element={<GeolocationPage />} />
          <Route path="/demo/admin/users" element={<RequireAuth><RequireRole role={["admin"]}><UserAdminPage /></RequireRole></RequireAuth>} />
          <Route path="/demo/admin/api-keys" element={<RequireAuth><RequireRole role={["admin"]}><APIKeysPage /></RequireRole></RequireAuth>} />
          <Route path="/demo/admin/monitoring" element={<RequireAuth><RequireRole role={["admin"]}><SystemMonitoringPage /></RequireRole></RequireAuth>} />
          <Route path="/demo/tools/import" element={<RequireAuth><DataImportPage /></RequireAuth>} />
          <Route path="/demo/tools/export" element={<RequireAuth><DataExportPage /></RequireAuth>} />
          <Route path="/demo/tools/workflows" element={<RequireAuth><WorkflowsPage /></RequireAuth>} />
          <Route path="/demo/admin/system" element={<RequireAuth><RequireRole role={["admin"]}><SystemConfigurationPage /></RequireRole></RequireAuth>} />
          <Route path="/demo/websocket-test" element={<RequireAuth><WebSocketTestPage /></RequireAuth>} />

          <Route path="/dashboard" element={<RequireAuth><DashboardPage /></RequireAuth>} />
          <Route path="/users" element={<RequireAuth><RequireRole role={["admin","analyst"]}><UsersPage /></RequireRole></RequireAuth>} />
          <Route path="/alerts" element={<RequireAuth><AlertsPage /></RequireAuth>} />
          <Route path="/settings" element={<RequireAuth><SettingsPage /></RequireAuth>} />
          <Route path="/predictions" element={<RequireAuth><PredictionsPage /></RequireAuth>} />
          <Route path="/analytics" element={<RequireAuth><AnalyticsPage /></RequireAuth>} />
          <Route path="/chatbot" element={<ChatbotPage />} />
          <Route path="/geolocation" element={<RequireAuth><GeolocationPage /></RequireAuth>} />
          
          {/* New comprehensive pages */}
          <Route path="/community" element={<RequireAuth><CommunityPage /></RequireAuth>} />
          <Route path="/files" element={<RequireAuth><FileManagerPage /></RequireAuth>} />
          <Route path="/admin/users" element={<RequireAuth><RequireRole role={["admin"]}><UserAdminPage /></RequireRole></RequireAuth>} />
          <Route path="/notifications" element={<RequireAuth><NotificationsPage /></RequireAuth>} />
          <Route path="/reports" element={<RequireAuth><ReportsPage /></RequireAuth>} />
          <Route path="/admin/api-keys" element={<RequireAuth><RequireRole role={["admin"]}><APIKeysPage /></RequireRole></RequireAuth>} />
          <Route path="/admin/monitoring" element={<RequireAuth><RequireRole role={["admin"]}><SystemMonitoringPage /></RequireRole></RequireAuth>} />

          {/* Newly created pages */}
          <Route path="/tools/import" element={<RequireAuth><DataImportPage /></RequireAuth>} />
          <Route path="/tools/export" element={<RequireAuth><DataExportPage /></RequireAuth>} />
          <Route path="/tools/workflows" element={<RequireAuth><WorkflowsPage /></RequireAuth>} />
          <Route path="/admin/system" element={<RequireAuth><RequireRole role={["admin"]}><SystemConfigurationPage /></RequireRole></RequireAuth>} />

          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App