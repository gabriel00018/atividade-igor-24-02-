import Header from "./components/Header/Header"
import Banner from "./components/Banner/Banner"
import SectionTitle from "./components/SectionTitle/SectionTitle"
import BookGrid from "./components/BookGrid/BookGrid"
import Footer from "./components/Footer/Footer"
import Botao from "./components/vercatalogo/vercatalogo.jsx";

function App() {

    // Lista de livros (dados mock)
    const books = [
        {
            image: "/evento.jpg",
            category: "Fantasia",
            title: "O Nome do Vento",
            author: "Patrick Rothfuss"
        },
        {
            image: "/acaba.jpg",
            category: "Romance",
            title: "É Assim que Acaba",
            author: "Colleen Hoover"
        },
        {
            image: "/george.jpg",
            category: "Ficção",
            title: "1984",
            author: "George Orwell"
        },
        {
            image: "/hobbit.jpg",
            category: "Aventura",
            title: "O Hobbit",
            author: "J.R.R. Tolkien"
        },
        {
            image: "/noite.jpg",
            category: "Drama",
            title: "A Biblioteca da Meia-Noite",
            author: "Matt Haig"
        },
        {
            image: "/holmes.jpg",
            category: "Mistério",
            title: "Sherlock Holmes",
            author: "Arthur Conan Doyle"
        }
    ]

    return (
        <>
            {/* HEADER */}
            <Header />

            {/* BANNER */}
            <Banner />

            {/* TÍTULO DA SEÇÃO */}
            <SectionTitle />

            {/* GRID DE LIVROS */}
            <BookGrid books={books} />

            <Botao />

            {/* FOOTER */}
            <Footer />
        </>
    )
}

export default App