import React from 'react';
import ExerciseGenerator from '../components/ExerciseGenerator';
import './AiTutor.css';

const AiTutor = () => {
    return (
        <div className="ai-tutor-container">
            <header className="tutor-header">
                <h1 className="tutor-title gradient-text">AI Tutor Personal</h1>
                <p className="tutor-desc">
                    Practica cualquier tema de cálculo. Pide explicaciones, ejercicios o ejemplos.
                </p>
            </header>

            <ExerciseGenerator topic="Cálculo Diferencial" />
        </div>
    );
};

export default AiTutor;
