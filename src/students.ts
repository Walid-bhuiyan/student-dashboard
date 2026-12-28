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
        id: "24-00101-1",
        name: "Ayesha Rahman",
        avatar: "/photos/ayesha.webp",
        major: "Computer Science & Engineering",
        gpa: 3.92,
        courses: ["Introduction to Database", "Software Engineering"]
    },
    {
        id: "24-00102-1",
        name: "Tanvir Hasan",
        avatar: "/photos/tanvir.webp",
        major: "Computer Network & Cyber Security",
        gpa: 3.45,
        courses: ["Data Communication", "Programming in Python"]
    },
    {
        id: "24-00103-1",
        name: "Nusrat Jahan",
        avatar: "/photos/nusrat.webp",
        major: "Data Science",
        gpa: 3.78,
        courses: ["Computational Statistics & Probability", "Discrete Mathematics"]
    },
    {
        id: "24-00104-1",
        name: "Rafi Ahmed",
        avatar: "/photos/rafi.webp",
        major: "Computer Science & Engineering",
        gpa: 3.1,
        courses: ["Data Structure", "Algorithms"]
    },
    {
        id: "24-00105-1",
        name: "Sakib Islam",
        avatar: "/photos/sakib.webp",
        major: "Electrical and Electronic Engineering",
        gpa: 3.66,
        courses: ["Electronic Devices", "Digital Logic and Circuits"]
    },
    {
        id: "24-00106-1",
        name: "Imran Kabir",
        avatar: "/photos/imran.webp",
        major: "Computer Engineering",
        gpa: 2.95,
        courses: ["Computer Organization & Architecture", "Data Communication"]
    }
]
