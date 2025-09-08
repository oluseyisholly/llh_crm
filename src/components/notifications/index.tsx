import React from 'react';

const notifications = [
    {
        date: 'Fri 27th may, 2020',
        items: [
            {
                text: 'Investor olu martins, Ikoyi Central, 2 plots',
                tag: 'OFFER REQUEST',
                time: '1hr ago',
                tagColor: 'bg-gray-200 text-gray-600'
            },
            {
                text: 'Investor olu martins, Ikoyi Central, 2 plots',
                tag: 'OFFER APPROVED',
                time: '1hr ago',
                tagColor: 'bg-gray-200 text-gray-600'
            },
            {
                text: 'Investor olu martins, Ikoyi Central, 2 plots',
                tag: 'OFFER SENT',
                time: '2hr ago',
                tagColor: 'bg-gray-200 text-gray-600'
            }
        ]
    },
    {
        date: 'Thu 26th may, 2020',
        items: [
            {
                text: '200,000,000 olu martins, Ikoyi Central, 2 plots',
                tag: 'TRANSACTION',
                time: '1hr ago',
                tagColor: 'bg-blue-500 text-white'
            },
            {
                text: '200,000,000 olu martins, Ikoyi Central, 2 plots',
                tag: 'TRANSACTION',
                time: '1hr ago',
                tagColor: 'bg-blue-500 text-white'
            }
        ]
    },
    {
        date: 'Wed 25th may, 2020',
        items: [
            {
                text: 'Olu martins, Ikoyi Central, 2 plots',
                tag: 'PAID-PART',
                time: '1hr ago',
                tagColor: 'bg-blue-500 text-white'
            },
            {
                text: 'Olu martins, Community Hub, 2 plots',
                tag: 'PAID-FULLY',
                time: '1hr ago',
                tagColor: 'bg-green-500 text-white'
            }
        ]
    }
];

const NotificationBox = () => {
    return (
        <div className="w-[400px] bg-white shadow-lg border border-gray-200 rounded-md">
            {/* Header */}
            <div className="flex justify-between items-center px-4 py-3 border-b border-gray-200">
                <h2 className="text-lg font-semibold">Notification</h2>
                <button className="text-blue-500 text-sm font-medium hover:underline">Clear all</button>
            </div>

            {/* Notification List */}
            <div className="max-h-[500px] overflow-y-auto">
                {notifications.map((section, idx) => (
                    <div key={idx} className="px-4 py-3">
                        {/* Date */}
                        <p className="text-sm text-gray-500 mb-2">{section.date}</p>

                        {/* Items */}
                        <div className="space-y-4">
                            {section.items.map((item, i) => (
                                <div key={i} className="flex items-start justify-between text-sm text-gray-700">
                                    <div className="flex gap-2">
                                        {/* Green Dot */}
                                        <span className="w-2 h-2 rounded-full bg-green-500 mt-2"></span>
                                        <div>
                                            <p>{item.text}</p>
                                            <span
                                                className={`inline-block mt-1 px-2 py-0.5 text-xs font-medium rounded ${item.tagColor}`}
                                            >
                                                {item.tag}
                                            </span>
                                        </div>
                                    </div>
                                    <span className="text-xs text-gray-400 whitespace-nowrap">{item.time}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NotificationBox;
