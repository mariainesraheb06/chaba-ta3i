import { useState } from "react";

interface AddHabitFormProps {
    onAdd: (name: string, pillar: string) => void;
}

function AddHabitForm({onAdd}: AddHabitFormProps) {

    const [name, setName] = useState("");
    const [pillar, setPillar] = useState("physical");

    function handleSubmit(e: React.FormEvent) {

        e.preventDefault();

        if(name.trim() === "") return;
        onAdd(name, pillar);

        setName("");
        setPillar("physical");
    }

    return (
        <form onSubmit={handleSubmit} style={{marginBottom: "16px"}}>
            <input
            type="text"
            placeholder="New habit name"
            value={name}
            onChange={(e)=> setName(e.target.value)}
            style={{marginRight: "8px"}}
            />
            <select value={pillar} onChange={(e) => setPillar(e.target.value)} style={{marginRight: "8px"}}>
                <option value="physical">Physical</option>
                <option value="mental">Mental</option>
                <option value="confidence">Confidence</option>
                <option value="spiritual">Spiritual</option>
                <option value="growth">Growth</option>
            </select>

            <button type="submit">Add Habit</button>
        </form>
    )
}


export default AddHabitForm;