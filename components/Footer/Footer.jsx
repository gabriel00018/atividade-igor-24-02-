import css from "./Footer.module.css"

export default function Footer() {
    return (
        <footer className={css.footer}>

            <div className={css.container}>


                <div className={css.column}>
                    <img className={css.logo_img} src="/image.png"/>
                    <h2 className={css.logo}>BOOK PLUS</h2>
                    <p className={css.description}>
                        Sua vitrine pública de livros favoritos.
                        Descubra, explore e encontre sua próxima leitura.
                    </p>
                </div>


                <div className={css.column}>
                    <h3 className={css.title}>Navegação</h3>
                    <ul className={css.list}>
                        <li><a href="#">Início</a></li>
                        <li><a href="#">Catálogo</a></li>
                        <li><a href="#">Lançamentos</a></li>
                        <li><a href="#">Mais Vendidos</a></li>
                    </ul>
                </div>


                <div className={css.column}>
                    <h3 className={css.title}>Contato</h3>
                    <ul className={css.list}>
                        <li>Email: contato@bookplus.com</li>
                        <li>Telefone: (11) 99999-9999</li>
                        <li>Brasil</li>
                    </ul>
                </div>

            </div>
            <div className={css.bottom}>
                <p>© 2026- Todos os direitos reservados</p>
            </div>

        </footer>
    )
}