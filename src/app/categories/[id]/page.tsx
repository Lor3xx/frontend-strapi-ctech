import PostPreview from "@/components/PostPreview";
import { getPostsByCategory } from "../../../../api/strapi";
import Head from "next/head";

const CategoryPage = async ({params}: any) => {
    const resolvedParams = await params;
    const category = await getPostsByCategory(resolvedParams.id);

    return (
        <div>
            <Head>
                <title>C tech - {category.name}</title>
            </Head>

            <main>
                <section className="jumbo">
                    <div className="container">
                        <h1>Category: {category.name}</h1>
                    </div>
                </section>

                <section className="posts">
                    <div className="container">
                        {
                            category.posts.length > 0 ? (
                                category.posts.map((post: any) => (
                                    <PostPreview key={post.id} post={post} />
                                ))
                            ) : (
                                <h2>Nessun post trovato in questa categoria</h2>
                            )
                        }
                    </div>
                </section>
            </main>
        </div>
    )
}

export default CategoryPage;