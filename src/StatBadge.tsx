
interface statBadgeProps {
    label: string,
    value: string | number
}

export default function StatBadge({ label, value }: statBadgeProps) {
    return (
        <div className="statBadge">
            <span className="statLabel">{label}</span>
            <span className="statValue">{value}</span>
        </div>
    )
}
