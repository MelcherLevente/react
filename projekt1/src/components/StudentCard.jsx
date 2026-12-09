export default function StudentCard({name, grade, language, projectFinished, github}){
    return (
        <div id="StudentCard"
        className="card-body bg-danger container-fluid border p-3 rounded-4 m-4">
            <h2 className="card-title">{name} - {grade}</h2>
            <h4 className="card-subtitle">{language}</h4>
            <p>{projectFinished ? "✅ Projekt kész": "⏳ Projekt folyamatban"}</p>
            <p>{github ? `GitHub: ${github}` : "Nincs GitHub profil"}</p>
        </div>
    )
}