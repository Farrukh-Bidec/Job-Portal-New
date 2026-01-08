import React from 'react';

// Simple bar chart component since we might not want to install heavy charting libraries
export const SimpleBarChart = ({ data, color = 'blue' }: { data: { label: string; value: number }[]; color?: string }) => {
    const maxValue = Math.max(...data.map(d => d.value));

    return (
        <div className="flex items-end gap-2 h-48 w-full">
            {data.map((item, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-2 group">
                    <div className="relative w-full flex items-end justify-center h-full bg-gray-50 rounded-lg overflow-hidden">
                        <div
                            className={`w-full mx-1 rounded-t-lg transition-all duration-500 ${color === 'blue' ? 'bg-blue-500 group-hover:bg-blue-600' :
                                color === 'green' ? 'bg-green-500 group-hover:bg-green-600' :
                                    'bg-purple-500 group-hover:bg-purple-600'
                                }`}
                            style={{ height: `${(item.value / (maxValue || 1)) * 100}%` }}
                        ></div>
                        {/* Tooltip */}
                        <div className="absolute opacity-0 group-hover:opacity-100 bottom-full mb-2 bg-gray-900 text-white text-xs py-1 px-2 rounded pointer-events-none transition-opacity">
                            {item.value}
                        </div>
                    </div>
                    <span className="text-xs text-gray-500 font-medium truncate w-full text-center">{item.label}</span>
                </div>
            ))}
        </div>
    );
};
