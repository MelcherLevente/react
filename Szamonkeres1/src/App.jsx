import Header from "./Components/Header";
import Footer from "./Components/Footer";
import StudentCard from "./Components/StudentCard";
import CourseCard from "./Components/CourseCard";
import './App.css'


export default function App(){
  return (
    <main>
      <Header />

      <div id="StudentCards">
        <StudentCard 
          name="Kiss Péter"
          className="13.A"
          favLanguage="JavaScript"
          github="kissp"/>
        <StudentCard 
          name="Nagy Anna"
          className="13.A"
          favLanguage="TypeScript"
          github="nagyanna"/>
        <StudentCard 
          name="Tóth Gábor"
          className="13.B"
          favLanguage="Python"
          github="tgabor"/>
        <StudentCard 
          name="Varga Ádám"
          className="12.A"
          favLanguage="JavaScript"
          github="vargaAdam"/>
      </div>


      <CourseCard 
        course="React"
        teacher="Foki Zoltán"
        classCount={32}/>
      <CourseCard 
        course="Backend"
        teacher="Szőcs Gábor"
        classCount={40}/>

      <Footer />
    </main>
  )
}