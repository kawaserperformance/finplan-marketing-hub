
import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Legend, Tooltip, ResponsiveContainer, Line, ComposedChart, ReferenceLine, ReferenceArea } from 'recharts';
import CustomTooltip from '../CustomTooltip';
import { translateKey } from '../chartUtils';
import { useIsMobile } from '@/hooks/use-mobile';

interface AreaChartComponentProps {
  data: any[];
  dataKeys: string[];
  colors: string[];
  yAxisLabel: string;
  isAnimating?: boolean;
  allowZoom?: boolean;
  tooltipFormatter?: (value: any) => string;
  type?: 'area' | 'line';
  yAxisDomain?: [number, number];
}

const AreaChartComponent = ({ 
  data, 
  dataKeys, 
  colors, 
  yAxisLabel, 
  isAnimating = false,
  allowZoom = false,
  tooltipFormatter,
  type = 'area',
  yAxisDomain
}: AreaChartComponentProps) => {
  const [refAreaLeft, setRefAreaLeft] = useState<string | null>(null);
  const [refAreaRight, setRefAreaRight] = useState<string | null>(null);
  const [isZooming, setIsZooming] = useState<boolean>(false);
  const [dataIndexRange, setDataIndexRange] = useState<[number, number]>([0, data.length - 1]);
  
  // اختيار نوع المخطط المناسب استنادًا على المعلمة
  const ChartComponent = type === 'line' ? ComposedChart : AreaChart;
  const isMobile = useIsMobile();
  
  // تعديل البيانات للعرض على الأجهزة المحمولة إذا لزم الأمر
  const visibleData = isMobile && data.length > 5 && !isZooming
    ? data.filter((_, index) => index % Math.ceil(data.length / 5) === 0 || index === data.length - 1)
    : data.slice(dataIndexRange[0], dataIndexRange[1] + 1);
  
  // تحديد بيانات توقعية للتمييز في الرسم البياني
  const projectionStartIndex = data.findIndex(item => item.projection === true);
  const hasProjections = projectionStartIndex !== -1;

  // التعامل مع بدء التكبير/التصغير
  const handleMouseDown = (e: any) => {
    if (!allowZoom || !e || !e.activeLabel) return;
    setRefAreaLeft(e.activeLabel);
    setIsZooming(true);
  };

  // التعامل مع حركة الماوس أثناء التكبير/التصغير
  const handleMouseMove = (e: any) => {
    if (!isZooming || !e || !e.activeLabel) return;
    setRefAreaRight(e.activeLabel);
  };

  // التعامل مع إنهاء التكبير/التصغير
  const handleMouseUp = () => {
    if (!isZooming || !refAreaLeft || !refAreaRight) {
      setIsZooming(false);
      return;
    }

    // تحديد نطاق التكبير/التصغير
    const leftIndex = data.findIndex(item => item.name === refAreaLeft);
    const rightIndex = data.findIndex(item => item.name === refAreaRight);

    if (leftIndex !== -1 && rightIndex !== -1) {
      const start = Math.min(leftIndex, rightIndex);
      const end = Math.max(leftIndex, rightIndex);
      
      // تطبيق التكبير فقط إذا تم تحديد أكثر من نقطة بيانات واحدة
      if (end > start) {
        setDataIndexRange([start, end]);
      }
    }

    // إعادة تعيين متغيرات منطقة المرجع
    setRefAreaLeft(null);
    setRefAreaRight(null);
    setIsZooming(false);
  };

  // إعادة تعيين التكبير/التصغير
  const resetZoom = () => {
    setDataIndexRange([0, data.length - 1]);
  };

  return (
    <div className="relative h-full">
      {isZooming !== dataIndexRange[0] !== 0 || dataIndexRange[1] !== data.length - 1 ? (
        <button 
          className="absolute top-2 right-2 z-10 text-xs bg-background/80 hover:bg-background text-muted-foreground hover:text-foreground py-1 px-2 rounded-md border"
          onClick={resetZoom}
        >
          إعادة ضبط التكبير
        </button>
      ) : null}
      
      <ResponsiveContainer width="100%" height="100%">
        <ChartComponent 
          data={visibleData} 
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        >
          <defs>
            {dataKeys.map((key, index) => (
              <linearGradient key={`gradient-${key}`} id={`color-${key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={colors[index % colors.length]} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={colors[index % colors.length]} stopOpacity={0.2}/>
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" opacity={0.6} />
          <XAxis 
            dataKey="name" 
            tick={{ fill: '#3e3f5f', fontSize: isMobile ? 10 : 12 }} 
            axisLine={{ stroke: '#e0e0e0' }}
            interval={isMobile && !isZooming ? "preserveStartEnd" : (visibleData.length > 10 ? 1 : 0)}
            tickMargin={5}
            padding={{ left: 5, right: 5 }}
          />
          <YAxis 
            label={yAxisLabel && !isMobile ? { 
              value: yAxisLabel, 
              angle: -90, 
              position: 'insideLeft', 
              style: { fill: '#3e3f5f', textAnchor: 'middle' } 
            } : undefined} 
            tick={{ fill: '#3e3f5f', fontSize: isMobile ? 10 : 12 }}
            axisLine={{ stroke: '#e0e0e0' }}
            tickFormatter={(value) => {
              if (value >= 1000000) return `${(value / 1000000).toFixed(0)}م`;
              if (value >= 1000) return `${(value / 1000).toFixed(0)}ألف`;
              return value;
            }}
            domain={yAxisDomain || ['auto', 'auto']}
          />
          <Tooltip 
            content={<CustomTooltip formatter={tooltipFormatter} />} 
            cursor={{ 
              stroke: '#aaa', 
              strokeWidth: 1, 
              strokeDasharray: '5 5' 
            }}
            wrapperStyle={{ zIndex: 100 }}
          />
          
          {/* عرض منطقة التوقعات الخاصة بالتصغير/التكبير إن وُجدت */}
          {isZooming && refAreaLeft && refAreaRight && (
            <ReferenceArea
              x1={refAreaLeft}
              x2={refAreaRight}
              strokeOpacity={0.3}
              fill="#8884d824"
            />
          )}

          {/* خطوط وتلوين مناطق البيانات الحالية والتوقعية */}
          {hasProjections && projectionStartIndex >= 0 && (
            <ReferenceLine
              x={data[projectionStartIndex].name}
              stroke="#FFD700"
              strokeDasharray="3 3"
              isFront={false}
              strokeWidth={1}
            >
              <Label
                value="بداية التوقعات"
                position="top"
                fill="#3e3f5f"
                fontSize={10}
              />
            </ReferenceLine>
          )}

          {dataKeys.map((key, index) => (
            type === 'line' ? (
              <Line 
                key={key} 
                type="monotone" 
                dataKey={key} 
                stroke={colors[index % colors.length]} 
                name={translateKey(key)}
                animationDuration={isAnimating ? 1200 : 0}
                animationBegin={0}
                isAnimationActive={isAnimating}
                dot={item => {
                  const isProjection = item.payload.projection;
                  return (
                    <circle
                      r={isProjection ? 3 : 3}
                      fill={isProjection ? "white" : "white"}
                      stroke={colors[index % colors.length]}
                      strokeWidth={isProjection ? 2 : 1.5}
                      strokeDasharray={isProjection ? "2 2" : "0 0"}
                    />
                  );
                }}
                activeDot={{ r: 6, stroke: colors[index % colors.length], fill: 'white', strokeWidth: 2 }}
                strokeWidth={isMobile ? 1.5 : 2}
              />
            ) : (
              <Area 
                key={key} 
                type="monotone" 
                dataKey={key} 
                stackId="1"
                stroke={colors[index % colors.length]} 
                fill={`url(#color-${key})`}
                name={translateKey(key)}
                animationDuration={isAnimating ? 1200 : 0}
                animationBegin={0}
                isAnimationActive={isAnimating}
                dot={item => {
                  const isProjection = item.payload.projection;
                  if (isMobile && !isZooming) return null;
                  return (
                    <circle
                      r={isProjection ? 3 : 3}
                      fill={isProjection ? "white" : "white"}
                      stroke={colors[index % colors.length]}
                      strokeWidth={isProjection ? 2 : 1.5}
                      strokeDasharray={isProjection ? "2 2" : "0 0"}
                    />
                  );
                }}
                activeDot={{ r: 6, stroke: colors[index % colors.length], fill: 'white', strokeWidth: 2 }}
                strokeWidth={isMobile ? 1.5 : 2}
              />
            )
          ))}
        </ChartComponent>
      </ResponsiveContainer>
    </div>
  );
};

export default AreaChartComponent;
