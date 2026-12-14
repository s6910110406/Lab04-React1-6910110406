interface StatCardProps {
    title: string;
    value: number;
    color: "blue" | "amber" | "green"
}

const colorClasses = {
    blue: "bg-blue-500 text-blue-700 borde-blue-200",
    amber: "bg-amber-500 text-amber-700 borde-amber-200",
    green: "bg-green-500 text-green-700 borde-green-200"
}

function StatCard({ title, value, color }: StatCardProps) {
    return (
        <div className={`border p-5 rounded-x1 shadow-md ${colorClasses[color]}`}>
            <p className="text-white text-sm">{title}</p>
            <p className="text-white text-2xl font-bold">{value}</p>
        </div>
    );
}
export default StatCard