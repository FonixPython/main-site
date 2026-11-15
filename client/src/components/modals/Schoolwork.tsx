import { useState } from "react"
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";

interface CreateSchoolworkModalProps {
    reloadSchoolwork: CallableFunction,
    setModalOpened: CallableFunction,
    setModal: CallableFunction
}

export function CreateSchoolworkModal({ reloadSchoolwork, setModal, setModalOpened }: CreateSchoolworkModalProps) {
    const [viewMode, setViewMode] = useState("edit")
    const [content, setContent] = useState("")
    const changeViewMode = () => {
        if (viewMode == "edit") setViewMode("markdown")
        if (viewMode == "markdown") setViewMode("edit")
    }

    async function CreateSchoolworkAction(e: React.SubmitEvent) {
        e.preventDefault()
        reloadSchoolwork()
    }

    return (
        <>
            <form action="" onSubmit={CreateSchoolworkAction}>
                <input type="text" placeholder="title..." />
                <button onClick={changeViewMode}>{viewMode == "edit" ? "Show preview" : "Edit"}</button>
                <div style={viewMode == "markdown" ? { display: "flex" } : { display: "none" }}>
                    <ReactMarkdown rehypePlugins={[rehypeRaw]}>{content}</ReactMarkdown>
                </div>
                <textarea name="schoolworkContent" id="content" style={viewMode == "edit" ? { display: "flex" } : { display: "none" }} value={content} onChange={(e) => setContent(e.target.value)}></textarea>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", margin: "5px" }}>
                    <input type="submit" value="Create" style={{ width: "100%", margin: "3px" }} />
                    <input type="button" style={{ width: "100%", margin: "3px" }} onClick={() => {
                        setModalOpened(false)
                        setModal({ title: "", children: <></> })
                    }} value="Cancel" />
                </div>
            </form>
        </>
    )
}