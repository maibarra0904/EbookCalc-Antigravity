import React from 'react';
import Sidebar from './Sidebar';
import { chapters } from '../data/chapters';
import './Layout.css';

const Layout = ({ children }) => {
    return (
        <div className="app-container">
            <Sidebar chapters={chapters} />
            <main className="main-content">
                <div className="content-wrapper">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
