import Header from "../Header/Header"
import "./Admin.scss"
import { useState } from 'react';
function Admin() {
  const [photo, setPhoto] = useState('')
  const [name, setName] = useState('')
  const [rating, setRating] = useState('')
  const [time, setTime] = useState('')
  const [year, setYear] = useState('')
  const [genre, setGenre] = useState('')
  const data = JSON.parse(localStorage.getItem('movies')) || []
  console.log(data
    
  )
function ADD_MOVIE() {
  if (
    photo.trim() === '' ||
    name.trim() === '' ||
    rating.trim() === '' ||
    time.trim() === '' ||
    year.trim() === '' ||
    genre === ''
  ) {
    alert('Заполни все поля')
    return
  }

  const NEW_MOVIE = {
  id: Date.now(),
  image: photo,
  name,
  rating,
  time,
  year,
  genre,
  createdAt: new Date().toISOString(),
}

setPhoto('')
setName('')
setRating('')
setTime('')
setYear('')
setGenre('')
localStorage.setItem("movies", JSON.stringify(...data, NEW_MOVIE))
}

    return <section id="admin">
        <Header/>
        <div className="container">
            <div className="admin">
                <input type="text"
  placeholder="Movies Photo"
  value={photo}
  onChange={(event) => setPhoto(event.target.value)}
/>
<input
  type="text"
  placeholder="Movies Name"
  value={name}
  onChange={(event) => setName(event.target.value)}
/>
<input
  type="text"
  placeholder="Movies Rating"
  value={rating}
  onChange={(event) => setRating(event.target.value)}
/>
<input 
type="text"
  placeholder="Movies Time"
  value={time}
  onChange={(event) => setTime(event.target.value)}
/>
<input
  type="text"
  placeholder="Movies Year"
  value={year}
  onChange={(event) => setYear(event.target.value)}
/>
                <select onChange={(e) => setGenre(e.target.value)} value={genre}>
                    <option value="">Все</option>
                    <option value="Фантастика">Фантастика</option>
                    <option value="Боевик">Боевик</option>
                    <option value="Драма">Драма</option>
                    <option value="Мистика">Мистика</option>
                    <option value="Комедия">Комедия</option>
                    <option value="Триллер">Триллер</option>
                    <option value="Приключения">Приключения</option>
                    <option value="Романтика">Романтика</option>
                    <option value="Анимация">Анимация</option>
                    <option value="Детектив">Детектив</option>
                    </select>
                    <button onClick={ADD_MOVIE}>Submit</button>
            </div>
        </div>
    </section>
}
export default Admin