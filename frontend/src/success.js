import { useEffect, useState } from "react"
import axios from "axios"

function Home() {
  const [shows, setShows] = useState([])

  useEffect(() => {
    axios
      .get("https://api.tvmaze.com/shows")
      .then((res) => setShows(res.data))
  }, [])

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Hero Banner */}
      <div
        className="h-[70vh] flex flex-col justify-center p-10 bg-cover bg-center"
        style={{
          backgroundImage: `url(${shows[0]?.image?.original})`,
        }}
      >
        <h1 className="text-4xl font-bold">{shows[0]?.name}</h1>
        <p
          className="w-1/2 mt-2 text-sm"
          dangerouslySetInnerHTML={{ __html: shows[0]?.summary }}
        ></p>

        <div className="mt-4 flex gap-2">
          <button className="bg-white text-black px-4 py-2 rounded">▶ Play</button>
          <button className="bg-gray-600 px-4 py-2 rounded">More Info</button>
        </div>
      </div>

      {/* Row */}
      <div className="p-4 mt-4">
        <h2 className="text-xl mb-2">Popular Shows</h2>

        <div className="flex overflow-x-scroll gap-3">
          {shows.map((show) => (
            <img
              key={show.id}
              src={show.image?.medium}
              alt={show.name}
              className="w-40 rounded hover:scale-105 transition"
            />
          ))}
        </div>
      </div>

    </div>
  )
}

export default Home