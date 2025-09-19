import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Smartphone, MessageSquare, Users, MapPin, Clock, User, Phone } from 'lucide-react';

export function CommunityReports() {
  const recentReports = [
    {
      id: 'CR001',
      reporter: 'Meena Devi (ASHA Worker)',
      location: 'Dimapur, Nagaland',
      symptoms: 'Severe diarrhea, vomiting',
      reportMethod: 'Mobile App',
      timestamp: '15 minutes ago',
      status: 'Urgent',
      language: 'Nagamese',
      affectedCount: 8,
      coordinates: '25.9124°N, 93.7284°E'
    },
    {
      id: 'CR002',
      reporter: 'Dr. Ravi Kumar',
      location: 'Tinsukia PHC, Assam',
      symptoms: 'Acute gastroenteritis, fever',
      reportMethod: 'Mobile App',
      timestamp: '32 minutes ago',
      status: 'High Priority',
      language: 'Assamese',
      affectedCount: 12,
      coordinates: '27.4889°N, 95.3595°E'
    },
    {
      id: 'CR003',
      reporter: 'Lalrinpuii (Community Volunteer)',
      location: 'Lunglei, Mizoram',
      symptoms: 'Stomach pain, loose motions',
      reportMethod: 'SMS',
      timestamp: '1 hour ago',
      status: 'Medium',
      language: 'Mizo',
      affectedCount: 3,
      coordinates: '22.8846°N, 92.7350°E'
    },
    {
      id: 'CR004',
      reporter: 'Binod Sharma (Volunteer)',
      location: 'Agartala, Tripura',
      symptoms: 'Water-related illness symptoms',
      reportMethod: 'Voice Call',
      timestamp: '2 hours ago',
      status: 'Medium',
      language: 'Bengali',
      affectedCount: 5,
      coordinates: '23.8315°N, 91.2868°E'
    }
  ];

  const reportingStats = [
    { method: 'Mobile App', count: 156, percentage: 65 },
    { method: 'SMS', count: 48, percentage: 20 },
    { method: 'Voice Call', count: 24, percentage: 10 },
    { method: 'WhatsApp', count: 12, percentage: 5 }
  ];

  const languageSupport = [
    'Hindi', 'English', 'Assamese', 'Bengali', 'Manipuri', 'Nagamese', 'Mizo', 'Khasi', 'Garo', 'Bodo'
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Urgent': return 'destructive';
      case 'High Priority': return 'destructive';
      case 'Medium': return 'secondary';
      case 'Low': return 'outline';
      default: return 'outline';
    }
  };

  const getMethodIcon = (method: string) => {
    switch (method) {
      case 'Mobile App': return <Smartphone className="h-4 w-4" />;
      case 'SMS': return <MessageSquare className="h-4 w-4" />;
      case 'Voice Call': return <Phone className="h-4 w-4" />;
      default: return <Smartphone className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Reporting Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <MessageSquare className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-sm font-medium">Reports Today</p>
                <p className="text-2xl font-bold text-blue-600">24</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm font-medium">Active Reporters</p>
                <p className="text-2xl font-bold text-green-600">89</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Smartphone className="h-5 w-5 text-purple-500" />
              <div>
                <p className="text-sm font-medium">App Downloads</p>
                <p className="text-2xl font-bold text-purple-600">2,456</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-orange-500" />
              <div>
                <p className="text-sm font-medium">Avg Response Time</p>
                <p className="text-2xl font-bold text-orange-600">12m</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Community Reports */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-blue-600" />
              <span>Real-time Community Health Reports</span>
            </div>
            <Button size="sm" variant="outline">
              View All Reports
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentReports.map((report) => (
              <div key={report.id} className="border rounded-lg p-4 bg-white">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <User className="h-5 w-5 text-gray-500" />
                    <div>
                      <h4 className="font-medium">{report.reporter}</h4>
                      <p className="text-sm text-gray-600 flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {report.location}
                      </p>
                      <p className="text-xs text-gray-500">{report.coordinates}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={getStatusColor(report.status)}>
                      {report.status}
                    </Badge>
                    <p className="text-xs text-gray-500 mt-1 flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {report.timestamp}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-600">Reported Symptoms</p>
                    <p className="text-sm font-medium">{report.symptoms}</p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-600">People Affected</p>
                    <p className="text-sm font-medium text-red-600">{report.affectedCount} individuals</p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-600">Report Method</p>
                    <div className="flex items-center space-x-1">
                      {getMethodIcon(report.reportMethod)}
                      <span className="text-sm">{report.reportMethod}</span>
                      <Badge variant="outline" className="text-xs">
                        {report.language}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3 pt-3 border-t border-gray-200">
                  <Button size="sm" variant="destructive">
                    Dispatch Medical Team
                  </Button>
                  <Button size="sm" variant="outline">
                    Contact Reporter
                  </Button>
                  <Button size="sm" variant="outline">
                    View Location
                  </Button>
                  <Button size="sm" variant="outline">
                    Mark as Resolved
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Reporting Methods Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageSquare className="h-5 w-5 text-green-600" />
              <span>Reporting Methods Distribution</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reportingStats.map((stat, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {getMethodIcon(stat.method)}
                    <span className="font-medium">{stat.method}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-24 h-2 bg-gray-200 rounded-full">
                      <div 
                        className="h-2 bg-blue-500 rounded-full" 
                        style={{ width: `${stat.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{stat.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageSquare className="h-5 w-5 text-purple-600" />
              <span>Multilingual Support</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                Our system supports reporting in multiple regional languages to ensure accessibility across diverse communities in the NER.
              </p>
              <div className="grid grid-cols-2 gap-2">
                {languageSupport.map((language, index) => (
                  <Badge key={index} variant="outline" className="justify-center">
                    {language}
                  </Badge>
                ))}
              </div>
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Voice Support:</strong> Automated voice recognition in 5 major regional languages with SMS fallback for areas with poor connectivity.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Mobile App Features */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Smartphone className="h-5 w-5 text-indigo-600" />
            <span>Community Health Reporter App Features</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <h5 className="font-medium mb-2">Easy Reporting</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Simple symptom selection interface</li>
                <li>• GPS-based location tagging</li>
                <li>• Photo attachment capability</li>
                <li>• Voice-to-text in local languages</li>
              </ul>
            </div>
            <div>
              <h5 className="font-medium mb-2">Offline Capability</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Store reports offline</li>
                <li>• Auto-sync when connected</li>
                <li>• SMS backup system</li>
                <li>• Emergency contact feature</li>
              </ul>
            </div>
            <div>
              <h5 className="font-medium mb-2">Community Features</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Health awareness content</li>
                <li>• Local disease alerts</li>
                <li>• Water safety tips</li>
                <li>• Vaccination reminders</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}