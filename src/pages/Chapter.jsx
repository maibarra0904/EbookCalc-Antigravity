import React, { useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { chapters } from '../data/chapters';
import MathRenderer from '../components/MathRenderer';
import ExerciseGenerator from '../components/ExerciseGenerator';
import './Chapter.css';

const Chapter = () => {
    const { id } = useParams();
    const chapter = chapters.find(c => c.id === id);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!chapter) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="chapter-container">
            <header className="chapter-header">
                <div className="chapter-meta">Capítulo {chapters.indexOf(chapter) + 1}</div>
                <h1 className="chapter-title">{chapter.title}</h1>
                <p className="chapter-description">{chapter.description}</p>
            </header>

            <div className="chapter-content glass-panel">
                <MathRenderer content={chapter.content} />
            </div>

            <div className="chapter-practice">
                <h2 className="practice-title">Práctica Interactiva</h2>
                <p className="practice-desc">
                    Usa la IA para generar ejercicios personalizados sobre este tema.
                </p>
                <ExerciseGenerator topic={chapter.title} />
            </div>
        </div>
    );
};

export default Chapter;
