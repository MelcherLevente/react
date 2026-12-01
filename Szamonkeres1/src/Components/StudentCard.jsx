export default function StudentCard({name, className, favLanguage, github}){
    return(
        <div class='StudentCard'>
            <h2>{name}</h2>
            <p><b>Osztály: </b>{className}</p>
            <p><b>Kedvenc nyelv: </b>{favLanguage}</p>
            <p><b>Github: </b>{github}</p>
        </div>
    )
}