import usePageTitle from "./hooks/usePageTitle";

function Timer() {
    usePageTitle("Timer");
    return (
        <main id="main-content" tabIndex={-1}>
        <h1 className="visually-hidden">Timer</h1>
        <div style={{ height: '100%', width: '100%', backgroundColor: 'white' }}>
        <iframe
            src="https://script.google.com/macros/s/AKfycbzOOP7dIcW5TkWujpNW1mJUVRIe8la1TKmNAEsl4qN2JZTLhI6lVYuXRBrUMmD1EsBr/exec"
            title="Timer"
            width="100%"
            height="1000px"
            style={{ border: 'none' }}
            />
        </div>
        </main>
  )}
export default Timer;
