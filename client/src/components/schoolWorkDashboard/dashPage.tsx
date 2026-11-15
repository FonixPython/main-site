import { Plus, MagicEdit } from "pixelarticons/react"
import "./dashPage.css"
import { useEffect, useState } from "react"
import { CreateSchoolworkModal } from "../modals/Schoolwork"

export interface Schoolwork {
    id: string,
    title: string,
    markdown?: string,
    attachedFiles?: string,
    year: number,
    class: string,
    public: boolean,
    fileOnly: boolean,
    dateOfUpdate: string
}

interface SchoolWorkDashPageProps {
    setModal: CallableFunction,
    setModalOpened: CallableFunction
}

export function SchoolWorkDashPage({ setModal, setModalOpened }: SchoolWorkDashPageProps) {
    const [schoolWork, setSchoolWork] = useState<Schoolwork[]>([])

    async function loadSchoolWork() {
        const result = await fetch("/api/getAllNotes")
        if (result.ok) {
            setSchoolWork(await result.json())
        }
    }

    useEffect(() => {
        loadSchoolWork()
    }, [])

    async function OpenCreateModal() {
        setModal({
            title: "Add new schoolwork",
            children: <CreateSchoolworkModal setModal={setModal} setModalOpened={setModalOpened} reloadSchoolwork={loadSchoolWork} />
        })
        setModalOpened(true)
    }

    return (
        <div className="schoolWorkDashPage">
            <div className="actionBar">
                <div style={{ display: "flex" }}>
                    <p>Year:</p>
                    <select>
                        <option value="None">None</option>
                        <option value="11">11</option>
                    </select>
                    <p>Class:</p>
                    <select>
                        <option value="None">None</option>
                        <option value="history">History</option>
                    </select>
                </div>
                <button onClick={OpenCreateModal}>Create<Plus /></button>
            </div>

        </div>
    )
}

interface SchoolworkCardProps {
    item: Schoolwork,
    reload: CallableFunction,
    setModal: CallableFunction,
    setOpenModal: CallableFunction
}

export function SchoolworkCard({ item, reload, setModal, setOpenModal }: SchoolworkCardProps) {
    return (
        <div>
            <div>
                <p>{item.title}</p>
                <p className="tags">{item.year} | {item.class}</p>
            </div>
            <div>
                <button><MagicEdit /></button>
            </div>
        </div>
    )
}