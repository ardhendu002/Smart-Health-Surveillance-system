import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Alert, AlertDescription } from './ui/alert';
import { AlertTriangle, Bell, Clock, MapPin, Users, Phone, Send, CheckCircle } from 'lucide-react';

export function RealTimeAlerts() {
  const criticalAlerts = [
    {
      id: 'ALT001',
      type: 'Outbreak Alert',
      severity: 'Critical',
      title: 'Cholera Outbreak Detected - Dimapur District',
      location: 'Dimapur, Nagaland',
      description: 'AI model detected high probability (87%) of cholera outbreak based on symptom clustering and water contamination reports.',
      affectedPopulation: 2500,
      timestamp: '5 minutes ago',
      status: 'Active',
      sentTo: ['District Collector', 'CMO', 'State Health Dept', 'Emergency Response Team'],
      actions: ['Medical team dispatched', 'Water chlorination initiated', 'Community alerts sent']
    },
    {
      id: 'ALT002',
      type: 'Water Contamination',
      severity: 'High',
      title: 'Critical Water Source Contamination - Tinsukia',
      location: 'Tinsukia, Assam',
      description: 'Multiple water sources showing dangerous bacterial levels. pH 5.8, E.coli count: 180 CFU/100ml',
      affectedPopulation: 1800,
      timestamp: '12 minutes ago',
      status: 'Acknowledged',
      sentTo: ['Public Health Engineering', 'District Administration', 'Local PHC'],
      actions: ['Water testing team deployed', 'Alternative water supply arranged']
    },
    {
      id: 'ALT003',
      type: 'Disease Cluster',
      severity: 'Medium',
      title: 'Diarrhea Cases Surge - East Khasi Hills',
      location: 'Shillong, Meghalaya',
      description: '15 new cases reported in last 24 hours. Pattern suggests possible common source exposure.',
      affectedPopulation: 450,
      timestamp: '28 minutes ago',
      status: 'Investigating',
      sentTo: ['District Health Officer', 'Epidemiologist', 'Laboratory Services'],
      actions: ['Sample collection initiated', 'Contact tracing started']
    }
  ];

  const alertStats = [
    { category: 'Critical Alerts', count: 1, color: 'text-red-600' },
    { category: 'High Priority', count: 1, color: 'text-orange-600' },
    { category: 'Medium Priority', count: 3, color: 'text-yellow-600' },
    { category: 'Resolved Today', count: 8, color: 'text-green-600' }
  ];

  const notificationChannels = [
    { channel: 'SMS', recipients: 245, status: 'Active', lastSent: '2 mins ago' },
    { channel: 'WhatsApp', recipients: 89, status: 'Active', lastSent: '3 mins ago' },
    { channel: 'Email', recipients: 156, status: 'Active', lastSent: '5 mins ago' },
    { channel: 'Mobile App Push', recipients: 78, status: 'Active', lastSent: '1 min ago' },
    { channel: 'Voice Call', recipients: 12, status: 'Active', lastSent: '8 mins ago' }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'destructive';
      case 'High': return 'destructive';
      case 'Medium': return 'secondary';
      case 'Low': return 'outline';
      default: return 'outline';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'destructive';
      case 'Acknowledged': return 'secondary';
      case 'Investigating': return 'default';
      case 'Resolved': return 'outline';
      default: return 'outline';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'Critical': return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'High': return <AlertTriangle className="h-5 w-5 text-orange-500" />;
      case 'Medium': return <Bell className="h-5 w-5 text-yellow-500" />;
      default: return <Bell className="h-5 w-5 text-blue-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Alert Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {alertStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.category}</p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.count}</p>
                </div>
                <Bell className={`h-5 w-5 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Active Critical Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <span>Active Health Alerts</span>
              <Badge variant="destructive" className="ml-2">
                {criticalAlerts.filter(alert => alert.status === 'Active').length} Critical
              </Badge>
            </div>
            <div className="flex space-x-2">
              <Button size="sm" variant="outline">
                <Send className="h-4 w-4 mr-2" />
                Broadcast Alert
              </Button>
              <Button size="sm" variant="outline">
                Alert History
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {criticalAlerts.map((alert) => (
              <div key={alert.id} className={`border-l-4 rounded-lg p-6 ${
                alert.severity === 'Critical' ? 'border-red-500 bg-red-50' :
                alert.severity === 'High' ? 'border-orange-500 bg-orange-50' :
                'border-yellow-500 bg-yellow-50'
              }`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    {getSeverityIcon(alert.severity)}
                    <div>
                      <h4 className="font-semibold text-lg">{alert.title}</h4>
                      <p className="text-sm text-gray-600 flex items-center mt-1">
                        <MapPin className="h-3 w-3 mr-1" />
                        {alert.location}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={getSeverityColor(alert.severity)} className="mb-2">
                      {alert.severity}
                    </Badge>
                    <br />
                    <Badge variant={getStatusColor(alert.status)}>
                      {alert.status}
                    </Badge>
                    <p className="text-xs text-gray-500 mt-1 flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {alert.timestamp}
                    </p>
                  </div>
                </div>

                <p className="text-gray-800 mb-4">{alert.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
                  <div>
                    <h5 className="font-medium text-gray-800 mb-2 flex items-center">
                      <Users className="h-4 w-4 mr-2" />
                      Affected Population
                    </h5>
                    <p className="text-2xl font-bold text-red-600">{alert.affectedPopulation.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">people at risk</p>
                  </div>

                  <div>
                    <h5 className="font-medium text-gray-800 mb-2 flex items-center">
                      <Send className="h-4 w-4 mr-2" />
                      Notifications Sent To
                    </h5>
                    <div className="space-y-1">
                      {alert.sentTo.map((recipient, index) => (
                        <Badge key={index} variant="outline" className="text-xs mr-1 mb-1">
                          {recipient}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h5 className="font-medium text-gray-800 mb-2 flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Actions Taken
                    </h5>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {alert.actions.map((action, index) => (
                        <li key={index} className="flex items-center">
                          <span className="w-1 h-1 bg-green-400 rounded-full mr-2"></span>
                          {action}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex space-x-3 pt-4 border-t border-gray-200">
                  <Button size="sm" variant="destructive">
                    <Phone className="h-4 w-4 mr-2" />
                    Emergency Response
                  </Button>
                  <Button size="sm" variant="outline">
                    Update Status
                  </Button>
                  <Button size="sm" variant="outline">
                    View Details
                  </Button>
                  <Button size="sm" variant="outline">
                    Escalate Alert
                  </Button>
                  {alert.status === 'Active' && (
                    <Button size="sm" variant="outline">
                      Mark Resolved
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Notification Channels Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Send className="h-5 w-5 text-blue-600" />
            <span>Multi-Channel Alert Distribution</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {notificationChannels.map((channel, index) => (
              <div key={index} className="border rounded-lg p-4 bg-white">
                <div className="flex items-center justify-between mb-3">
                  <h5 className="font-medium">{channel.channel}</h5>
                  <Badge variant={channel.status === 'Active' ? 'default' : 'outline'}>
                    {channel.status}
                  </Badge>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Recipients:</span>
                    <span className="font-medium">{channel.recipients}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Last Sent:</span>
                    <span className="font-medium text-blue-600">{channel.lastSent}</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-200">
                  <Button size="sm" variant="outline" className="w-full">
                    Send Test Alert
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h5 className="font-medium text-blue-900 mb-2">Intelligent Alert Routing</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
              <div>
                <p><strong>Critical Alerts:</strong> Immediate multi-channel distribution</p>
                <p><strong>High Priority:</strong> SMS + Voice calls to key officials</p>
              </div>
              <div>
                <p><strong>Medium Priority:</strong> Email + Mobile app notifications</p>
                <p><strong>Community Alerts:</strong> Local language SMS + WhatsApp</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alert Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="h-5 w-5 text-purple-600" />
            <span>Alert Threshold Configuration</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h5 className="font-medium mb-3">Disease Outbreak Thresholds</h5>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center p-2 bg-red-50 rounded">
                  <span>Cholera</span>
                  <Badge variant="destructive">≥3 cases/week</Badge>
                </div>
                <div className="flex justify-between items-center p-2 bg-orange-50 rounded">
                  <span>Diarrhea Cluster</span>
                  <Badge variant="secondary">≥10 cases/week</Badge>
                </div>
                <div className="flex justify-between items-center p-2 bg-yellow-50 rounded">
                  <span>Typhoid</span>
                  <Badge variant="outline">≥5 cases/week</Badge>
                </div>
                <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                  <span>Hepatitis A</span>
                  <Badge variant="outline">≥7 cases/month</Badge>
                </div>
              </div>
            </div>

            <div>
              <h5 className="font-medium mb-3">Water Quality Alert Triggers</h5>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center p-2 bg-red-50 rounded">
                  <span>E.coli Detection</span>
                  <Badge variant="destructive">&gt;0 CFU/100ml</Badge>
                </div>
                <div className="flex justify-between items-center p-2 bg-orange-50 rounded">
                  <span>pH Level</span>
                  <Badge variant="secondary">&lt;6.5 or &gt;8.5</Badge>
                </div>
                <div className="flex justify-between items-center p-2 bg-yellow-50 rounded">
                  <span>Turbidity</span>
                  <Badge variant="outline">&gt;5 NTU</Badge>
                </div>
                <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                  <span>Chlorine Residual</span>
                  <Badge variant="outline">&lt;0.2 mg/L</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}