'use client';

import { CheckCircle, Clock } from 'lucide-react';

interface TimelineItem {
  status: string;
  date: string;
  completed: boolean;
}

interface OrderTimelineProps {
  timeline: TimelineItem[];
}

export function OrderTimeline({ timeline }: OrderTimelineProps) {
  return (
    <div className="space-y-4">
      {timeline.map((item, index) => (
        <div key={index} className="flex gap-4">
          <div className="relative flex flex-col items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              item.completed
                ? 'bg-green-100 text-green-600'
                : 'bg-gray-100 text-gray-400'
            }`}>
              {item.completed ? (
                <CheckCircle size={24} />
              ) : (
                <Clock size={24} />
              )}
            </div>
            {index < timeline.length - 1 && (
              <div className={`w-1 h-12 my-2 ${
                item.completed ? 'bg-green-200' : 'bg-gray-200'
              }`}></div>
            )}
          </div>
          <div className="flex-1 py-2">
            <p className={`font-semibold ${
              item.completed ? 'text-gray-900' : 'text-gray-600'
            }`}>
              {item.status}
            </p>
            <p className="text-sm text-gray-500">{item.date}</p>
          </div>
        </div>
      ))}
    </div>
  );
}