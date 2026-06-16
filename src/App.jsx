import './App.css'
import Notas_Index from './Components/Notas_Index';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';

function App() {
    return (
        <section className="containerNotas">            
            <Notas_Index />

            <footer className="appFooter">
                <p className="footerLabel">Se creó usando:</p>
                <div className="footerLogos">
                    <img src={reactLogo} alt="React" title="React" />
                    <img src={viteLogo} alt="Vite" title="Vite" />
                </div>
                <p className="footerAuthor">Haroldo Mata Velázquez</p>
            </footer>
        </section>
    );
}

export default App
