const { useState, useCallback, useMemo, useRef, createElement: e } = React;

const CheckIcon = ({ className = 'w-6 h-6' }) => (
  e('svg', { xmlns: "http://www.w3.org/2000/svg", className, fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 2 },
    e('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M5 13l4 4L19 7" })
  )
);

const XIcon = ({ className = 'w-6 h-6' }) => (
  e('svg', { xmlns: "http://www.w3.org/2000/svg", className, fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 2 },
    e('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M6 18L18 6M6 6l12 12" })
  )
);

const UvaHeader = () => (
  e('header', { className: "bg-uva-blue shadow-lg" },
    e('div', { className: "container mx-auto max-w-5xl px-4 py-4 md:px-8" },
      e('h1', { className: "text-2xl md:text-3xl font-bold text-uva-white tracking-wide" }, "Guess the Rule"),
      e('p', { className: "text-sm text-rotunda-tan mt-1" }, "A Puzzle for Problem Solving")
    )
  )
);

const App = () => {
  const [view, setView] = useState('testing');
  const initialGuess = useMemo(() => ({ sequence: [2, 4, 8], fitsRule: true }), []);
  const [guesses, setGuesses] = useState([initialGuess]);
  const [inputs, setInputs] = useState(['', '', '']);
  const [error, setError] = useState(null);

  const inputRefs = [useRef(null), useRef(null), useRef(null)];

  const checkRule = useCallback((n1, n2, n3) => n1 < n2 && n2 < n3, []);

  const handleInputChange = (index, value) => {
    if (/^-?\d*$/.test(value)) {
      const newInputs = [...inputs];
      newInputs[index] = value;
      setInputs(newInputs);
      setError(null);
    }
  };

  const handleKeyDown = (event, index) => {
    if (event.key === 'Enter') {
      if (index < 2) {
        event.preventDefault();
        inputRefs[index + 1].current?.focus();
      }
    }
  };

  const handleSubmitGuess = (event) => {
    event.preventDefault();
    if (inputs.some(val => val === '' || val === '-')) {
      setError('Please enter three valid numbers.');
      return;
    }
    const numericSequence = inputs.map(Number);
    if (numericSequence.some(isNaN)) {
        setError('Please ensure all inputs are valid numbers.');
        return;
    }

    const newGuess = {
      sequence: numericSequence,
      fitsRule: checkRule(...numericSequence),
    };

    setGuesses(prevGuesses => [...prevGuesses, newGuess]);
    setInputs(['', '', '']);
    setError(null);
    inputRefs[0].current?.focus();
  };

  const handleStartOver = () => {
    setGuesses([initialGuess]);
    setInputs(['', '', '']);
    setError(null);
    setView('testing');
  };

  const renderTestingView = () => {
    return e('div', { className: "animate-fade-in" },
      e('h2', { className: "text-2xl font-bold mb-2" }, "Test Your Hypothesis"),
      e('p', { className: "mb-4 text-gray-700" }, "Let’s kick off this module with a quick challenge that offers insight into how we, as humans, search for information in the world."),
      e('p', { className: "mb-4 text-gray-700" }, "A computer has a secret rule for sequences of three numbers. Your goal is to figure out the rule. The sequence ", e('strong', {className: "font-semibold"}, "2, 4, 8"), " fits the rule."),
      e('p', { className: "mb-6 text-gray-700" }, "Enter any three numbers to see if your sequence fits the rule. When you think you know the rule, click the button at the bottom."),
      e('div', { className: "mb-6" },
        e('h3', { className: "text-xl font-semibold mb-3" }, "Your Guesses"),
        e('div', { className: "space-y-3 max-h-60 overflow-y-auto pr-2 border-l-4 border-rotunda-tan pl-4" },
          guesses.map((guess, index) => e('div', { key: index, className: "flex items-center justify-between p-3 rounded-md bg-gray-50" },
            e('span', { className: "text-lg font-mono tracking-wider text-gray-800" }, guess.sequence.join(', ')),
            guess.fitsRule ?
              e('div', { className: "flex items-center space-x-2 text-green-600" }, e(CheckIcon, { className: "w-5 h-5" }), e('span', { className: "font-semibold text-sm" }, "Yes")) :
              e('div', { className: "flex items-center space-x-2 text-red-600" }, e(XIcon, { className: "w-5 h-5" }), e('span', { className: "font-semibold text-sm" }, "No"))
          ))
        )
      ),
      e('form', { onSubmit: handleSubmitGuess, className: "mb-6" },
        e('div', { className: "grid grid-cols-1 md:grid-cols-3 gap-4 mb-4" },
          inputs.map((value, index) => e('div', { key: index },
            e('label', { htmlFor: `guess-input-${index}`, className: "sr-only" }, `Number ${index + 1}`),
            e('input', {
              ref: inputRefs[index],
              id: `guess-input-${index}`,
              type: "text",
              inputMode: "numeric",
              value,
              onChange: (ev) => handleInputChange(index, ev.target.value),
              onKeyDown: (ev) => handleKeyDown(ev, index),
              placeholder: `Number ${index + 1}`,
              className: "w-full p-3 text-center text-lg text-uva-blue bg-transparent border-2 border-gray-600 rounded-md focus:ring-2 focus:ring-uva-orange focus:border-uva-orange outline-none transition",
              autoComplete: "off"
            })
          ))
        ),
        error && e('p', { className: "text-red-600 text-center mb-4" }, error),
        e('button', { type: "submit", className: "w-full bg-uva-orange text-uva-white font-bold py-3 px-4 rounded-md hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-uva-orange transition-transform transform hover:scale-105" }, "Submit Guess")
      ),
      e('div', { className: "text-center border-t border-rotunda-tan pt-6" },
        e('button', { onClick: () => setView('summary'), className: "w-full md:w-auto bg-uva-blue text-uva-white font-bold py-3 px-8 rounded-md hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-uva-blue transition-transform transform hover:scale-105" }, "I've Figured Out The Rule")
      )
    );
  };

  const renderSummaryView = () => {
    return e('div', { className: "animate-fade-in" },
      e('h2', { className: "text-2xl font-bold mb-4" }, "Summary of Your Guesses"),
      e('div', { className: "space-y-2 mb-6" },
        guesses.map((guess, index) => e('div', { key: index, className: `p-3 rounded-md text-uva-white font-semibold flex justify-between items-center ${guess.fitsRule ? 'bg-uva-blue' : 'bg-uva-orange'}` },
          e('span', { className: "font-mono tracking-wider" }, guess.sequence.join(', ')),
          e('span', {}, guess.fitsRule ? 'Fits The Rule' : 'Did Not Fit The Rule')
        ))
      ),
      e('div', { className: "text-center bg-rotunda-tan p-4 rounded-md mb-6" },
        e('p', { className: "text-xl font-bold text-uva-blue" }, `Total Guesses: ${guesses.length}`)
      ),
      e('div', { className: "bg-gray-100 p-4 rounded-md border-l-4 border-jefferson-blue" },
        e('h3', { className: "text-lg font-bold text-uva-blue mb-2" }, "Next Steps"),
        e('p', { className: "text-gray-800" }, "Take a screenshot of this screen. Post this screenshot and what you believe the rule to be to the discussion board for this week. You'll need to post before you are able to see your peer's responses.")
      ),
      e('div', { className: "text-center border-t border-rotunda-tan pt-6 mt-6" },
        e('button', { onClick: handleStartOver, className: "w-full md:w-auto bg-uva-blue text-uva-white font-bold py-3 px-8 rounded-md hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-uva-blue transition" }, "Start Over")
      )
    );
  };

  return e('div', { className: "min-h-screen font-sans text-uva-blue" },
    e(UvaHeader),
    e('main', { className: "container mx-auto p-4 md:p-8 max-w-3xl" },
      e('div', { className: "bg-uva-white rounded-lg shadow-xl p-6 md:p-8" },
        view === 'testing' ? renderTestingView() : renderSummaryView()
      ),
      e('footer', { className: "text-center text-sm text-gray-500 mt-6 space-y-2" },
        e('p', {}, "Inspired by the New York Times interactive puzzle."),
        e('p', {}, "This experiment is a version of one that the English psychologist Peter Cathcart Wason used in a seminal 1960 paper on confirmation bias.")
      )
    )
  );
};

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(e(App));
}
