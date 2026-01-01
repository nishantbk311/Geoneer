
import React from 'react';
import { Globe, Map, Satellite, Layers, ShieldCheck, Cpu, FileText, Briefcase, Users, UserCheck, Route, Building2 } from 'lucide-react';

export const COLORS = {
  primary: '#00B300',
  primaryDark: '#008000',
  bgDark: '#0a0a0a',
  surface: '#121212',
  accent: '#1ED760'
};

export const SERVICES = [
  {
    title: 'GIS Analysis',
    description: 'Advanced spatial modeling and predictive analytics to drive informed business decisions with geographic context.',
    icon: <Map className="w-8 h-8" />,
  },
  {
    title: 'Remote Sensing',
    description: 'High-resolution satellite imagery processing and land-cover classification using AI-powered edge algorithms.',
    icon: <Satellite className="w-8 h-8" />,
  },
  {
    title: 'Digital Twin',
    description: 'Creating precise 3D replicas of physical environments for real-time monitoring and simulation of infrastructure.',
    icon: <Layers className="w-8 h-8" />,
  },
  {
    title: 'Precision Surveying',
    description: 'Sub-centimeter accurate mapping using drone LiDAR and terrestrial scanning for engineering excellence.',
    icon: <Globe className="w-8 h-8" />,
  },
  {
    title: 'Data Sovereignty',
    description: 'Secure, localized storage solutions for sensitive geospatial assets with enterprise-grade encryption.',
    icon: <ShieldCheck className="w-8 h-8" />,
  },
  {
    title: 'Automated ML',
    description: 'Training custom models for object detection and change monitoring across vast temporal spatial datasets.',
    icon: <Cpu className="w-8 h-8" />,
  }
];

export const PORTFOLIO_ITEMS = [
  { 
    label: 'On Going Projects', 
    value: '1', 
    icon: <FileText className="w-10 h-10" />,
    colorType: 'A' // Aligns with the dark green/teal cells
  },
  { 
    label: 'Completed Projects', 
    value: '0', 
    icon: <Briefcase className="w-10 h-10" />,
    colorType: 'B' // Aligns with the dark blue/navy cells
  },
  { 
    label: 'Number of Employees', 
    value: '4', 
    icon: <Users className="w-10 h-10" />,
    colorType: 'A'
  },
  { 
    label: 'Number of OSM Mappers', 
    value: '12', 
    icon: <UserCheck className="w-10 h-10" />,
    colorType: 'B'
  },
  { 
    label: 'Total km of roads mapped', 
    value: '450+', 
    icon: <Route className="w-10 h-10" />,
    colorType: 'A'
  },
  { 
    label: 'Total Buildings edits', 
    value: '2.5k+', 
    icon: <Building2 className="w-10 h-10" />,
    colorType: 'B'
  }
];
