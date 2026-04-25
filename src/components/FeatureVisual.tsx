import { useState, useEffect, Fragment } from 'react';
import { FeatureVisual as FeatureVisualType, ChartDataset, MetricData, TimelineData } from '../types';

interface FeatureVisualProps {
  visual: FeatureVisualType;
  isVisible?: boolean;
  isHovered?: boolean;
  className?: string;
}

export function FeatureVisual({ 
  visual, 
  isVisible = false, 
  isHovered = false,
  className = '' 
}: FeatureVisualProps): JSX.Element {
  const [animationProgress, setAnimationProgress] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isVisible && visual.animated) {
      setIsAnimating(true);
      const duration = 1500;
      const startTime = Date.now();
      
      const animate = (): void => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        setAnimationProgress(progress);
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setIsAnimating(false);
        }
      };
      
      requestAnimationFrame(animate);
    }
  }, [isVisible, visual.animated]);

  const getColorScheme = (scheme: string) => {
    const schemes = {
      blue: {
        primary: '#3B82F6',
        secondary: '#93C5FD',
        tertiary: '#DBEAFE',
        accent: '#1D4ED8',
        background: 'from-blue-50 to-blue-100'
      },
      green: {
        primary: '#10B981',
        secondary: '#6EE7B7',
        tertiary: '#D1FAE5',
        accent: '#047857',
        background: 'from-green-50 to-green-100'
      },
      amber: {
        primary: '#F59E0B',
        secondary: '#FCD34D',
        tertiary: '#FEF3C7',
        accent: '#D97706',
        background: 'from-amber-50 to-amber-100'
      },
      purple: {
        primary: '#8B5CF6',
        secondary: '#C4B5FD',
        tertiary: '#EDE9FE',
        accent: '#7C3AED',
        background: 'from-purple-50 to-purple-100'
      },
      red: {
        primary: '#EF4444',
        secondary: '#FCA5A5',
        tertiary: '#FEE2E2',
        accent: '#DC2626',
        background: 'from-red-50 to-red-100'
      },
      indigo: {
        primary: '#6366F1',
        secondary: '#A5B4FC',
        tertiary: '#E0E7FF',
        accent: '#4F46E5',
        background: 'from-indigo-50 to-indigo-100'
      }
    };
    return schemes[scheme as keyof typeof schemes] || schemes.blue;
  };

  const colors = getColorScheme(visual.colorScheme);

  const renderChart = (): JSX.Element => {
    const dataset = visual.data.datasets?.[0];
    if (!dataset) return <div>No data available</div>;

    const maxValue = Math.max(...dataset.data);
    const minValue = Math.min(...dataset.data);
    const range = maxValue - minValue;

    return (
      <div className={`bg-gradient-to-br ${colors.background} rounded-2xl p-6 border border-slate-200`}>
        <div className="flex items-center justify-between mb-6">
          <h4 className="font-semibold text-slate-800">{dataset.label}</h4>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: dataset.color }}></div>
            <span className="text-sm text-slate-600">Trend</span>
          </div>
        </div>
        
        <div className="h-32 flex items-end space-x-2">
          {dataset.data.map((value, index) => {
            const height = ((value - minValue) / range) * 100;
            const animatedHeight = visual.animated ? height * animationProgress : height;
            
            return (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div 
                  className="w-full rounded-t-lg transition-all duration-300 hover:opacity-80"
                  style={{ 
                    backgroundColor: dataset.color,
                    height: `${animatedHeight}%`,
                    minHeight: '8px'
                  }}
                ></div>
                <span className="text-xs text-slate-500 mt-2">
                  {visual.data.labels?.[index] || `${index + 1}`}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderHeatmap = (): JSX.Element => {
    const heatmapData = visual.data.heatmap;
    if (!heatmapData) return <div>No heatmap data available</div>;

    return (
      <div className={`bg-gradient-to-br ${colors.background} rounded-2xl p-6 border border-slate-200`}>
        <h4 className="font-semibold text-slate-800 mb-4">Workflow Bottlenecks</h4>
        
        <div className="grid gap-2" style={{ gridTemplateColumns: `auto repeat(${heatmapData.columns.length}, 1fr)` }}>
          {/* Header row */}
          <div></div>
          {heatmapData.columns.map(col => (
            <div key={col} className="text-xs font-medium text-slate-600 text-center py-2">
              {col}
            </div>
          ))}
          
          {/* Data rows */}
          {heatmapData.rows.map((row, rowIndex) => (
            <Fragment key={row}>
              <div className="text-xs font-medium text-slate-600 py-2 pr-3">
                {row}
              </div>
              {heatmapData.values[rowIndex]?.map((value, colIndex) => {
                const intensity = value / heatmapData.maxValue;
                const animatedIntensity = visual.animated ? intensity * animationProgress : intensity;
                
                return (
                  <div
                    key={`${rowIndex}-${colIndex}`}
                    className="aspect-square rounded-lg transition-all duration-300 hover:scale-110 cursor-pointer"
                    style={{
                      backgroundColor: colors.primary,
                      opacity: animatedIntensity * 0.8 + 0.1
                    }}
                    title={`${row} - ${heatmapData.columns[colIndex]}: ${value}`}
                  ></div>
                );
              })}
            </Fragment>
          ))}
        </div>
      </div>
    );
  };

  const renderTimeline = (): JSX.Element => {
    const timelineData = visual.data.timeline;
    if (!timelineData) return <div>No timeline data available</div>;

    return (
      <div className={`bg-gradient-to-br ${colors.background} rounded-2xl p-6 border border-slate-200`}>
        <h4 className="font-semibold text-slate-800 mb-6">Project Timeline</h4>
        
        <div className="space-y-4">
          {timelineData.map((item, index) => {
            const progress = visual.animated ? Math.min(animationProgress * 1.5 - index * 0.2, 1) : 1;
            const isVisible = progress > 0;
            
            return (
              <div 
                key={item.date}
                className={`flex items-center transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                }`}
              >
                <div className="flex items-center mr-4">
                  <div 
                    className={`w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                      item.status === 'completed' ? 'bg-green-500 border-green-500' :
                      item.status === 'in-progress' ? 'bg-blue-500 border-blue-500' :
                      'bg-slate-300 border-slate-300'
                    }`}
                  ></div>
                  <div className="w-16 h-0.5 bg-slate-300 ml-2"></div>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-slate-800">{item.label}</span>
                    <span className="text-sm text-slate-500">{item.date}</span>
                  </div>
                  <div className="mt-1 bg-slate-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full transition-all duration-1000"
                      style={{ 
                        backgroundColor: colors.primary,
                        width: `${item.value * progress}%`
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderDashboard = (): JSX.Element => {
    const metrics = visual.data.metrics;
    if (!metrics) return <div>No metrics data available</div>;

    return (
      <div className={`bg-gradient-to-br ${colors.background} rounded-2xl p-6 border border-slate-200`}>
        <h4 className="font-semibold text-slate-800 mb-6">DORA Metrics</h4>
        
        <div className="grid grid-cols-2 gap-4">
          {metrics.map((metric, index) => {
            const progress = visual.animated ? Math.min(animationProgress * 1.2 - index * 0.1, 1) : 1;
            const isVisible = progress > 0;
            
            return (
              <div 
                key={metric.label}
                className={`bg-white rounded-xl p-4 border border-slate-200 transition-all duration-500 hover:shadow-md ${
                  isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-600">{metric.label}</span>
                  {metric.trend && (
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      metric.trend === 'up' ? 'bg-green-100 text-green-700' :
                      metric.trend === 'down' ? 'bg-red-100 text-red-700' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {metric.trend === 'up' ? '↗' : metric.trend === 'down' ? '↘' : '→'}
                      {metric.change ? `${Math.abs(metric.change)}%` : ''}
                    </span>
                  )}
                </div>
                <div className="text-2xl font-bold" style={{ color: colors.primary }}>
                  {metric.value}
                </div>
                {metric.unit && (
                  <div className="text-xs text-slate-500 mt-1">{metric.unit}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderVisual = (): JSX.Element => {
    switch (visual.type) {
      case 'chart':
      case 'graph':
        return renderChart();
      case 'heatmap':
        return renderHeatmap();
      case 'timeline':
        return renderTimeline();
      case 'dashboard':
      case 'metric':
        return renderDashboard();
      default:
        return (
          <div className={`bg-gradient-to-br ${colors.background} rounded-2xl p-8 border border-slate-200 text-center`}>
            <div className="text-4xl mb-4">📊</div>
            <p className="text-slate-600">Interactive {visual.type} visualization</p>
          </div>
        );
    }
  };

  return (
    <div className={`transition-all duration-500 ${isHovered ? 'scale-[1.02]' : ''} ${className}`}>
      {renderVisual()}
      
      {visual.interactive && isHovered && (
        <div className="mt-3 text-center">
          <span className="text-xs text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            Interactive • Click to explore
          </span>
        </div>
      )}
    </div>
  );
}