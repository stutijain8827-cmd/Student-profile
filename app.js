function StudentProfile({ name, rollNumber, branch, year }) {
    return (
        <article className="student-card">
            <h2>{name}</h2>
            <p><strong>Roll Number:</strong> {rollNumber}</p>
            <p><strong>Branch:</strong> {branch}</p>
            <p><strong>Year:</strong> {year}</p>
        </article>
    );
}

function App() {
    return (
        <main>
            <h1>Student Profiles</h1>

            <div className="profile-grid">
                <StudentProfile
                    name="Stuti Jain"
                    rollNumber="CSE-101"
                    branch="Computer Science"
                    year="2nd Year"
                />

                <StudentProfile
                    name="Aarav Sharma"
                    rollNumber="IT-102"
                    branch="Information Technology"
                    year="1st Year"
                />

                <StudentProfile
                    name="Ananya Gupta"
                    rollNumber="ECE-103"
                    branch="Electronics and Communication"
                    year="3rd Year"
                />
            </div>
        </main>
    );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);