import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { TrendingUp, Brain, Calendar, Target, AlertTriangle, BarChart3 } from 'lucide-react';

export function PredictionDashboard() {
  const predictions = [
    {
      district: 'Dimapur',
      state: 'Nagaland',
      disease: 'Cholera',
      probability: 87,
      timeframe: '3-5 days',
      factors: ['Heavy rainfall', 'Poor sanitation', 'Contaminated wells'],
      confidence: 'High',
      preventiveMeasures: ['Water chlorination', 'Community awareness', 'Medical team deployment']
    },
    {
      district: 'Tinsukia',
      state: 'Assam',
      disease: 'Diarrhea',
      probability: 72,
      timeframe: '1-2 weeks',
      factors: ['Monsoon flooding', 'Open defecation', 'River contamination'],
      confidence: 'Medium',
      preventiveMeasures: ['Water purification tablets', 'Hygiene education', 'Sanitation improvement']
    },
    {
      district: 'East Khasi Hills',
      state: 'Meghalaya',
      disease: 'Typhoid',
      probability: 65,
      timeframe: '2-3 weeks',
      factors: ['Tourist season', 'Food handling', 'Water storage issues'],
      confidence: 'Medium',
      preventiveMeasures: ['Food safety training', 'Water quality monitoring', 'Vaccination drive']
    }
  ];

  const modelMetrics = [
    { metric: 'Prediction Accuracy', value: '84.2%', trend: '+2.1%' },
    { metric: 'Early Detection Rate', value: '91.7%', trend: '+5.3%' },
    { metric: 'False Positive Rate', value: '12.3%', trend: '-1.8%' },
    { metric: 'Response Time Improvement', value: '67%', trend: '+12%' }
  ];

  const getRiskColor = (probability: number) => {
    if (probability >= 80) return 'text-red-600 bg-red-100';
    if (probability >= 60) return 'text-orange-600 bg-orange-100';
    if (probability >= 40) return 'text-yellow-600 bg-yellow-100';
    return 'text-green-600 bg-green-100';
  };

  const getRiskLevel = (probability: number) => {
    if (probability >= 80) return 'Critical';
    if (probability >= 60) return 'High';
    if (probability >= 40) return 'Medium';
    return 'Low';
  };

  return (
    <div className="space-y-6">
      {/* AI Model Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {modelMetrics.map((metric, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{metric.metric}</p>
                  <p className="text-2xl font-bold">{metric.value}</p>
                </div>
                <div className="text-right">
                  <Badge variant="outline" className="text-green-600">
                    {metric.trend}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* AI Prediction Results */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Brain className="h-5 w-5 text-purple-600" />
              <span>AI-Powered Outbreak Predictions</span>
            </div>
            <div className="flex space-x-2">
              <Button size="sm" variant="outline">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Model Details
              </Button>
              <Button size="sm">
                <AlertTriangle className="h-4 w-4 mr-2" />
                Send Alerts
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {predictions.map((prediction, index) => (
              <div key={index} className="border rounded-lg p-6 bg-gradient-to-r from-purple-50 to-blue-50">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-lg">{prediction.district}, {prediction.state}</h4>
                    <p className="text-gray-600">Predicted Disease: <span className="font-medium">{prediction.disease}</span></p>
                  </div>
                  <div className="text-right">
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(prediction.probability)}`}>
                      {prediction.probability}% Risk
                    </div>
                    <Badge variant="outline" className="mt-1">
                      {prediction.confidence} Confidence
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Timeline */}
                  <div>
                    <h5 className="font-medium text-gray-800 mb-2 flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      Expected Timeframe
                    </h5>
                    <p className="text-sm text-gray-600">{prediction.timeframe}</p>
                  </div>

                  {/* Risk Factors */}
                  <div>
                    <h5 className="font-medium text-gray-800 mb-2 flex items-center">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Contributing Factors
                    </h5>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {prediction.factors.map((factor, factorIndex) => (
                        <li key={factorIndex} className="flex items-center">
                          <span className="w-1 h-1 bg-orange-400 rounded-full mr-2"></span>
                          {factor}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Preventive Measures */}
                  <div>
                    <h5 className="font-medium text-gray-800 mb-2 flex items-center">
                      <Target className="h-4 w-4 mr-2" />
                      Recommended Actions
                    </h5>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {prediction.preventiveMeasures.map((measure, measureIndex) => (
                        <li key={measureIndex} className="flex items-center">
                          <span className="w-1 h-1 bg-green-400 rounded-full mr-2"></span>
                          {measure}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3 mt-4 pt-4 border-t border-gray-200">
                  <Button size="sm" variant="destructive">
                    Deploy Intervention Team
                  </Button>
                  <Button size="sm" variant="outline">
                    Alert District Collector
                  </Button>
                  <Button size="sm" variant="outline">
                    Send Community Alerts
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Model Information */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg border">
            <h5 className="font-medium text-gray-800 mb-3">AI Model Information</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-700"><strong>Model Type:</strong> Ensemble Learning (Random Forest + LSTM)</p>
                <p className="text-gray-700"><strong>Training Data:</strong> 5 years of health records, weather data, water quality</p>
                <p className="text-gray-700"><strong>Last Updated:</strong> 2 hours ago</p>
              </div>
              <div>
                <p className="text-gray-700"><strong>Data Sources:</strong> ASHA reports, clinic records, satellite data</p>
                <p className="text-gray-700"><strong>Prediction Horizon:</strong> 1-30 days</p>
                <p className="text-gray-700"><strong>Geographic Coverage:</strong> All NER states</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Seasonal Trends */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="h-5 w-5 text-green-600" />
            <span>Seasonal Disease Pattern Analysis</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h5 className="font-medium mb-3">Monsoon Season (June-September)</h5>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Diarrhea</span>
                  <span className="text-sm font-medium text-red-600">+340% increase</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Cholera</span>
                  <span className="text-sm font-medium text-red-600">+580% increase</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Typhoid</span>
                  <span className="text-sm font-medium text-orange-600">+125% increase</span>
                </div>
              </div>
            </div>
            <div>
              <h5 className="font-medium mb-3">Post-Monsoon (October-November)</h5>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Hepatitis A</span>
                  <span className="text-sm font-medium text-orange-600">+78% increase</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Vector-borne diseases</span>
                  <span className="text-sm font-medium text-yellow-600">+45% increase</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}