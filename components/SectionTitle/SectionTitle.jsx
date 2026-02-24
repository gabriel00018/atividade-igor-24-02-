import css from "./SectionTitle.module.css"

export default function SectionTitle() {
    return (
        <div className={css.sectionTitle}>

            <h2 className={css.title}>
                Destaques da Semana
            </h2>

            <div className={css.actions}>

                <input
                    type="text"
                    placeholder="Filtrar por nome..."
                    className={css.filter}
                />

                <select className={css.select}>
                    <option value="recentes">Mais Recentes</option>
                    <option value="preco-menor">Menor Preço</option>
                    <option value="preco-maior">Maior Preço</option>
                    <option value="popularidade">Mais Vendidos</option>
                </select>

            </div>

        </div>
    )
}