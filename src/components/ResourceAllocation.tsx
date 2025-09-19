import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Truck, Users, Package, MapPin, Clock, Target, CheckCircle, AlertCircle } from 'lucide-react';

export function ResourceAllocation() {
  const activeDeployments = [
    {
      id: 'MD001',
      team: 'Mobile Medical Unit Alpha',
      location: 'Dimapur, Nagaland',
      status: 'En Route',
      eta: '45 minutes',
      resources: ['5 Medical Staff', '200 ORS packets', 'Water purification tablets'],
      mission: 'Cholera outbreak response',
      priority: 'Critical'
    },
    {
      id: 'MD002',
      team: 'Rapid Response Team Beta',
      location: 'Tinsukia, Assam',
      status: 'On Site',
      eta: 'Arrived',
      resources: ['3 Doctors', '2 Nurses', 'Diagnostic equipment'],
      mission: 'Community health screening',
      priority: 'High'
    },
    {
      id: 'MD003',
      team: 'Water Quality Assessment Unit',
      location: 'East Khasi Hills, Meghalaya',
      status: 'Preparing',
      eta: '2 hours',
      resources: ['Water testing kits', 'Chlorination supplies', '2 Technicians'],
      mission: 'Water source decontamination',
      priority: 'Medium'
    }
  ];

  const resourceInventory = [
    { item: 'ORS Packets', available: 2840, allocated: 560, unit: 'packets', threshold: 1000 },
    { item: 'Water Purification Tablets', available: 1250, allocated: 320, unit: 'bottles', threshold: 500 },
    { item: 'Rapid Diagnostic Kits', available: 89, allocated: 23, unit: 'kits', threshold: 50 },
    { item: 'Antibiotics (Ciprofloxacin)', available: 450, allocated: 78, unit: 'strips', threshold: 200 },
    { item: 'IV Fluids', available: 234, allocated: 67, unit: 'bags', threshold: 100 },
    { item: 'Chlorination Tablets', available: 890, allocated: 145, unit: 'tablets', threshold: 300 }
  ];

  const medicalTeams = [
    { 
      team: 'Team Alpha', 
      location: 'Guwahati Base', 
      status: 'Available', 
      personnel: '2 Doctors, 3 Nurses, 1 Lab Tech',
      specialization: 'Infectious Diseases'
    },
    { 
      team: 'Team Beta', 
      location: 'Tinsukia', 
      status: 'Deployed', 
      personnel: '1 Doctor, 2 Nurses, 1 Paramedic',
      specialization: 'Emergency Response'
    },
    { 
      team: 'Team Gamma', 
      location: 'Shillong Base', 
      status: 'Available', 
      personnel: '3 Doctors, 2 Nurses',
      specialization: 'Preventive Care'
    },
    { 
      team: 'Team Delta', 
      location: 'Dimapur', 
      status: 'Deployed', 
      personnel: '2 Doctors, 4 Nurses, 1 Lab Tech',
      specialization: 'Outbreak Control'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Critical': return 'destructive';
      case 'High': return 'destructive';
      case 'Medium': return 'secondary';
      case 'Low': return 'outline';
      case 'En Route': return 'secondary';
      case 'On Site': return 'default';
      case 'Preparing': return 'outline';
      case 'Available': return 'outline';
      case 'Deployed': return 'default';
      default: return 'outline';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'On Site':
      case 'Deployed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'En Route':
        return <Truck className="h-4 w-4 text-blue-500" />;
      case 'Critical':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getInventoryStatus = (available: number, threshold: number) => {
    if (available <= threshold) return { color: 'text-red-600', status: 'Low Stock' };
    if (available <= threshold * 1.5) return { color: 'text-yellow-600', status: 'Monitor' };
    return { color: 'text-green-600', status: 'Adequate' };
  };

  return (
    <div className="space-y-6">
      {/* Resource Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-sm font-medium">Medical Teams</p>
                <p className="text-2xl font-bold text-blue-600">4</p>
                <p className="text-xs text-gray-500">2 deployed, 2 available</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Truck className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm font-medium">Active Deployments</p>
                <p className="text-2xl font-bold text-green-600">3</p>
                <p className="text-xs text-gray-500">Real-time tracking</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Package className="h-5 w-5 text-purple-500" />
              <div>
                <p className="text-sm font-medium">Supply Items</p>
                <p className="text-2xl font-bold text-purple-600">6,753</p>
                <p className="text-xs text-gray-500">Total inventory</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-orange-500" />
              <div>
                <p className="text-sm font-medium">Response Time</p>
                <p className="text-2xl font-bold text-orange-600">38m</p>
                <p className="text-xs text-gray-500">Average deployment</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Deployments */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Truck className="h-5 w-5 text-blue-600" />
              <span>Active Medical Deployments</span>
            </div>
            <Button size="sm">
              <Target className="h-4 w-4 mr-2" />
              Deploy New Team
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {activeDeployments.map((deployment) => (
              <div key={deployment.id} className="border rounded-lg p-4 bg-gradient-to-r from-blue-50 to-green-50">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(deployment.status)}
                    <div>
                      <h4 className="font-medium">{deployment.team}</h4>
                      <p className="text-sm text-gray-600 flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {deployment.location}
                      </p>
                      <p className="text-sm text-gray-700 font-medium">{deployment.mission}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={getStatusColor(deployment.status)}>
                      {deployment.status}
                    </Badge>
                    <Badge variant={getStatusColor(deployment.priority)} className="ml-2">
                      {deployment.priority}
                    </Badge>
                    <p className="text-xs text-gray-500 mt-1">
                      ETA: {deployment.eta}
                    </p>
                  </div>
                </div>

                <div className="mb-4">
                  <h5 className="text-sm font-medium text-gray-700 mb-2">Deployed Resources</h5>
                  <div className="flex flex-wrap gap-2">
                    {deployment.resources.map((resource, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {resource}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-3 pt-3 border-t border-gray-200">
                  <Button size="sm" variant="outline">
                    Track Location
                  </Button>
                  <Button size="sm" variant="outline">
                    Contact Team
                  </Button>
                  <Button size="sm" variant="outline">
                    Update Status
                  </Button>
                  {deployment.status !== 'On Site' && (
                    <Button size="sm" variant="destructive">
                      Recall Team
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Resource Inventory */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Package className="h-5 w-5 text-green-600" />
              <span>Medical Supply Inventory</span>
            </div>
            <Button size="sm" variant="outline">
              Request Supplies
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {resourceInventory.map((item, index) => {
              const inventoryStatus = getInventoryStatus(item.available, item.threshold);
              const utilizationRate = (item.allocated / (item.available + item.allocated)) * 100;
              
              return (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium">{item.item}</h5>
                    <Badge variant={inventoryStatus.status === 'Low Stock' ? 'destructive' : 'outline'}>
                      {inventoryStatus.status}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Available</p>
                      <p className={`font-medium ${inventoryStatus.color}`}>
                        {item.available} {item.unit}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-600">Allocated</p>
                      <p className="font-medium text-blue-600">
                        {item.allocated} {item.unit}
                      </p>
                    </div>
                  </div>
                  
                  <div className="mt-3">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>Utilization Rate</span>
                      <span>{utilizationRate.toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full" 
                        style={{ width: `${Math.min(utilizationRate, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Medical Teams Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-purple-600" />
            <span>Medical Teams Status</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {medicalTeams.map((team, index) => (
              <div key={index} className="border rounded-lg p-4 bg-white">
                <div className="flex items-center justify-between mb-3">
                  <h5 className="font-medium">{team.team}</h5>
                  <Badge variant={getStatusColor(team.status)}>
                    {team.status}
                  </Badge>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-3 w-3 mr-2" />
                    {team.location}
                  </div>
                  <div>
                    <p className="text-gray-600">Personnel:</p>
                    <p className="font-medium">{team.personnel}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Specialization:</p>
                    <p className="font-medium text-blue-600">{team.specialization}</p>
                  </div>
                </div>
                
                <div className="flex space-x-2 mt-4 pt-3 border-t border-gray-200">
                  {team.status === 'Available' ? (
                    <Button size="sm" variant="default">
                      Deploy Team
                    </Button>
                  ) : (
                    <Button size="sm" variant="outline">
                      Contact Team
                    </Button>
                  )}
                  <Button size="sm" variant="outline">
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Resource Allocation Strategy */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="h-5 w-5 text-indigo-600" />
            <span>Automated Resource Allocation Strategy</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h5 className="font-medium mb-3">Allocation Priorities</h5>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Critical Outbreaks</span>
                  <Badge variant="destructive">Immediate</Badge>
                </div>
                <div className="flex justify-between">
                  <span>High-Risk Areas</span>
                  <Badge variant="secondary">Within 2 hours</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Preventive Measures</span>
                  <Badge variant="outline">Within 24 hours</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Routine Monitoring</span>
                  <Badge variant="outline">Scheduled</Badge>
                </div>
              </div>
            </div>
            
            <div>
              <h5 className="font-medium mb-3">AI-Driven Optimization</h5>
              <div className="text-sm text-gray-600 space-y-2">
                <p>• Real-time demand forecasting based on outbreak predictions</p>
                <p>• Optimal route planning for mobile medical units</p>
                <p>• Dynamic inventory management with automated reordering</p>
                <p>• Personnel allocation based on expertise and availability</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}