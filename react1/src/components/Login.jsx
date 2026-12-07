export default function Login({isLoggedIn}){
    return <h2>{isLoggedIn ? "Üdvözlünk" : "Kérlek jelentkezz be!"}</h2>
}