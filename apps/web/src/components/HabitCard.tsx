interface HabitCardProps {
    name: string;
    pillar: string;
}

function HabitCard({name, pillar}: HabitCardProps) {
    return (
        <div style={{ border: "1px solid #ccc", padding: "12px", borderRadius: "8px", marginBottom: "8px"}}>
            <h3>{name}</h3>
            <p>Pillar: {pillar}</p>
        </div>
    );
}

export default HabitCard