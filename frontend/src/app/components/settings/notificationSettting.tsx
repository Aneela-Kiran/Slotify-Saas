import React from 'react'
import {Bell ,  Mail ,Smartphone ,Globe,CheckLine ,User} from 'lucide-react'
import {Switch} from '@/app/components/ui/switch'

const notificaionData =[
    {
        title:'Email Notifications',
        icon:<Mail strokeWidth={0.75}/>,
        desc:'Receive email updates'

    },
    {
        title:'Push Notifications',
        icon:<Smartphone strokeWidth={0.75} />,
        desc:'Mobile and desktop alerts'

    },
    {
        title:'Scheduled Post Reminders',
        icon:<Globe strokeWidth={0.75}/>,
        desc:'Alerts before posts go live'

    },
    {
        title:'Published Post Confirmations',
        icon:<CheckLine strokeWidth={0.75} />,
        desc:'Confirm when posts are published'

    },
    {
        title:'Mentions & Tags',
        icon:<User strokeWidth={0.75}/>,
        desc:"when you're mentioned in posts"

    }
]

const notificationSettting = () => {
  return (
    <div className='bg-white p-6 rounded-2xl shadow-sm border w-full mt-8'>
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <span className="text-purple-500"><Bell/></span> Notification Preferences
        </h2>
        <div>
            {
                notificaionData.map((data) => (
                    <div
                        key={data.title}
                        className="flex items-center justify-between gap-3 border-b last:border-b-0 py-5"
                    >
                        <div className="flex items-center gap-3">
                            <span className="text-gray-800 ">{data.icon}</span>
                            <div>
                                <div className="font-semibold text-gray-700">{data.title}</div>
                                <div className="text-sm text-gray-500">{data.desc}</div>
                            </div>
                        </div>
                        {/* switch */}
                        <div>
                            <Switch/>
                        </div>
                    </div>
                ))
            }
        </div>
    </div>
  )
}

export default notificationSettting