export type studentObj = {
    id: string,
    name: string,
    avatar: string,
    major: string,
    gpa: number,
    courses: string[]
}

export const studentArr: studentObj[] = [
    {
        id: "230101",
        name: "Ayesha Rahman",
        avatar: "/photos/ayesha.webp",
        major: "Computer Science",
        gpa: 3.92,
        courses: ["Web Technologies", "Database"]
    },
    {
        id: "230102",
        name: "Tanvir Hasan",
        avatar: "/photos/tanvir.webp",
        major: "Software Engineering",
        gpa: 3.45,
        courses: ["Algorithms", "Web Technologies"]
    },
    {
        id: "230103",
        name: "Nusrat Jahan",
        avatar: "/photos/nusrat.webp",
        major: "Data Science",
        gpa: 3.78,
        courses: ["Statistics", "Machine Learning"]
    },
    {
        id: "230104",
        name: "Rafi Ahmed",
        avatar: "/photos/rafi.webp",
        major: "Computer Science",
        gpa: 3.1,
        courses: ["Networks", "Database"]
    },
    {
        id: "230105",
        name: "Sakib Islam",
        avatar: "/photos/sakib.webp",
        major: "Information Systems",
        gpa: 3.66,
        courses: ["Database", "Statistics"]
    },
    {
        id: "230106",
        name: "Imran Kabir",
        avatar: "/photos/imran.webp",
        major: "Software Engineering",
        gpa: 2.95,
        courses: ["Algorithms", "Networks"]
    }
]
