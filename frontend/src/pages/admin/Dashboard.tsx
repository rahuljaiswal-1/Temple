import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react'; // Importing the back icon

/**
 * A hypothetical Super Admin Dashboard component.
 */
const SuperAdminDashboard = () => {
    // The useNavigate hook gives you a function to navigate programmatically.
    const navigate = useNavigate();

    /**
     * Handles the click event on the "Welcome Back" message
     * and redirects the user to the home page.
     */
    const handleWelcomeClick = () => {
        navigate('/'); // Navigate to the root path (your home page)
    };

    return (
        <div className="dashboard-container">
            {/*
              The icon and text are wrapped in a clickable flex container.
              Clicking anywhere in this block will navigate to the home page.
            */}
            <div 
                onClick={handleWelcomeClick} 
                className="flex items-center gap-4 p-2 rounded-lg hover:bg-gray-100"
                style={{ cursor: 'pointer', display: 'inline-flex' }}
            >
                <ArrowLeft size={28} className="text-gray-600" />
                <div>
                    {/* <h1 className="text-2xl font-bold">Welcome Back, Super Admin!</h1> */}
                    {/* <p className="text-sm text-gray-500">(Click here to go to the Home Page)</p> */}
                </div>
            </div>

            <hr/>

            {/* ... The rest of your dashboard content (stats, charts, etc.) would go here ... */}
        </div>
    );
};

export default SuperAdminDashboard;