import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { resultAPI } from "../../api";

function Exam(){
    const location = useLocation();
    const navigate = useNavigate();
    const subject = location.state?.subject;
    const course = location.state?.course || "General";
    const subjectKey = subject ? subject.toLowerCase() : '';

    // Check if user is logged in
    useEffect(() => {
        const currentUser = localStorage.getItem("currentUser");
        if (!currentUser) {
            alert("Please login to take the exam.");
            navigate("/login");
            return;
        }
    }, [navigate]);

    const staticQuestions = {
        html:[
            {q:"HTML stand for?",a:["Hyper Text Markup Language","High Text","Hyper Tab","None"],c:"Hyper Text Markup Language"},
            {q:"CSS is used for?",a:["Styling","Programming","Database","Server"],c:"Styling"},
            {q:"React is?",a:["Library","Language","Framework","Database"],c:"Library"},
            {q:"JS Stand for?",a:["JavaScript","JavaServer","JustScript","None"],c:"JavaScript"},
            {q:"which is frontend?",a:["HTML","Python","Node","Java"],c:"HTML"},
            {q:"which is backend?",a:["HTML","CSS","Node","Bootstrap"],c:"Node"},
            {q:"bootstrap is?",a:["Language","CSS Framework","Server","Database"],c:"CSS Framework"},
            {q:"React Created by?",a:["Google","Facebook","Microsoft","Amazon"],c:"Facebook"},
            {q:"CSS Stand for?",a:["Cascading Style Sheets","Creative Style","Computer Style","None"],c:"Cascading Style Sheets"},
            {q:"List tag?",a:["<title>","Styling","<li>","<head>"],c:"<li>"}
        ],
        javascript:[
            {q:"JS extension?",a:["js","java","py","html"],c:"js"},
            {q:"JS language type?",a:["Programming","Design","Database","Networking"],c:"Programming"},
            {q:"variable keyword?",a:["var","string","int","data"],c:"var"},
            {q:"JS Stand for?",a:["JavaScript","JavaServer","JustScript","None"],c:"JavaScript"},
            {q:"JS use?",a:["Interactivity","Styling","Database","Server"],c:"Interactivity"},
            {q:"Array symbol?",a:["[]","<>","{}",":"],c:"[]"},
            {q:"console printf?",a:["console.log","printf()","function()","write()"],c:"console.log"},
            {q:"Runs in?",a:["Chrome","Firefox","Edge","All"],c:"All"},
            {q:"Condition?",a:["if","for","loop","Case"],c:"if"},
            {q:"JS creator?",a:["Brendan Eich","James Gosling","Dennis Ritchie","Bjerne"],c:"Brendan Eich"}
        ],
        react:[
            {q:"React is a?",a:["Library","Framework","Language","Database"],c:"Library"},
            {q:"JSX stands for?",a:["JavaScript XML","Java Syntax Extension","JSON XML","None"],c:"JavaScript XML"},
            {q:"useState is for?",a:["State management","Routing","Styling","API calls"],c:"State management"},
            {q:"Component type?",a:["Function","Class","Both","None"],c:"Both"},
            {q:"Virtual DOM?",a:["Real DOM copy","Database","Server","None"],c:"Real DOM copy"},
            {q:"Props are?",a:["Read-only","Mutable","Global","Local"],c:"Read-only"},
            {q:"useEffect for?",a:["Side effects","Styling","Routing","None"],c:"Side effects"},
            {q:"React created by?",a:["Facebook","Google","Microsoft","Amazon"],c:"Facebook"},
            {q:"Hooks start with?",a:["use","get","set","None"],c:"use"},
            {q:"Render method in?",a:["Function components","Class components","Both","None"],c:"Class components"}
        ],
        c:[
            {q:"C programming language was devloped by?",a:["Dennis Ritchie","Ken Thompson","Bill Gates","Peter Narton"],c:"Dennis Ritchie"},
            {q:"C was developed in the year?",a:["1970","1972","1976","1980"],c:"1972"},
            {q:"C is a ____language?",a:["High Level","Low level","Middle Level","Machine Lavel"],c:"Middle Level"},
            {q:"C language is available for which of the Operating Systems?",a:["DOS","Windows","Unix","All of these"],c:"All of these"},
            {q:"Which symbol is used as a ststement terminator in C?",a:["!","#","~",";"],c:";"},
        ],
        computer_fandamentals:[
            {q:"What is a computer?",a:["Electronic device","Mechanical device","Manual device","None"],c:"Electronic device"},
            {q:"CPU stands for?",a:["Central Process Unit","Central Processing Unit","Computer Personal Unit","Control Processing Unit"],c:"Centeal Processing Unit"},
            {q:"Which of the following is an input device?",a:["Monitor","Printer","Keyboard","Speaker"],c:"Keyboard"},
            {q:"Which of the following is an output device?",a:["Mouse","Keyboard","Monitor","Scanner"],c:"Monitor"},
            {q:"which memory is temporary?",a:["Rom","RAM","Hard Disk","CD"],c:"RAM"},
        ],
        Business_Communication:[
            {q:"What is communication?",a:["Sending messages","Receving messages","Exchange of information","None"],c:"Exchange of information"},
            {q:"Which is a type of communication?",a:["Varbal","Non-varbal","Written","All of these"],c:"All of these"},
            {q:"Varbal communication includes?",a:["Gestures","Speaking","Writing","Symbols"],c:"Speaking"},
            {q:"Non-varbal communication includes?",a:["Speaking","Writing","Body language","Reading"],c:"Body language"},
            {q:"Effective communication requires ?",a:["Cliarity","Noise","Confusione","Silence"],c:"Clarity"},
        ]
    };

    const questions = useMemo(() => {
        const savedQuestions = localStorage.getItem("adminQuestions");
        const adminQuestions = savedQuestions ? JSON.parse(savedQuestions) : [];

        const merged = {
            html: [...staticQuestions.html],
            javascript: [...staticQuestions.javascript],
            react: [...staticQuestions.react],
            c: [...staticQuestions.c]
        };

        adminQuestions.forEach((item) => {
            const key = item.subject ? item.subject.toLowerCase() : "";
            if (!key) return;
            if (!merged[key]) merged[key] = [];
            merged[key].push({ q: item.q, a: item.a, c: item.c });
        });

        return merged;
    }, [location.key]);

    const [index, setIndex] = useState(0);
    const [localScore, setLocalScore] = useState(0);
    const [time, setTime] = useState(15);
    const current = questions[subjectKey] ? questions[subjectKey][index] : null;

    if (!subject || !current) {
        return <div>Subject not found or no questions available.</div>;
    }

    useEffect(() => {
        if (time > 0) {
            const timer = setTimeout(() => setTime(time - 1), 1000);
            return () => clearTimeout(timer);
        }
        next();
    }, [time]);

    async function next(){
        if(index+1 < questions[subjectKey].length){
            setIndex(index+1)
            setTime(15)
        }else{
            // Get current user information
            const currentUser = JSON.parse(localStorage.getItem("currentUser"));
            if (!currentUser) {
                alert("Session expired. Please login again.");
                navigate("/login");
                return;
            }

            // Store exam result in localStorage for history (user-specific)
            const submittedAt = new Date().toISOString();
            const examResult = {
                id: Date.now().toString(),
                subject: subject,
                course: course,
                score: localScore,
                totalQuestions: questions[subjectKey].length,
                percentage: (localScore / questions[subjectKey].length) * 100,
                date: new Date().toLocaleDateString(),
                time: new Date().toLocaleTimeString(),
                submittedAt,
                userEmail: currentUser.email // Associate result with user
            };

            // Save to user-specific results history
            const userResultsKey = `examResults_${currentUser.email}`;
            const existingResults = JSON.parse(localStorage.getItem(userResultsKey) || "[]");
            existingResults.push(examResult);
            localStorage.setItem(userResultsKey, JSON.stringify(existingResults));

            try {
                await resultAPI.submitResult({
                    userId: currentUser.id,
                    userEmail: currentUser.email,
                    score: localScore,
                    totalQuestions: questions[subjectKey].length,
                    subject,
                    course,
                });
            } catch (err) {
                console.error('Backend save failed:', err);
            }

            navigate("/result", { state: { score: localScore, subject: subject, course: course, totalQuestions: questions[subjectKey].length } });
        }
    }

    function answer(option){
        if(option===current.c){
            setLocalScore(localScore+1)
        }
        next()

}
return(
    <div className="exam">
        <h2>{subject} Exam</h2>
        <p className="course-info">Course: {course}</p>
        <h3>Time Left:{time}</h3>
        <h3>{current.q}</h3>
        {current.a.map((opt,i)=>(
            <button key={i} onClick={()=>answer(opt)}>
                {opt}
            </button>
        ))}
    </div>
);
}
export default Exam;