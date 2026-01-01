
import React from 'react';

export interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  delay: number;
}

export interface StatItem {
  label: string;
  value: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export interface AnalysisResult {
  title: string;
  summary: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  metrics: {
    label: string;
    value: number;
    unit: string;
  }[];
}