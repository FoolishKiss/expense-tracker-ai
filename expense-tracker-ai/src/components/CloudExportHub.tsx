'use client';

import React, { useState } from 'react';
import {
  Cloud,
  Zap,
  History,
  Share2,
  Calendar,
  Settings,
  Plus,
  CheckCircle,
  AlertCircle,
  Clock,
  Globe,
  QrCode,
  Sparkles
} from 'lucide-react';
import { Expense } from '@/types';
import {
  CLOUD_INTEGRATIONS,
  EXPORT_TEMPLATES,
  CloudIntegrationType,
  ExportHistory,
  AutomationRule
} from '@/types';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

interface CloudExportHubProps {
  expenses: Expense[];
}

type TabType = 'overview' | 'integrations' | 'templates' | 'history' | 'automation' | 'sharing';

// Mock data for demonstration
const mockIntegrations = [
  {
    id: '1',
    type: 'google-sheets' as CloudIntegrationType,
    name: 'My Expense Sheet',
    connected: true,
    status: 'active' as const,
    lastSync: '2025-01-14T10:30:00Z'
  },
  {
    id: '2',
    type: 'email' as CloudIntegrationType,
    name: 'Monthly Reports',
    connected: true,
    status: 'active' as const,
    lastSync: '2025-01-13T15:45:00Z'
  },
  {
    id: '3',
    type: 'dropbox' as CloudIntegrationType,
    name: 'Expense Backups',
    connected: false,
    status: 'pending' as const
  }
];

const mockHistory: ExportHistory[] = [
  {
    id: '1',
    templateName: 'Monthly Summary',
    exportedAt: '2025-01-14T09:30:00Z',
    format: 'excel',
    recordCount: 127,
    fileSize: '2.3 MB',
    destination: 'google-sheets',
    status: 'success',
    shareLink: 'https://share.expenses.app/abc123'
  },
  {
    id: '2',
    templateName: 'Tax Report',
    exportedAt: '2025-01-13T16:15:00Z',
    format: 'pdf',
    recordCount: 89,
    fileSize: '1.8 MB',
    destination: 'email',
    status: 'success'
  },
  {
    id: '3',
    templateName: 'Business Expenses',
    exportedAt: '2025-01-12T11:20:00Z',
    format: 'csv',
    recordCount: 45,
    fileSize: '856 KB',
    destination: 'download',
    status: 'processing'
  }
];

const mockAutomations: AutomationRule[] = [
  {
    id: '1',
    name: 'Weekly Google Sheets Sync',
    enabled: true,
    trigger: 'schedule',
    schedule: 'weekly',
    integration: 'google-sheets',
    template: 'monthly-summary',
    lastRun: '2025-01-07T09:00:00Z',
    nextRun: '2025-01-14T09:00:00Z'
  },
  {
    id: '2',
    name: 'Monthly Tax Report Email',
    enabled: false,
    trigger: 'schedule',
    schedule: 'monthly',
    integration: 'email',
    template: 'tax-report',
    nextRun: '2025-02-01T09:00:00Z'
  }
];

export function CloudExportHub({ expenses }: CloudExportHubProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Cloud },
    { id: 'integrations', label: 'Integrations', icon: Zap },
    { id: 'templates', label: 'Templates', icon: Settings },
    { id: 'history', label: 'History', icon: History },
    { id: 'automation', label: 'Automation', icon: Calendar },
    { id: 'sharing', label: 'Sharing', icon: Share2 },
  ];

  const ConnectedBadge = ({ status }: { status: 'active' | 'error' | 'pending' }) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      error: 'bg-red-100 text-red-800',
      pending: 'bg-yellow-100 text-yellow-800'
    };

    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full ${colors[status]}`}>
        {status === 'active' && <CheckCircle className="w-3 h-3" />}
        {status === 'error' && <AlertCircle className="w-3 h-3" />}
        {status === 'pending' && <Clock className="w-3 h-3" />}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-xl p-8 border border-blue-200">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
              <Cloud className="w-6 h-6 text-blue-600" />
              Cloud Export Hub
              <Sparkles className="w-5 h-5 text-purple-500" />
            </h2>
            <p className="text-gray-700 text-lg mb-4">
              Connect your expenses to the cloud and automate your financial workflow
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <Globe className="w-4 h-4" />
                {mockIntegrations.filter(i => i.connected).length} Active Connections
              </span>
              <span className="flex items-center gap-1">
                <Zap className="w-4 h-4" />
                {mockAutomations.filter(a => a.enabled).length} Automations Running
              </span>
              <span className="flex items-center gap-1">
                <History className="w-4 h-4" />
                {mockHistory.length} Recent Exports
              </span>
            </div>
          </div>
          <Button icon={Plus} size="lg" className="bg-blue-600 hover:bg-blue-700">
            New Integration
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-800">Total Synced</p>
                <p className="text-2xl font-bold text-green-900">{expenses.length}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-800">Cloud Storage</p>
                <p className="text-2xl font-bold text-blue-900">12.4 GB</p>
              </div>
              <Cloud className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-800">Automation Saves</p>
                <p className="text-2xl font-bold text-purple-900">4.2h/week</p>
              </div>
              <Zap className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockHistory.slice(0, 3).map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="text-xl">
                    {CLOUD_INTEGRATIONS[item.destination as CloudIntegrationType]?.icon || '💾'}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{item.templateName}</p>
                    <p className="text-sm text-gray-600">{item.recordCount} records • {item.fileSize}</p>
                  </div>
                </div>
                <ConnectedBadge status={item.status} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderIntegrations = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold">Connected Services</h3>
        <Button icon={Plus}>Connect New Service</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(CLOUD_INTEGRATIONS).map(([type, info]) => {
          const integration = mockIntegrations.find(i => i.type === type);
          const isConnected = integration?.connected || false;

          return (
            <Card key={type} className={`transition-all hover:shadow-md ${isConnected ? 'ring-2 ring-green-200 bg-green-50' : ''}`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{info.icon}</div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{info.name}</h4>
                      {isConnected && (
                        <p className="text-sm text-gray-600">{integration?.name}</p>
                      )}
                    </div>
                  </div>
                  {isConnected && <ConnectedBadge status={integration?.status || 'pending'} />}
                </div>

                {isConnected ? (
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">
                      Last sync: {new Date(integration?.lastSync || '').toLocaleDateString()}
                    </p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">Configure</Button>
                      <Button variant="outline" size="sm">Sync Now</Button>
                    </div>
                  </div>
                ) : (
                  <Button className="w-full" style={{ backgroundColor: info.color }}>
                    Connect {info.name}
                  </Button>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );

  const renderTemplates = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold">Export Templates</h3>
        <Button icon={Plus}>Create Template</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {EXPORT_TEMPLATES.map((template) => (
          <Card key={template.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="text-3xl">{template.icon}</div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 mb-2">{template.name}</h4>
                  <p className="text-gray-600 text-sm mb-4">{template.description}</p>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">
                      {template.format.toUpperCase()}
                    </span>
                    <span className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
                      {template.purpose.charAt(0).toUpperCase() + template.purpose.slice(1)}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm">Use Template</Button>
                    <Button variant="outline" size="sm">Edit</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderHistory = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold">Export History</h3>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-medium text-gray-900">Template</th>
                  <th className="text-left p-4 font-medium text-gray-900">Date</th>
                  <th className="text-left p-4 font-medium text-gray-900">Records</th>
                  <th className="text-left p-4 font-medium text-gray-900">Destination</th>
                  <th className="text-left p-4 font-medium text-gray-900">Status</th>
                  <th className="text-left p-4 font-medium text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockHistory.map((item) => (
                  <tr key={item.id} className="border-t">
                    <td className="p-4">
                      <div>
                        <p className="font-medium text-gray-900">{item.templateName}</p>
                        <p className="text-sm text-gray-600">{item.format.toUpperCase()} • {item.fileSize}</p>
                      </div>
                    </td>
                    <td className="p-4 text-gray-600">
                      {new Date(item.exportedAt).toLocaleDateString()}
                    </td>
                    <td className="p-4 text-gray-600">{item.recordCount}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">
                          {CLOUD_INTEGRATIONS[item.destination as CloudIntegrationType]?.icon || '💾'}
                        </span>
                        <span className="text-gray-900">
                          {CLOUD_INTEGRATIONS[item.destination as CloudIntegrationType]?.name || 'Download'}
                        </span>
                      </div>
                    </td>
                    <td className="p-4">
                      <ConnectedBadge status={item.status} />
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        {item.shareLink && (
                          <Button variant="outline" size="sm" icon={Share2}>Share</Button>
                        )}
                        <Button variant="outline" size="sm">View</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderAutomation = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold">Automation Rules</h3>
        <Button icon={Plus}>Create Automation</Button>
      </div>

      <div className="space-y-4">
        {mockAutomations.map((automation) => (
          <Card key={automation.id}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-3 h-3 rounded-full ${automation.enabled ? 'bg-green-500' : 'bg-gray-300'}`} />
                  <div>
                    <h4 className="font-semibold text-gray-900">{automation.name}</h4>
                    <p className="text-sm text-gray-600">
                      {automation.schedule} • {CLOUD_INTEGRATIONS[automation.integration]?.name}
                    </p>
                    {automation.nextRun && (
                      <p className="text-sm text-gray-500">
                        Next run: {new Date(automation.nextRun).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    {automation.enabled ? 'Disable' : 'Enable'}
                  </Button>
                  <Button variant="outline" size="sm">Edit</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderSharing = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold">Sharing & Collaboration</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Share2 className="w-5 h-5" />
              Share Reports
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-600">Create shareable links for your expense reports</p>
            <Button icon={Plus} className="w-full">Generate Share Link</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <QrCode className="w-5 h-5" />
              QR Codes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-600">Generate QR codes for instant access to reports</p>
            <Button icon={QrCode} className="w-full">Create QR Code</Button>
          </CardContent>
        </Card>
      </div>

      {/* Mock shared links */}
      <Card>
        <CardHeader>
          <CardTitle>Active Shares</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Monthly Summary - December</p>
                <p className="text-sm text-gray-600">Expires: January 31, 2025 • 12 views</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" icon={QrCode}>QR</Button>
                <Button variant="outline" size="sm">Copy Link</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return renderOverview();
      case 'integrations': return renderIntegrations();
      case 'templates': return renderTemplates();
      case 'history': return renderHistory();
      case 'automation': return renderAutomation();
      case 'sharing': return renderSharing();
      default: return renderOverview();
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`
                flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors
                ${activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }
              `}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="min-h-[600px]">
        {renderContent()}
      </div>
    </div>
  );
}