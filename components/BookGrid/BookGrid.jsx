import css from "./BookGrid.module.css"
import BookCard from "../BookCard/BookCard"

export default function BookGrid({ books }) {
    return (
        <section className={css.gridSection}>
            <div className={css.grid}>
                {books.map((book, index) => (
                    <BookCard
                        key={index}
                        image={book.image}
                        category={book.category}
                        title={book.title}
                        author={book.author}
                    />
                ))}
            </div>
        </section>
    )
}