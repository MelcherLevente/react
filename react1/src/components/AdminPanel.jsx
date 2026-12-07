export default function AdminPanel({isAdmin}){
    if(isAdmin){
        return <h1>Kontrol panel</h1>
    }
    return <p>Nincs jogosultságod</p>
}