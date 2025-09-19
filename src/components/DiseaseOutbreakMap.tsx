import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { MapPin, AlertTriangle } from 'lucide-react';

export function DiseaseOutbreakMap() {
  const outbreakData = [
    { district: 'Dimapur', state: 'Nagaland', risk: 'Critical', cases: 45, disease: 'Cholera' },
    { district: 'Tinsukia', state: 'Assam', risk: 'High', cases: 32, disease: 'Diarrhea' },
    { district: 'West Tripura', state: 'Tripura', risk: 'High', cases: 28, disease: 'Typhoid' },
    { district: 'East Khasi Hills', state: 'Meghalaya', risk: 'Medium', cases: 19, disease: 'Hepatitis A' },
    { district: 'Papum Pare', state: 'Arunachal Pradesh', risk: 'Medium', cases: 15, disease: 'Diarrhea' },
    { district: 'Churachandpur', state: 'Manipur', risk: 'Low', cases: 8, disease: 'Diarrhea' },
    { district: 'Lunglei', state: 'Mizoram', risk: 'Low', cases: 6, disease: 'Typhoid' }
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Critical': return 'bg-red-500';
      case 'High': return 'bg-orange-500';
      case 'Medium': return 'bg-yellow-500';
      case 'Low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getRiskBadgeVariant = (risk: string) => {
    switch (risk) {
      case 'Critical': return 'destructive';
      case 'High': return 'destructive';
      case 'Medium': return 'secondary';
      case 'Low': return 'outline';
      default: return 'outline';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <MapPin className="h-5 w-5 text-blue-600" />
          <span>Disease Outbreak Hotspots - NER Region</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Map Visualization Placeholder */}
          <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-lg p-6 border-2 border-dashed border-gray-300">
            <div className="text-center text-gray-600 mb-4">
              <MapPin className="h-12 w-12 mx-auto mb-2 text-gray-400" />
              <p className="text-sm">Interactive Map Visualization</p>
              <p className="text-xs text-gray-500">Real-time outbreak tracking across NER states</p>
            </div>
            
            {/* District Risk Indicators */}
            <div className="grid grid-cols-2 gap-2">
              {outbreakData.slice(0, 4).map((location, index) => (
                <div key={index} className="flex items-center space-x-2 bg-white p-2 rounded">
                  <div className={`w-3 h-3 rounded-full ${getRiskColor(location.risk)}`}></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium truncate">{location.district}</p>
                    <p className="text-xs text-gray-500">{location.cases} cases</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Detailed Outbreak List */}
          <div className="space-y-2">
            <h4 className="font-medium text-sm text-gray-700">Current Outbreaks by District</h4>
            {outbreakData.map((outbreak, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  {outbreak.risk === 'Critical' && (
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                  )}
                  <div>
                    <p className="text-sm font-medium">{outbreak.district}, {outbreak.state}</p>
                    <p className="text-xs text-gray-600">{outbreak.disease} - {outbreak.cases} confirmed cases</p>
                  </div>
                </div>
                <Badge variant={getRiskBadgeVariant(outbreak.risk)}>
                  {outbreak.risk}
                </Badge>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center space-x-4 text-xs text-gray-600 pt-2 border-t">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span>Critical</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <span>High</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span>Medium</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Low</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}