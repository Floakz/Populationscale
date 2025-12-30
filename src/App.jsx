import { useEffect, useState } from 'react'
import styles from './App.module.css'
import populationStats from './info/populationStats'


export default function App() {

    let [selCountry, setSelCountry] = useState()
    let [nrRepetitions, setNrRepetitions] = useState(0)
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

    const eachIcon = isMobile ? 2000000 : 500000

    const icon = {
        person: <svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
            <path fillRule="evenodd" d="M12 6a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm-1.5 8a4 4 0 0 0-4 4 2 2 0 0 0 2 2h7a2 2 0 0 0 2-2 4 4 0 0 0-4-4h-3Zm6.82-3.096a5.51 5.51 0 0 0-2.797-6.293 3.5 3.5 0 1 1 2.796 6.292ZM19.5 18h.5a2 2 0 0 0 2-2 4 4 0 0 0-4-4h-1.1a5.503 5.503 0 0 1-.471.762A5.998 5.998 0 0 1 19.5 18ZM4 7.5a3.5 3.5 0 0 1 5.477-2.889 5.5 5.5 0 0 0-2.796 6.293A3.501 3.501 0 0 1 4 7.5ZM7.1 12H6a4 4 0 0 0-4 4 2 2 0 0 0 2 2h.5a5.998 5.998 0 0 1 3.071-5.238A5.505 5.505 0 0 1 7.1 12Z" clipRule="evenodd" />
        </svg>,
        money: <svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
            <path fillRule="evenodd" d="M7 6a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-2v-4a3 3 0 0 0-3-3H7V6Z" clipRule="evenodd" />
            <path fillRule="evenodd" d="M2 11a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7Zm7.5 1a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z" clipRule="evenodd" />
            <path d="M10.5 14.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" />
        </svg>,
        size: <svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 4H4m0 0v4m0-4 5 5m7-5h4m0 0v4m0-4-5 5M8 20H4m0 0v-4m0 4 5-5m7 5h4m0 0v-4m0 4-5-5" />
        </svg>
        ,

    }



    function updateCountry(selName) {
        populationStats.map(i => {
            if (i.name === selName) {
                setSelCountry(i)
            }
        })
    }

    function getWorldPopulation() {
        const basePopulation = 8226868317
        const baseDate = new Date('2024-12-30')
        const growthPerSecond = 2.5

        const now = new Date()
        const secondsElapsed = (now - baseDate) / 1000

        const currentPopulation = Math.round(basePopulation + (secondsElapsed * growthPerSecond))

        return currentPopulation
    }

    let [worldPopulation, setWorldPopulation] = useState(getWorldPopulation())



    function getNumberOfIcons() {
        if (selCountry) {
            const number = selCountry.population / eachIcon
            setNrRepetitions(number)
        }

    }

    useEffect(() => {
        getNumberOfIcons()
        setTimeout(() => {
            const element = document.getElementById('main');
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 0);
    }, [selCountry])

    useEffect(() => {
        const interval = setInterval(() => {
            setWorldPopulation(getWorldPopulation())
        }, 1000)

        return () => clearInterval(interval)
    }, [])

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 900)
        }

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    return (
        <div className={styles.pageWrapper}>

            <div className={styles.container}>

                <header>

                    <span className={styles.websiteName}>populationscale.com</span>
                    <div>
                        <h1>How many people <br /> is that, <span style={{ color: '#FF5E1C' }}>really?</span></h1>
                        <h2>A simple way to visualize the population number of countries world wide.</h2>
                    </div>


                    <div className={styles.selectWrapper}>
                        <select className={styles.countrySelector} onChange={e => updateCountry(e.target.value)}>
                            <option disabled value selected> Choose a country...</option>
                            {populationStats.map(country => {
                                return (
                                    <option key={country.name} value={country.name}>{country.name}</option>
                                )
                            })}
                        </select>
                    </div>

                    {selCountry &&
                        <div className={styles.selectedCountryStats}>
                            <div className={styles.countryStat}>
                                {icon.person}
                                {selCountry.population.toLocaleString('fr-FR')}
                            </div>

                            <div className={styles.countryStat}>
                                {icon.money}
                                {selCountry.gdp.toLocaleString('fr-FR')}
                            </div>

                            <div className={styles.countryStat}>
                                {icon.size}
                                {selCountry.size}
                            </div>
                        </div>}

                </header>



                {selCountry &&
                    <>
                        <div className={styles.iconNumberInfoWrapper}>
                            {icon.person} = {eachIcon.toLocaleString('fr-FR')} people
                        </div>
                        <main id='main'>

                            {Array.from({ length: nrRepetitions }, (_, index) => {
                                return (
                                    <div
                                        key={`${selCountry.name}-${index}`}
                                        className={styles.personGridDiv}
                                        style={{ animationDelay: `${index * 0.01}s`, color: [580, 745].includes(index) && '#FF5E1C' }}
                                    >
                                        {icon.person}
                                    </div>
                                )
                            })}

                        </main></>}



            </div>



            <footer>
                Current world population: <span style={{ fontWeight: 800 }}> {worldPopulation.toLocaleString('fr-FR')} people</span>
            </footer>


        </div >
    )
}
