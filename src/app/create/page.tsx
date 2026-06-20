import { redirect } from "next/navigation";

export default function CreateNoteRedirect() {
    redirect("/notes/create");
}
