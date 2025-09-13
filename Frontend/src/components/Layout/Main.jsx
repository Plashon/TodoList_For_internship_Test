import React from 'react'
import { Outlet } from 'react-router-dom'

const Main = () => {
    return (
        <div className="flex h-screen">
            {/* Sidebar */}
            {/* <Navbar /> */}

            {/* Main Content */}
            <div className="flex-1 p-6 overflow-y-auto">
                <Outlet />
            </div>
        </div>
    )
}

export default Main