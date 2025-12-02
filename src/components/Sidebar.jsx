import React from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen, Calculator, BrainCircuit } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ chapters }) => {
    return (
        <aside className="sidebar">
            <div className="sidebar-content">
                <div className="logo-container">
                    <div className="logo-icon">
                        <Calculator size={24} color="white" />
                    </div>
                    <h1 className="app-title gradient-text">
                        CalcMaster
                    </h1>
                </div>

                <nav className="nav-section">
                    <div className="nav-group">
                        <h3 className="nav-header">
                            Contenido
                        </h3>
                        <ul className="nav-list">
                            {chapters.map((chapter) => (
                                <li key={chapter.id}>
                                    <NavLink
                                        to={`/chapter/${chapter.id}`}
                                        className={({ isActive }) =>
                                            `nav-link ${isActive ? 'active' : ''}`
                                        }
                                    >
                                        <BookOpen size={16} />
                                        {chapter.title}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="nav-group">
                        <h3 className="nav-header">
                            Herramientas
                        </h3>
                        <ul className="nav-list">
                            <li>
                                <NavLink
                                    to="/ai-tutor"
                                    className={({ isActive }) =>
                                        `nav-link ai-link ${isActive ? 'active' : ''}`
                                    }
                                >
                                    <BrainCircuit size={16} />
                                    AI Tutor & Ejercicios
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                </nav>
            </div>
        </aside>
    );
};

export default Sidebar;
