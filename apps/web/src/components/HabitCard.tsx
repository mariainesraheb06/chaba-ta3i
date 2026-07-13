import { useState } from "react";

interface HabitCardProps {
    name: string;
    pillar: string;
}

function HabitCard({name, pillar}: HabitCardProps) {
    
    const [isDone, setIsDone] = useState(false);

    function handleToggle() {
        setIsDone(!isDone);
    }
    return (
        <div onClick={handleToggle} style={{ border: "1px solid #ccc", padding: "12px", borderRadius: "8px", marginBottom: "8px", cursor: "pointer", background: isDone ? "#c6efce" : "#ffffff",}}>
            <h3>{name}</h3>
            <p>Pillar: {pillar}</p>
            <p>{isDone ? "✅ Done today" : "Not done yet"}</p>
        </div>
    );
}

export default HabitCard