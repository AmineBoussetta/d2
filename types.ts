import React from 'react';

export interface BubbleProps {
  className?: string;
  onClick?: () => void;
}

export interface DesignShowcaseProps {
  title: string;
  description: string;
  component: React.ReactNode;
}