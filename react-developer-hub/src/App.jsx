import Header from './Components/Header'
import StudentList from './Components/StudentList'
import ProjectList from './Components/ProjectList'
import Statistics from './Components/Statistics'
import Footer from './Components/Footer'

export default function App(){
  return (
    <main>
      <Header />
      <StudentList />
      <ProjectList />
      <Statistics />
      <Footer/>
    </main>

  )
}