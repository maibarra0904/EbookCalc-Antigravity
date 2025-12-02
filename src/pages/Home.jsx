import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, BrainCircuit } from 'lucide-react';
import './Home.css';

const Home = () => {
    return (
        <div className="home-container">
            <div className="hero-section">
                <h1 className="hero-title">
                    Domina el <span className="gradient-text">Cálculo Diferencial</span>
                </h1>
                <p className="hero-subtitle">
                    Un ebook interactivo diseñado para la era moderna. Aprende con teoría clara,
                    visualizaciones y un tutor de IA personal.
                </p>

                <div className="hero-actions">
                    <Link to="/chapter/intro-limits" className="btn btn-primary">
                        Comenzar a Leer <ArrowRight size={20} className="ml-2" />
                    </Link>
                    <Link to="/ai-tutor" className="btn btn-secondary">
                        Probar AI Tutor
                    </Link>
                </div>
            </div>

            <div className="features-grid">
                <div className="feature-card glass-panel">
                    <div className="feature-icon bg-blue-500/20 text-blue-400">
                        <BookOpen size={24} />
                    </div>
                    <h3>Teoría Completa</h3>
                    <p>Desde límites hasta aplicaciones avanzadas, cubriendo todo el temario estándar.</p>
                </div>

                <div className="feature-card glass-panel">
                    <div className="feature-icon bg-purple-500/20 text-purple-400">
                        <BrainCircuit size={24} />
                    </div>
                    <h3>Ejercicios con IA</h3>
                    <p>Genera problemas infinitos adaptados a tu nivel con la potencia de Google Gemini.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
