import css from "./BookCard.module.css"

export default function BookCard({ image, category, title, author }) {
    return (
        <div className={css.card}>

            <div className={css.imageContainer}>
                <img
                    src={image}
                    alt={title}
                    className={css.image}
                />
            </div>


            <div className={css.content}>

                <h3 className={css.title}>
                    {title}
                </h3>

                <p className={css.author}>
                    {author}
                </p>
            </div>
        </div>
    )
}