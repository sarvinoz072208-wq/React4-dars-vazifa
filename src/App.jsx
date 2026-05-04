import { useState, useEffect} from 'react'
import './App.css'

///////1-mashq//////
// export default function App() {
//   const [name, setName] = useState('')

//   useEffect(() => {
//     document.title = name || "Portfolio"
//   }, [name])  
//     return (
//     <input
//       value={name}
//       onChange={e => setName(e.target.value)}
//       placeholder="Ismingiz..."
//     />
//   )
// }


////////////2-mashq///////



// export default function Stopwatch() {
//   const [seconds, setSeconds] = useState(0)
//   const [isRunning, setIsRunning] = useState(false)

//   useEffect(() => {
//     if (!isRunning) return

//     const id = setInterval(() => {
//       setSeconds(s => s + 1)
//     }, 1000)

//     return () => clearInterval(id)

//   }, [isRunning])

//   const reset = () => {
//     setIsRunning(false)
//     setSeconds(0)
//   }

//   return (
//     <div style={{ padding: 40, fontFamily: 'sans-serif' }}>
//       <h1 style={{ fontFamily: 'monospace', fontSize: 64 }}>
//         {String(Math.floor(seconds / 60)).padStart(2, '0')}:
//         {String(seconds % 60).padStart(2, '0')}
//       </h1>
//       <button onClick={() => setIsRunning(true)}>Boshlash</button>
//       <button onClick={() => setIsRunning(false)}>To'xtatish</button>
//       <button onClick={reset}>Reset</button>
//     </div>
//   )
// }
/////////javobi: farqi faqat 1 qator — return () => clearInterval(id)



/////////////3-mashq/////////
// export default function App() {
//   const [width, setWidth] = useState(window.innerWidth)
//   const [height, setHeight] = useState(window.innerHeight)

//   useEffect(() => {
//     const handler = () => {
//       setWidth(window.innerWidth)
//       setHeight(window.innerHeight)
//     }

//     window.addEventListener('resize', handler)

//     return () => window.removeEventListener('resize', handler)

//   }, [])

//   return (
//     <div style={{ padding: 40, fontFamily: 'sans-serif' }}>
//       <h2>Oyna o'lchami</h2>
//       <p>Kenglik: <strong>{width}px</strong></p>
//       <p>Balandlik: <strong>{height}px</strong></p>
//     </div>
//   )
// }



////////////4-mashq////////
// export default function App() {
//   const [users, setUsers] = useState([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState(null)

//   useEffect(() => {
//     const load = async () => {
//       setIsLoading(true)
//       try {
//         const res = await fetch('https://jsonplaceholder.typicode.com/users')
//         const data = await res.json()
//         setUsers(data)
//       } catch (err) {
//         setError(err.message)
//       } finally {
//         setIsLoading(false)
//       }
//     }
//     load()
//   }, [])

//   if (isLoading) return <h2>Yuklanmoqda...</h2>
//   if (error) return <h2>Xato: {error}</h2>

//   return (
//     <div style={{ padding: 40, fontFamily: 'sans-serif' }}>
//       {users.map(user => (
//         <div key={user.id} style={{ marginBottom: 16, borderBottom: '1px solid #eee', paddingBottom: 16 }}>
//           <strong>{user.name}</strong>
//           <p>{user.email}</p>
//           <p>{user.phone}</p>
//         </div>
//       ))}
//     </div>
//   )
// }




//////Mini-loyiha///////
export default function App() {
  const [input, setInput] = useState('')
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  // 1. Fetch — city o'zgarganda ishlaydi
  useEffect(() => {
    if (!city) return

    const load = async () => {
      setIsLoading(true)
      setError(null)
      setWeather(null)
      try {
        const res = await fetch(`https://wttr.in/${city}?format=j1`)
        if (!res.ok) throw new Error('Shahar topilmadi')
        const data = await res.json()
        setWeather(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }

    load()
  }, [city])

  // 2. document.title — city o'zgarganda
  useEffect(() => {
    if (city) {
      document.title = `${city} ob-havosi`
    }
    return () => {
      document.title = 'Portfolio'  // cleanup
    }
  }, [city])

  const handleSearch = () => {
    if (input.trim()) setCity(input.trim())
  }

  const temp = weather?.current_condition?.[0]?.temp_C
  const desc = weather?.current_condition?.[0]?.weatherDesc?.[0]?.value
  const humidity = weather?.current_condition?.[0]?.humidity

  return (
    <div style={{ padding: 40, fontFamily: 'sans-serif', maxWidth: 400 }}>
      <h2>Ob-havo</h2>

      <div style={{ display: 'flex', gap: 8, margin: '20px 0' }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
          placeholder="Shahar nomi..."
          style={{ flex: 1, padding: '8px 12px', fontSize: 16, borderRadius: 8, border: '1px solid #ccc' }}
        />
        <button
          onClick={handleSearch}
          style={{ padding: '8px 16px', fontSize: 16, borderRadius: 8, background: '#6366f1', color: '#fff', border: 'none', cursor: 'pointer' }}
        >
          Qidirish
        </button>
      </div>

      {isLoading && <p>Yuklanmoqda...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {weather && (
        <div style={{ background: '#f5f5f5', borderRadius: 12, padding: 20 }}>
          <h3>{city}</h3>
          <p>🌡 Harorat: <strong>{temp}°C</strong></p>
          <p>🌤 Holat: <strong>{desc}</strong></p>
          <p>💧 Namlik: <strong>{humidity}%</strong></p>
        </div>
      )}
    </div>
  )
}






/////////////Javoblar/////
// 1 useEffect(fn, []) faqat bir marta — mountda useEffect(fn) esa har bitta renderda va bu xavfli
// 2 Cleanup qachon chaqiriladi?  Komponent unmount bo'lganda va Dependency o'zgarganida
// 3setInterval cleanup qilinmasa> Har remountda yangi interval qo'shiladi eskisi o'chmaydi. 3 marta mount = 3ta interval bir vaqtda ishlaydi. Sekundomer 3x tez o'sadi, xotira to'planadi. Bu memory leak.
// 4 Komponent tanasi har renderda qayta ishlaydi fetch ham har renderda ketadi. Yuzlab so'rov yuborilishi mumkin shuning uchun ham fetchni useEffectmni ichida ishlatamz
// 5[postId] ni [] qilsak    Sahifa ochilganda birinchi postni yuklaydi. Foydalanuvchi boshqa post tanlasa  useEffect ishlamaydi, yangi ma'lumot kelmaydi. Ekran o'zgarmay qolaveradi.
// 6  Cheksiz loop misoli
// const [count, setCount] = useState(0)

// useEffect(() => {
//   setCount(count + 1)  
// })                     