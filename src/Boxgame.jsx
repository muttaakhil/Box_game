import React, { useState } from 'react';

const BoxGame = () => {
    const [initialValue, setInitialValue] = useState(1);
    const [boxes, setBoxes] = useState({ A: 0, B: 0, C: 0, D: 0 });
    const [initialized, setInitialized] = useState(false);

    const initializeBoxes = () => {
        const a = Number(initialValue);
        setBoxes({
            A: a,
            B: a * 2,
            C: a * 4,
            D: a * 8,
        });
        setInitialized(true);
    };

    const handleChoice = (choice) => {
        let newBoxes = { ...boxes };

        switch (choice) {
            case 1:
                newBoxes = {
                    A: boxes.A * 2,
                    B: boxes.B * 2,
                    C: boxes.C * 2,
                    D: boxes.D * 2,
                };
                break;

            case 2:
                newBoxes = {
                    A: 0,
                    B: 0,
                    C: 0,
                    D: boxes.A + boxes.B + boxes.C + boxes.D,
                };
                break;

            case 3:
                newBoxes = {
                    A: 0,
                    B: boxes.B + boxes.A,
                    C: 0,
                    D: boxes.D + boxes.C,
                };
                break;

            default:
                break;
        }

        setBoxes(newBoxes);
    };

    return (
        <>
            <header>
                <h2>Box Ball Game</h2>
            </header>

            <section>
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        initializeBoxes();
                    }}
                >
                    <label>
                        Enter Initial Value:{' '}
                        <input
                            type="number"
                            value={initialValue}
                            onChange={(e) => setInitialValue(e.target.value)}
                            min="1"
                            required
                        />
                    </label>
                    <button type="submit" style={{ marginLeft: 10 }}>
                        Initialize Boxes
                    </button>
                </form>
            </section>

            {initialized && (
                <>
                    <section>
                        <h3>Current Box Status:</h3>
                        <ul>
                            <li>Box A (Violet): {boxes.A}</li>
                            <li>Box B (Orange): {boxes.B}</li>
                            <li>Box C (Green): {boxes.C}</li>
                            <li>Box D (White): {boxes.D}</li>
                        </ul>
                    </section>

                    <section>
                        <h3>Choose an Action:</h3>
                        <button onClick={() => handleChoice(1)}>Choice 1: Double All</button>{' '}
                        <button onClick={() => handleChoice(2)}>Choice 2: Empty Pairs to D</button>{' '}
                        <button onClick={() => handleChoice(3)}>Choice 3: Odd to Even</button>
                    </section>
                </>
            )}
        </>
    );
};

export default BoxGame;