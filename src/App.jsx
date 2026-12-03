import { useState, useEffect, useRef } from 'react'
import './App.css'
import { resumeToPipeableStream } from 'react-dom/server';

function App() {
  const [pokeDexEntry, setPokeDexEntry] = useState(0);
  const [pokemon, setPokemon] = useState({});
  const [searchInput, setSearchInput] = useState("");

  const timerRef = useRef(null);

  const baseURL = "https://pokeapi.co/api/v2/pokemon"
  const warframeBaseURL = "https://api.warframe.market/v2/"

  async function getPokemon(pokeDexEntry) {
    if (!pokeDexEntry) return;

    try {
      const result = await fetch(`${baseURL}/${pokeDexEntry}`);

      if (!result.ok) {
        throw new Error("This Pokemon could not be retrieved...");
      }

      const data = await result.json();
      console.log(data);
      setPokemon(data);
    } catch (error) {
      console.error("Error retrieving pokemon...")
    }
  }

  const debouncedClick = () => {
    clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      console.log("Button has been clicked!");
    }, 1000)
  }

  useEffect(() => {
    // Initialize timerRef

    clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      console.log(searchInput)
    }, 1000)
  }, [searchInput])

  // ---------------------------------------------------------

  // async function getWarframeItems () {
  //   try {
  //     const result = await fetch(`${warframeBaseURL}items`);
      
  //     if (!result.ok) {
  //       throw new Error("Could not retrieve items from warframe.market...");
  //     }

  //     const data = await result.json();
  //     console.log(data);
  //   } catch (error) {
  //     console.error("Failed to retrieve Warframe items...")
  //   }
  // }

  return (
    <>
      <div className='flex flex-col gap-2 p-4 bg-gray-300 m-4'>
        <h1>Pokemon API Tester</h1>

        <div className='flex gap-2 '>
          <input 
            type='number' 
            className='border p-2 w-[24rem]' 
            placeholder='Pokedex Entry Number. E.g. 1025' 
            min={1}
            max={1025}
            value={pokeDexEntry}
            onChange={(e) => setPokeDexEntry(e.target.value)}
          ></input>
          <button 
            className='bg-blue-500 text-[white] p-2' 
            // onClick={async () => getPokemon(pokeDexEntry)}
            onClick={() => {}}
            type='button'
          >Search</button>
        </div>
        
        <p>Selected Pokemon: {pokemon.name || "N/a"}</p>
      
        <div>
          <input placeholder='Type here...'
            className='border p-2 w-[24rem]'
            type='text'
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          ></input>
        </div>

        <div>
          <button className='border p-2' onClick={() => debouncedClick()}>Debounced Button</button>
        </div>
      </div>

      {/* <hr></hr>

      <div className='flex flex-col gap-2 m-4 p-4 bg-gray-300'>
        <button className='border p-2 cursor-pointer' onClick={async () => getWarframeItems()}>Get all Warframe items</button>
      </div> */}
    </>
  )
}

export default App
