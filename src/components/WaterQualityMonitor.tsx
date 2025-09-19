import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Droplets, Thermometer, Activity, AlertCircle, CheckCircle } from 'lucide-react';

export function WaterQualityMonitor() {
  const waterSources = [
    {
      id: 'WS001',
      location: 'Dimapur Central Well',
      state: 'Nagaland',
      ph: 6.2,
      turbidity: 12.5,
      bacteria: 'High',
      status: 'Contaminated',
      lastTested: '2 hours ago',
      coordinates: '25.9124°N, 93.7284°E'
    },
    {
      id: 'WS002', 
      location: 'Tinsukia River Point A',
      state: 'Assam',
      ph: 5.8,
      turbidity: 18.2,
      bacteria: 'Very High',
      status: 'Critical',
      lastTested: '1 hour ago',
      coordinates: '27.4889°N, 95.3595°E'
    },
    {
      id: 'WS003',
      location: 'Agartala Municipal Supply',
      state: 'Tripura',
      ph: 7.1,
      turbidity: 4.2,
      bacteria: 'Low',
      status: 'Safe',
      lastTested: '30 minutes ago',
      coordinates: '23.8315°N, 91.2868°E'
    },
    {
      id: 'WS004',
      location: 'Shillong Reservoir',
      state: 'Meghalaya',
      ph: 6.8,
      turbidity: 6.1,
      bacteria: 'Medium',
      status: 'Monitor',
      lastTested: '45 minutes ago',
      coordinates: '25.5788°N, 91.8933°E'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Critical': return 'destructive';
      case 'Contaminated': return 'destructive';
      case 'Monitor': return 'secondary';
      case 'Safe': return 'outline';
      default: return 'outline';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Critical':
      case 'Contaminated':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      case 'Safe':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      default:
        return <Activity className="h-4 w-4 text-yellow-500" />;
    }
  };

  const getBacteriaLevel = (bacteria: string) => {
    switch (bacteria) {
      case 'Very High': return { color: 'text-red-600', bg: 'bg-red-100' };
      case 'High': return { color: 'text-red-600', bg: 'bg-red-100' };
      case 'Medium': return { color: 'text-yellow-600', bg: 'bg-yellow-100' };
      case 'Low': return { color: 'text-green-600', bg: 'bg-green-100' };
      default: return { color: 'text-gray-600', bg: 'bg-gray-100' };
    }
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-red-500" />
              <div>
                <p className="text-sm font-medium">Critical Sources</p>
                <p className="text-2xl font-bold text-red-600">2</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Activity className="h-5 w-5 text-yellow-500" />
              <div>
                <p className="text-sm font-medium">Under Monitor</p>
                <p className="text-2xl font-bold text-yellow-600">1</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm font-medium">Safe Sources</p>
                <p className="text-2xl font-bold text-green-600">1</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Droplets className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-sm font-medium">Total Monitored</p>
                <p className="text-2xl font-bold text-blue-600">156</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Water Quality Data Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Droplets className="h-5 w-5 text-blue-600" />
              <span>Real-time Water Quality Monitoring</span>
            </div>
            <Button size="sm" variant="outline">
              Export Report
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {waterSources.map((source) => {
              const bacteriaStyle = getBacteriaLevel(source.bacteria);
              
              return (
                <div key={source.id} className="border rounded-lg p-4 bg-white">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(source.status)}
                      <div>
                        <h4 className="font-medium">{source.location}</h4>
                        <p className="text-sm text-gray-600">{source.state} • ID: {source.id}</p>
                        <p className="text-xs text-gray-500">{source.coordinates}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={getStatusColor(source.status)}>
                        {source.status}
                      </Badge>
                      <p className="text-xs text-gray-500 mt-1">Updated {source.lastTested}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="flex items-center space-x-2">
                      <Activity className="h-4 w-4 text-blue-500" />
                      <div>
                        <p className="text-xs text-gray-600">pH Level</p>
                        <p className={`text-sm font-medium ${source.ph < 6.5 || source.ph > 8.5 ? 'text-red-600' : 'text-green-600'}`}>
                          {source.ph}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Thermometer className="h-4 w-4 text-orange-500" />
                      <div>
                        <p className="text-xs text-gray-600">Turbidity (NTU)</p>
                        <p className={`text-sm font-medium ${source.turbidity > 10 ? 'text-red-600' : 'text-green-600'}`}>
                          {source.turbidity}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <AlertCircle className="h-4 w-4 text-purple-500" />
                      <div>
                        <p className="text-xs text-gray-600">Bacterial Load</p>
                        <span className={`text-sm font-medium px-2 py-1 rounded-full ${bacteriaStyle.bg} ${bacteriaStyle.color}`}>
                          {source.bacteria}
                        </span>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        View Details
                      </Button>
                      {source.status !== 'Safe' && (
                        <Button size="sm" variant="destructive">
                          Alert Teams
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Water Quality Standards Reference */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h5 className="font-medium text-blue-900 mb-2">WHO Water Quality Standards</h5>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-blue-800">pH Level: 6.5 - 8.5</p>
                <p className="text-xs text-blue-600">Optimal range for safe consumption</p>
              </div>
              <div>
                <p className="text-blue-800">Turbidity: &lt; 5 NTU</p>
                <p className="text-xs text-blue-600">Clear water indicator</p>
              </div>
              <div>
                <p className="text-blue-800">E. coli: 0 CFU/100ml</p>
                <p className="text-xs text-blue-600">No bacterial contamination</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}