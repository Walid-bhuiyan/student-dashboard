import { useContext, useEffect, useState } from "react"
import type { SubmitEvent } from "react"
import FormField from "./FormField.tsx"
import { StudentContext } from "./StudentContext.tsx"

type errorType = {
    name?: string,
    studentId?: string,
    major?: string,
    gpa?: string
}

export default function AddStudentForm() {

    const { students, addStudent } = useContext(StudentContext)

    let [name, setName] = useState<string>("")
    let [studentId, setStudentId] = useState<string>("")
    let [major, setMajor] = useState<string>("")
    let [gpa, setGpa] = useState<string>("")
    let [courses, setCourses] = useState<string>("")
    let [errors, setErrors] = useState<errorType>({})
    let [message, setMessage] = useState<string>("")

    // hide the success message after 3 seconds
    useEffect(() => {
        if (message === "") {
            return
        }
        const timer = setTimeout(() => setMessage(""), 3000)
        return () => clearTimeout(timer)
    }, [message])

    function validate() {
        const newErrors: errorType = {}

        if (name.trim() === "") {
            newErrors.name = "Please write the student's name."
        }

        if (studentId.trim() === "") {
            newErrors.studentId = "Please write the student ID."
        } else if (!/^[0-9]{2}-[0-9]{5}-[0-9]$/.test(studentId.trim())) {
            newErrors.studentId = "Write the ID like 24-00107-1, using only numbers and dashes."
        } else if (students.some((s) => s.id === studentId.trim())) {
            newErrors.studentId = "Another student already has this ID."
        }

        if (major.trim() === "") {
            newErrors.major = "Please write the major."
        }

        if (gpa.trim() === "") {
            newErrors.gpa = "Please write the GPA."
        } else if (isNaN(Number(gpa)) || Number(gpa) < 0 || Number(gpa) > 4) {
            newErrors.gpa = "GPA must be a number from 0 to 4.0."
        }

        return newErrors
    }

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()

        const newErrors = validate()
        setErrors(newErrors)

        // move the cursor to the first wrong box
        const wrongFields = Object.keys(newErrors)
        if (wrongFields.length > 0) {
            document.getElementById(wrongFields[0])?.focus()
            return
        }

        addStudent({
            id: studentId.trim(),
            name: name.trim(),
            avatar: "/photos/default.svg",
            major: major.trim(),
            gpa: Number(gpa),
            courses: courses.split(",").map((c) => c.trim()).filter((c) => c !== "")
        })

        setMessage(`${name.trim()} is now first in the list.`)
        setName("")
        setStudentId("")
        setMajor("")
        setGpa("")
        setCourses("")
    }

    return (
        <form className="addForm" onSubmit={handleSubmit} noValidate>
            <h2>Add a student</h2>

            <div className="fields">
                <FormField id="name" label="Full name" hint="Example: Karim Uddin"
                    value={name} error={errors.name} onChange={setName}></FormField>

                <FormField id="studentId" label="Student ID" hint="Example: 24-00107-1"
                    value={studentId} error={errors.studentId} onChange={setStudentId}></FormField>

                <FormField id="major" label="Major" hint="Example: Computer Science & Engineering"
                    value={major} error={errors.major} onChange={setMajor}></FormField>

                <FormField id="gpa" label="GPA" hint="From 0 to 4.0. Example: 3.50"
                    value={gpa} error={errors.gpa} onChange={setGpa}></FormField>

                <FormField id="courses" label="Courses (you can skip this)" hint="Put a comma between them: Algorithms, Data Structure"
                    value={courses} onChange={setCourses}></FormField>
            </div>

            <button className="button primary" type="submit">Add student</button>

            <div role="status">
                {
                    message !== "" && (
                        <div className="notification">
                            <strong>Student added</strong>
                            <span>{message}</span>
                        </div>
                    )
                }
            </div>
        </form>
    )
}
