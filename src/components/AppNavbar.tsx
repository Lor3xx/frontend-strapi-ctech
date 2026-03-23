import Link from "next/link";
import Image from "next/image";
import { CategoryDatum, CategoryResponse } from "../../types/category-response";
import { BASE_URL } from "../../api/strapi";

async function getCategories() {
  const res = await fetch(
    `${BASE_URL}/categories?pagination[limit]=5`,
  );

  const data = await res.json();
  return data.data ?? [];
}

const AppNavbar = async () => {
    const categories = await getCategories();

    return (
        <header>
            <section className="header-bottom">
                <div className="container">
                    <div className="head-container">
                        <div className="head-bottom-left">
                            <div className="logo-container">
                                <Link href="/">
                                    <Image src="/images/logo.png" alt="C Tech Logo" width={100} height={100} />
                                </Link>

                            </div>

                        </div>

                        <div className="head-bottom-right">
                            <ul className="header-nav">
                                <li>
                                    <Link href="/" className="btn btn-black">
                                        Home
                                    </Link>
                                </li>

                                {
                                    categories.map((category: CategoryDatum) => (
                                        <li key={category.documentId}>
                                            <Link href={`/categories/${category.documentId}`} className="btn btn-black">
                                                {category.name}
                                            </Link>
                                        </li>
                                    ))
                                }

                            </ul>

                        </div>
                    </div>
                </div>
            </section>
        </header>
    )
}

export default AppNavbar;