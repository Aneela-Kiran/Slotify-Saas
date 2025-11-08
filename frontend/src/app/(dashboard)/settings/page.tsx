import React from 'react'
import UserProfile from '@/app/components/settings/userProfile'
import SocialAccountsCard from '@/app/components/settings/socialAccounts'
import NotificationSettting from '@/app/components/settings/notificationSettting'
import Security from '@/app/components/settings/security'


const SettingsPage = () => {
  return (
    <div className='mx-2'>
        <h1 className='text-xl lg:text-3xl font-bold text-gray-800 '>Settings</h1>
        <p className='text-sm md:text-lg text-gray-500 mt-1'>Manage your account preferences and connected platforms</p>
        <UserProfile />
        <SocialAccountsCard/>
        <NotificationSettting/>
        <Security/>
    </div>
  )
}

export default SettingsPage