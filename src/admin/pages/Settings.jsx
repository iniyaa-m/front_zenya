import { useState, useEffect } from 'react'
import '../styles/Settings.css'
import '../styles/AdminPages.css'

const Settings = () => {
  const [settings, setSettings] = useState({
    siteName: 'Zenvy',
    siteDescription: 'Premium Beauty & Cosmetics',
    currency: 'INR',
    taxRate: 18,
    shippingFee: 99,
    freeShippingThreshold: 999,
    emailNotifications: true,
    smsNotifications: false,
    maintenanceMode: false,
    allowRegistration: true,
    requireEmailVerification: true,
    maxOrderItems: 10,
    sessionTimeout: 30
  })

  const [activeTab, setActiveTab] = useState('general')
  const [saved, setSaved] = useState(false)
  const [systemStats] = useState({
    version: '1.0.0',
    database: 'MongoDB Atlas',
    serverStatus: 'Online',
    lastBackup: '2024-01-15 10:30 AM',
    totalStorage: '2.4 GB',
    usedStorage: '1.2 GB',
    activeUsers: 247,
    totalOrders: 1456
  })

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  const saveSettings = async () => {
    try {
      // Simulate API call
      console.log('Saving settings:', settings)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (error) {
      console.error('Error saving settings:', error)
    }
  }

  const resetSettings = () => {
    if (confirm('Reset all settings to default values?')) {
      setSettings({
        siteName: 'Zenvy',
        siteDescription: 'Premium Beauty & Cosmetics',
        currency: 'INR',
        taxRate: 18,
        shippingFee: 99,
        freeShippingThreshold: 999,
        emailNotifications: true,
        smsNotifications: false,
        maintenanceMode: false,
        allowRegistration: true,
        requireEmailVerification: true,
        maxOrderItems: 10,
        sessionTimeout: 30
      })
    }
  }

  const exportData = () => {
    alert('Data export initiated. You will receive an email when ready.')
  }

  const backupDatabase = () => {
    alert('Database backup started. This may take a few minutes.')
  }

  const clearCache = () => {
    alert('Cache cleared successfully!')
  }

  return (
    <div className="settings-page">
      <div className="page-header">
        <h2>Settings & Configuration</h2>
        <div className="header-actions">
          {saved && <span className="save-indicator">✅ Settings saved successfully!</span>}
          <button className="btn-secondary" onClick={resetSettings}>
            🔄 Reset to Default
          </button>
          <button className="btn-primary" onClick={saveSettings}>
            💾 Save Changes
          </button>
        </div>
      </div>

      <div className="settings-container">
        <div className="settings-tabs">
          <button 
            className={activeTab === 'general' ? 'active' : ''}
            onClick={() => setActiveTab('general')}
          >
            🏪 General Settings
          </button>
          <button 
            className={activeTab === 'commerce' ? 'active' : ''}
            onClick={() => setActiveTab('commerce')}
          >
            💰 E-commerce
          </button>
          <button 
            className={activeTab === 'notifications' ? 'active' : ''}
            onClick={() => setActiveTab('notifications')}
          >
            🔔 Notifications
          </button>
          <button 
            className={activeTab === 'security' ? 'active' : ''}
            onClick={() => setActiveTab('security')}
          >
            🔒 Security & Access
          </button>
          <button 
            className={activeTab === 'system' ? 'active' : ''}
            onClick={() => setActiveTab('system')}
          >
            ⚙️ System & Maintenance
          </button>
        </div>

        <div className="settings-content">
          {activeTab === 'general' && (
            <div className="settings-section">
              <h3>General Store Settings</h3>
              <div className="setting-group">
                <label>Store Name</label>
                <input 
                  type="text" 
                  value={settings.siteName}
                  onChange={(e) => handleSettingChange('siteName', e.target.value)}
                />
                <small>The name of your cosmetics store displayed to customers</small>
              </div>
              <div className="setting-group">
                <label>Store Description</label>
                <input 
                  type="text" 
                  value={settings.siteDescription}
                  onChange={(e) => handleSettingChange('siteDescription', e.target.value)}
                />
                <small>Brief description for SEO and marketing purposes</small>
              </div>
              <div className="setting-group">
                <label>Default Currency</label>
                <select 
                  value={settings.currency}
                  onChange={(e) => handleSettingChange('currency', e.target.value)}
                >
                  <option value="INR">Indian Rupee (₹)</option>
                  <option value="USD">US Dollar ($)</option>
                  <option value="EUR">Euro (€)</option>
                  <option value="GBP">British Pound (£)</option>
                </select>
                <small>Primary currency for product pricing and transactions</small>
              </div>
            </div>
          )}

          {activeTab === 'commerce' && (
            <div className="settings-section">
              <h3>E-commerce Configuration</h3>
              <div className="setting-group">
                <label>Tax Rate (%)</label>
                <input 
                  type="number" 
                  min="0" 
                  max="100"
                  value={settings.taxRate}
                  onChange={(e) => handleSettingChange('taxRate', Number(e.target.value))}
                />
                <small>Default tax rate applied to all products (GST/VAT)</small>
              </div>
              <div className="setting-group">
                <label>Standard Shipping Fee (₹)</label>
                <input 
                  type="number" 
                  min="0"
                  value={settings.shippingFee}
                  onChange={(e) => handleSettingChange('shippingFee', Number(e.target.value))}
                />
                <small>Standard shipping charge for regular delivery</small>
              </div>
              <div className="setting-group">
                <label>Free Shipping Threshold (₹)</label>
                <input 
                  type="number" 
                  min="0"
                  value={settings.freeShippingThreshold}
                  onChange={(e) => handleSettingChange('freeShippingThreshold', Number(e.target.value))}
                />
                <small>Minimum order value to qualify for free shipping</small>
              </div>
              <div className="setting-group">
                <label>Maximum Items per Order</label>
                <input 
                  type="number" 
                  min="1"
                  value={settings.maxOrderItems}
                  onChange={(e) => handleSettingChange('maxOrderItems', Number(e.target.value))}
                />
                <small>Maximum number of items allowed in a single order</small>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="settings-section">
              <h3>Notification Preferences</h3>
              <div className="setting-group">
                <label className="checkbox-label">
                  <input 
                    type="checkbox" 
                    checked={settings.emailNotifications}
                    onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
                  />
                  Email Notifications
                </label>
                <small>Send email notifications for orders, updates, and promotions</small>
              </div>
              <div className="setting-group">
                <label className="checkbox-label">
                  <input 
                    type="checkbox" 
                    checked={settings.smsNotifications}
                    onChange={(e) => handleSettingChange('smsNotifications', e.target.checked)}
                  />
                  SMS Notifications
                </label>
                <small>Send SMS notifications for order status and important alerts</small>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="settings-section">
              <h3>Security & Access Control</h3>
              <div className="setting-group">
                <label className="checkbox-label">
                  <input 
                    type="checkbox" 
                    checked={settings.allowRegistration}
                    onChange={(e) => handleSettingChange('allowRegistration', e.target.checked)}
                  />
                  Allow New User Registration
                </label>
                <small>Enable new customers to create accounts on your store</small>
              </div>
              <div className="setting-group">
                <label className="checkbox-label">
                  <input 
                    type="checkbox" 
                    checked={settings.requireEmailVerification}
                    onChange={(e) => handleSettingChange('requireEmailVerification', e.target.checked)}
                  />
                  Require Email Verification
                </label>
                <small>Users must verify their email address before account activation</small>
              </div>
              <div className="setting-group">
                <label>Session Timeout (minutes)</label>
                <input 
                  type="number" 
                  min="5" 
                  max="1440"
                  value={settings.sessionTimeout}
                  onChange={(e) => handleSettingChange('sessionTimeout', Number(e.target.value))}
                />
                <small>Automatic logout after period of inactivity</small>
              </div>
            </div>
          )}

          {activeTab === 'system' && (
            <div className="settings-section">
              <h3>System Maintenance</h3>
              <div className="setting-group">
                <label className="checkbox-label">
                  <input 
                    type="checkbox" 
                    checked={settings.maintenanceMode}
                    onChange={(e) => handleSettingChange('maintenanceMode', e.target.checked)}
                  />
                  Maintenance Mode
                </label>
                <small>Enable this to put the store in maintenance mode (customers cannot access)</small>
              </div>
              
              <div className="system-info">
                <h4>System Information</h4>
                <div className="info-grid">
                  <div className="info-item">
                    <span>Application Version</span>
                    <span>{systemStats.version}</span>
                  </div>
                  <div className="info-item">
                    <span>Database</span>
                    <span>{systemStats.database}</span>
                  </div>
                  <div className="info-item">
                    <span>Server Status</span>
                    <span className="status-online">{systemStats.serverStatus}</span>
                  </div>
                  <div className="info-item">
                    <span>Last Backup</span>
                    <span>{systemStats.lastBackup}</span>
                  </div>
                  <div className="info-item">
                    <span>Storage Used</span>
                    <span>{systemStats.usedStorage} / {systemStats.totalStorage}</span>
                  </div>
                  <div className="info-item">
                    <span>Active Users</span>
                    <span>{systemStats.activeUsers.toLocaleString()}</span>
                  </div>
                  <div className="info-item">
                    <span>Total Orders</span>
                    <span>{systemStats.totalOrders.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="system-actions">
                <h4>System Actions</h4>
                <div className="action-buttons">
                  <button className="btn-secondary" onClick={exportData}>
                    📊 Export All Data
                  </button>
                  <button className="btn-secondary" onClick={backupDatabase}>
                    🗄️ Backup Database
                  </button>
                  <button className="btn-secondary" onClick={clearCache}>
                    🧹 Clear System Cache
                  </button>
                  <button className="btn-danger" onClick={() => alert('System reset requires admin confirmation')}>
                    ⚠️ Reset System
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Settings