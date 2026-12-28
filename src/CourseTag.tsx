
interface courseTagProps {
    courseName: string,
    color: string
}

export default function CourseTag({ courseName, color }: courseTagProps) {
    return (
        <span className="courseTag" style={{ backgroundColor: color }}>{courseName}</span>
    )
}
