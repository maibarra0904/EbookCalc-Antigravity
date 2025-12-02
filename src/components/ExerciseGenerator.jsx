import React, { useState } from 'react';
import { Sparkles, Key, RefreshCw, Eye, EyeOff } from 'lucide-react';
import MathRenderer from './MathRenderer';
import './ExerciseGenerator.css';

const ExerciseGenerator = ({ topic = "Calculus" }) => {
    const [apiKey, setApiKey] = useState(localStorage.getItem('gemini_api_key') || '');
    const [loading, setLoading] = useState(false);
    const [exercise, setExercise] = useState(null);
    const [showSolution, setShowSolution] = useState(false);
    const [error, setError] = useState('');
    const [customTopic, setCustomTopic] = useState(topic);

    React.useEffect(() => {
        setCustomTopic(topic);
    }, [topic]);

    const handleSaveKey = (e) => {
        const key = e.target.value;
        setApiKey(key);
        localStorage.setItem('gemini_api_key', key);
    };

    const generateExercise = async () => {
        if (!apiKey) {
            setError("Por favor ingresa tu API Key de Google AI Studio");
            return;
        }

        setLoading(true);
        setError('');
        setExercise(null);
        setShowSolution(false);

        try {
            const prompt = `
        Actúa como un profesor experto de cálculo diferencial.
        Genera un ejercicio de práctica desafiante pero educativo sobre el tema: "${customTopic}".
        
        El formato de respuesta debe ser estrictamente en JSON con la siguiente estructura:
        {
          "problem": "El enunciado del problema en formato Markdown con LaTeX (usa $ para fórmulas inline y $$ para bloque)",
          "hint": "Una pista sutil para ayudar al estudiante",
          "solution": "La solución paso a paso detallada en formato Markdown con LaTeX"
        }
        
        Asegúrate de que el LaTeX sea compatible con KaTeX. No uses bloques de código para el JSON, solo devuelve el JSON crudo.
      `;

            const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-goog-api-key': apiKey
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                {
                                    text: prompt
                                }
                            ]
                        }
                    ]
                })
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error?.message || `Error ${response.status}: ${response.statusText}`);
            }

            const result = await response.json();

            // Access the text based on the structure provided by the user
            const text = result.candidates?.[0]?.content?.parts?.[0]?.text;

            if (!text) {
                throw new Error("La API no devolvió texto válido.");
            }

            // Clean up potential markdown code blocks from the response
            const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();

            try {
                const data = JSON.parse(cleanText);
                setExercise(data);
            } catch (e) {
                console.error("Error parsing JSON", e);
                // Fallback if JSON parsing fails
                setExercise({
                    problem: text,
                    hint: "No se pudo generar una pista estructurada.",
                    solution: "La respuesta no tiene el formato esperado."
                });
            }

        } catch (err) {
            setError("Error al conectar con la API: " + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="exercise-generator glass-panel">
            <div className="generator-header">
                <div className="icon-wrapper">
                    <Sparkles className="text-accent-secondary" size={24} />
                </div>
                <h2>Generador de Ejercicios AI</h2>
            </div>

            {!apiKey && (
                <div className="api-key-input">
                    <Key size={16} />
                    <input
                        type="password"
                        placeholder="Pega tu API Key de Google Gemini aquí"
                        value={apiKey}
                        onChange={handleSaveKey}
                    />
                    <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" className="text-xs text-accent-primary">
                        Conseguir Key
                    </a>
                </div>
            )}

            <div className="controls">
                <input
                    type="text"
                    value={customTopic}
                    onChange={(e) => setCustomTopic(e.target.value)}
                    className="topic-input"
                    placeholder="Tema del ejercicio..."
                />
                <button
                    className="btn btn-primary"
                    onClick={generateExercise}
                    disabled={loading || !apiKey}
                >
                    {loading ? <RefreshCw className="animate-spin" size={20} /> : 'Generar Nuevo Ejercicio'}
                </button>
            </div>

            {error && <div className="error-message">{error}</div>}

            {exercise && (
                <div className="exercise-display">
                    <div className="problem-section">
                        <h3>Problema:</h3>
                        <MathRenderer content={exercise.problem} />
                    </div>

                    {exercise.hint && (
                        <div className="hint-section">
                            <strong>Pista:</strong> {exercise.hint}
                        </div>
                    )}

                    <div className="solution-section">
                        <button
                            className="btn btn-secondary toggle-solution"
                            onClick={() => setShowSolution(!showSolution)}
                        >
                            {showSolution ? <><EyeOff size={16} /> Ocultar Solución</> : <><Eye size={16} /> Ver Solución</>}
                        </button>

                        {showSolution && (
                            <div className="solution-content fade-in">
                                <MathRenderer content={exercise.solution} />
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ExerciseGenerator;
