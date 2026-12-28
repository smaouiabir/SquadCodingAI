// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders SquadCodingAI title', () => {
    render(<App />);
    const titleElement = screen.getByText(/SquadCodingAI/i);
    expect(titleElement).toBeInTheDocument();
});
