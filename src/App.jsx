import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Layout
import PrivateLayout from './layout/private/privatelayout';

// Pages
import Login from './Page/ZPublic/Login';
import Registration from './Page/ZPublic/Registration';



import Dashboard from './Page/ZPrivate/Dashboard';
import LDriver from './Page/ZPrivate/LDriver';
import LUsers from './Page/ZPrivate/LUsers';
import LCommende from './Page/ZPrivate/LCommende';


function App() {
    return (
        <Router>
            <Routes>
                <Route path='/' element={<Login />} />
                <Route path='registration' element={<Registration />} />
                
                
                <Route element={<PrivateLayout />}>
                    <Route path='dashboard' element={<Dashboard />} />
                    <Route path='drivers' element={<LDriver />} />
                    <Route path='clients' element={<LUsers />} />
                    <Route path='commandes' element={<LCommende />} />
                    {/* Ajoute ici d'autres routes privées */}
                </Route>
            </Routes>
        </Router>
    );
}

export default App;
