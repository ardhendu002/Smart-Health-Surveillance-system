import React, { useState, useEffect } from 'react';
import { AlertTriangle, Droplets, Users, TrendingUp, MapPin, Bell, Phone, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Button } from './components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Alert, AlertDescription } from './components/ui/alert';
import { DiseaseOutbreakMap } from './components/DiseaseOutbreakMap';
import { WaterQualityMonitor } from './components/WaterQualityMonitor';
import { PredictionDashboard } from './components/PredictionDashboard';
import { CommunityReports } from './components/CommunityReports';
import { ResourceAllocation } from './components/ResourceAllocation';
import { RealTimeAlerts } from './components/RealTimeAlerts';

export default function App() {
  const [activeAlerts, setActiveAlerts] = useState(3);
  const [riskyAreas, setRiskyAreas] = useState(7);
  const [reportsToday, setReportsToday] = useState(24);
  const [waterSourcesMonitored, setWaterSourcesMonitored] = useState(156);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Shield className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Smart Health Surveillance</h1>
              <p className="text-sm text-gray-600">Early Warning System for Water-borne Diseases</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <Phone className="h-4 w-4 mr-2" />
              Emergency Helpline
            </Button>
            <Badge variant="destructive" className="text-sm">
              {activeAlerts} Active Alerts
            </Badge>
          </div>
        </div>
      </header>

      {/* Critical Alerts Banner */}
      <div className="bg-red-50 border-l-4 border-red-400 p-4 mx-6 mt-4">
        <Alert>
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800">
            <strong>OUTBREAK ALERT:</strong> High risk of cholera outbreak detected in Dimapur district. 
            Immediate intervention required for 3 villages with contaminated water sources.
          </AlertDescription>
        </Alert>
      </div>

      {/* Main Dashboard */}
      <main className="px-6 py-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{activeAlerts}</div>
              <p className="text-xs text-gray-600">+2 from yesterday</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High-Risk Areas</CardTitle>
              <MapPin className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{riskyAreas}</div>
              <p className="text-xs text-gray-600">Across NER states</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Community Reports Today</CardTitle>
              <Users className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{reportsToday}</div>
              <p className="text-xs text-gray-600">Via mobile app & SMS</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Water Sources Monitored</CardTitle>
              <Droplets className="h-4 w-4 text-cyan-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-cyan-600">{waterSourcesMonitored}</div>
              <p className="text-xs text-gray-600">Real-time quality data</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="alerts">Real-time Alerts</TabsTrigger>
            <TabsTrigger value="predictions">AI Predictions</TabsTrigger>
            <TabsTrigger value="water-quality">Water Quality</TabsTrigger>
            <TabsTrigger value="community">Community Reports</TabsTrigger>
            <TabsTrigger value="resources">Resource Allocation</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <DiseaseOutbreakMap />
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                    <span>Disease Trend Analysis</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Diarrhea Cases</span>
                      <Badge variant="destructive">↑ 34% (Monsoon Impact)</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Cholera Risk</span>
                      <Badge variant="destructive">Critical in 3 districts</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Typhoid Cases</span>
                      <Badge variant="secondary">↓ 12% (Improved sanitation)</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Hepatitis A</span>
                      <Badge variant="outline">Stable</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="alerts">
            <RealTimeAlerts />
          </TabsContent>

          <TabsContent value="predictions">
            <PredictionDashboard />
          </TabsContent>

          <TabsContent value="water-quality">
            <WaterQualityMonitor />
          </TabsContent>

          <TabsContent value="community">
            <CommunityReports />
          </TabsContent>

          <TabsContent value="resources">
            <ResourceAllocation />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}